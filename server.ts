import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import type { ViteDevServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProd = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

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
    app.use(
      express.static(path.resolve(__dirname, 'dist'), {
        index: false,
      })
    );
  }

  const prodTemplate = isProd
    ? fs.readFileSync(path.resolve(__dirname, 'dist/index.html'), 'utf-8')
    : '';
  const prodSsrEntry = isProd
    ? ((await import(
        pathToFileURL(path.resolve(__dirname, 'dist-server/entry-server.js')).href
      )) as SsrModule)
    : undefined;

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
