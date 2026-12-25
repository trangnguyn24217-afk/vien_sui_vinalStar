export type ImageRenderStage = 'picture' | 'webp-direct' | 'src-fallback' | 'failed';

const EXTERNAL_PROTOCOL_RE = /^(?:[a-z][a-z\d+\-.]*:|\/\/)/i;

function getRuntimeBaseUrl(): string {
  try {
    const metaEnv = (import.meta as unknown as { env?: { BASE_URL?: string } }).env;
    if (metaEnv && typeof metaEnv.BASE_URL === 'string' && metaEnv.BASE_URL.length > 0) {
      return metaEnv.BASE_URL;
    }
  } catch {
    // Fallback when executed outside Vite (e.g., node:test)
  }
  return '/';
}

/**
 * Resolves a static asset path against Vite's configured BASE_URL so images and videos
 * load reliably on root domains ("/"), subpath hosts ("/vinalstar/"), and relative deploys ("./").
 */
export function resolveAssetUrl(inputPath: string, baseUrl?: string): string {
  const trimmed = inputPath.trim();
  if (!trimmed || EXTERNAL_PROTOCOL_RE.test(trimmed)) {
    return trimmed;
  }

  const base = (baseUrl ?? getRuntimeBaseUrl()).trim() || '/';
  const cleanPath = trimmed.replace(/^\/+/, '');

  if (base === './' || base === '.') {
    return `./${cleanPath}`;
  }

  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${cleanPath}`;
}

/**
 * Resolves every candidate URL inside an HTML srcset attribute.
 */
export function resolveSrcSet(srcSet: string, baseUrl?: string): string {
  return srcSet
    .split(',')
    .map((entry) => {
      const parts = entry.trim().split(/\s+/);
      if (parts.length === 0 || !parts[0]) return '';
      const [url, ...descriptors] = parts;
      const resolved = resolveAssetUrl(url, baseUrl);
      return descriptors.length > 0 ? `${resolved} ${descriptors.join(' ')}` : resolved;
    })
    .filter(Boolean)
    .join(', ');
}

/**
 * Multi-stage recovery chain for responsive images:
 * picture (AVIF + WebP) -> webp-direct (no AVIF, responsive WebP) -> src-fallback (single URL) -> failed.
 */
export function getNextImageFallbackStage(
  current: ImageRenderStage,
  hasResponsiveAsset: boolean
): ImageRenderStage {
  if (!hasResponsiveAsset) {
    return 'failed';
  }
  switch (current) {
    case 'picture':
      return 'webp-direct';
    case 'webp-direct':
      return 'src-fallback';
    case 'src-fallback':
    case 'failed':
      return 'failed';
  }
}

/**
 * Picks a layout-safe className for <picture> instead of fragile `display: contents`
 * which can collapse positioned images in older Safari / mobile in-app WebViews.
 */
export function getPictureWrapperClass(imgClassName: string): string {
  const tokens = imgClassName.trim().split(/\s+/).filter(Boolean);
  if (tokens.includes('absolute')) {
    return 'absolute inset-0 block w-full h-full';
  }
  return 'block w-full h-full';
}
