import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App';

const rootElement = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

const prerenderedPath = rootElement.dataset.prerenderedPath;
const normalizedCurrent =
  window.location.pathname.length > 1
    ? window.location.pathname.replace(/\/+$/, '')
    : window.location.pathname;

if (rootElement.hasChildNodes() && prerenderedPath === normalizedCurrent) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
