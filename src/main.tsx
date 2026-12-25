import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { applyThemeToDom, getInitialTheme } from './utils/theme';
import './index.css';
import App from './App.tsx';

// Apply saved day/night preference before first React paint (100% CSP-safe, zero inline script)
applyThemeToDom(getInitialTheme(), false);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
