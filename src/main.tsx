import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import './index.css';

const rootEl = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (rootEl.hasChildNodes() && !rootEl.innerHTML.includes('prerender-outlet')) {
  hydrateRoot(rootEl, app);
} else {
  createRoot(rootEl).render(app);
}
