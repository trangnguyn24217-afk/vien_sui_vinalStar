import { renderToString } from 'react-dom/server';
import App from './App';
import { getRouteSeoMetadata, renderSeoHeadTags } from './seo/seoConfig';

export interface SsrRenderResult {
  html: string;
  headTags: string;
  statusCode: 200 | 404;
}

export function render(url: string): SsrRenderResult {
  const html = renderToString(<App initialPath={url} />);
  const headTags = renderSeoHeadTags(url);
  const { statusCode } = getRouteSeoMetadata(url);
  return { html, headTags, statusCode };
}
