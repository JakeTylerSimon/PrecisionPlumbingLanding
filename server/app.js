import express from 'express';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/public/', import.meta.url));
if (!existsSync(root + 'index.html')) throw new Error('Run npm run build before starting the site.');

export const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.set('X-Content-Type-Options', 'nosniff');
  res.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.set('Content-Security-Policy', "form-action 'none'; object-src 'none'; base-uri 'self'");
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.set('Allow', 'GET, HEAD').sendStatus(405);
    return;
  }
  next();
});

// express.static handles byte ranges for seeking and conditional requests for repeat visits.
app.use(express.static(root, { redirect: false, index: 'index.html' }));
app.use((_req, res) => res.sendStatus(404));
