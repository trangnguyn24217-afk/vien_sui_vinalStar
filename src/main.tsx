import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const rootElement = document.getElementById('root')!;
const initialPath = window.location.pathname;
const hasSsrMarkup =
  rootElement.hasChildNodes() &&
  !rootElement.innerHTML.trim().startsWith('<!--ssr-outlet-->');

if (hasSsrMarkup) {
  hydrateRoot(rootElement, <App initialPath={initialPath} />);
} else {
  createRoot(rootElement).render(<App initialPath={initialPath} />);
}
