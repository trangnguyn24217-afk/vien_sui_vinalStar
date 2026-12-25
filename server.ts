import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import type { ViteDevServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProd = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

const EXPLICIT_MIME_TYPES: Record<string, string> = {
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff2': 'font/woff2',
};

const STATIC_EXT_RE =
  /\.(?:avif|webp|png|jpe?g|gif|svg|ico|mp4|webm|woff2?|ttf|eot|css|js|mjs|map|json|xml|txt)$/i;

interface SsrModule {
  render: (url: string) => {
    html: string;
    headTags: string;
    statusCode: 200 | 404;
  };
}

function injectSsrContent(
  template: string,
  headTags: string,
  appHtml: string
): string {
  const withHead = template.replace(
    /<!--seo-head-start-->[\s\S]*?<!--seo-head-end-->/,
    headTags
  );
  return withHead.replace('<!--ssr-outlet-->', appHtml);
}

function setStaticAssetHeaders(res: express.Response, filePath: string): void {
  const ext = path.extname(filePath).toLowerCase();
  const mimeType = EXPLICIT_MIME_TYPES[ext];
  if (mimeType) {
    res.setHeader('Content-Type', mimeType);
  }

  const normalized = filePath.replace(/\\/g, '/');
  if (normalized.includes('/assets/') || normalized.includes('/images/optimized/')) {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  } else if (normalized.includes('/images/') || normalized.includes('/media/')) {
    res.setHeader('Cache-Control', 'public, max-age=86400');
  }
}

async function startServer() {
  const app = express();
  let vite: ViteDevServer | undefined;

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const publicDir = path.resolve(__dirname, 'public');

    app.use(
      express.static(distDir, {
        index: false,
        setHeaders: setStaticAssetHeaders,
      })
    );
    // Fallback to public/ in case a deployment only copied public/ alongside server.ts
    if (fs.existsSync(publicDir)) {
      app.use(
        express.static(publicDir, {
          index: false,
          setHeaders: setStaticAssetHeaders,
        })
      );
    }
  }

  const prodTemplate = isProd
    ? fs.readFileSync(path.resolve(__dirname, 'dist/index.html'), 'utf-8')
    : '';
  const prodSsrEntry = isProd
    ? ((await import(
        pathToFileURL(path.resolve(__dirname, 'dist-server/entry-server.js')).href
      )) as SsrModule)
    : undefined;

  // Never serve HTML fallback for missing static assets (images, videos, fonts, etc.)
  app.use((req, res, next) => {
    if (STATIC_EXT_RE.test(req.path)) {
      res.status(404).end();
      return;
    }
    if (req.path.length > 1 && req.path.endsWith('/')) {
      const query = req.url.slice(req.path.length);
      res.redirect(301, `${req.path.slice(0, -1)}${query}`);
      return;
    }
    next();
  });

  app.use('*', async (req, res, next) => {
    const url = req.originalUrl;

    try {
      let template: string;
      let renderFn: SsrModule['render'];

      if (!isProd && vite) {
        template = fs.readFileSync(
          path.resolve(__dirname, 'index.html'),
          'utf-8'
        );
        template = await vite.transformIndexHtml(url, template);
        const mod = (await vite.ssrLoadModule('/src/entry-server.tsx')) as SsrModule;
        renderFn = mod.render;
      } else {
        template = prodTemplate;
        renderFn = prodSsrEntry!.render;
      }

      const { html, headTags, statusCode } = renderFn(url);
      const fullHtml = injectSsrContent(template, headTags, html);

      res
        .status(statusCode)
        .set({ 'Content-Type': 'text/html; charset=utf-8' })
        .end(fullHtml);
    } catch (err) {
      if (!isProd && vite && err instanceof Error) {
        vite.ssrFixStacktrace(err);
      }
      next(err);
    }
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VINALSTAR SSR server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
