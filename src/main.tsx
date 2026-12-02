import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import { SpeedInsights } from '@vercel/speed-insights/react';
import App from './App.tsx';
import './index.css';

if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
  try {
    registerSW({
      immediate: true,
      onRegisterError() {
        // Ignore service worker registration errors on restricted WebViews
      },
    });
  } catch {
    // Ignore on unsupported environments
  }
}

createRoot(document.getElementById('root')!).render(
  <>
    <App />
    <SpeedInsights />
  </>
);
