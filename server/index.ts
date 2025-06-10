import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import viteExpress from './vite.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(join(__dirname, '../dist/public')));
}

// API routes
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// For the landing page, we don't need complex API routes
// All content will be static/frontend-based

// In development, let Vite handle the frontend
if (process.env.NODE_ENV !== 'production') {
  viteExpress.listen(app, port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
} else {
  // In production, serve the built frontend
  app.get('*', (req, res) => {
    res.sendFile(join(__dirname, '../dist/public/index.html'));
  });
  
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}