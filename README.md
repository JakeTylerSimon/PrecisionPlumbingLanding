# Precision Plumbing and Tile - Landing Page

A professional React landing page for Precision Plumbing and Tile services in Greater Los Angeles.

## Features

- Modern React SPA with TypeScript
- Responsive design with Tailwind CSS
- Smooth scroll animations
- Professional UI components with shadcn/ui
- SEO optimized
- Dark theme support

## Development

```bash
npm install
npm run dev
```

## Netlify Deployment

### Build Configuration

For Netlify deployment, the project is configured as a frontend-only application:

1. **Build Command**: `npx vite build --config vite.frontend.config.ts`
2. **Publish Directory**: `dist`
3. **Node Version**: 20

### Build Command

The netlify.toml file is already configured with the correct build command:
`npx vite build --config vite.frontend.config.ts`

No additional scripts needed in package.json.

### Files for Netlify

- `netlify.toml` - Netlify configuration
- `vite.frontend.config.ts` - Production build configuration
- `index.html` - Entry point

### Deploy to Netlify

1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build:netlify`
3. Set publish directory: `dist`
4. Deploy

The site will be available at your Netlify domain with all sections:
- Hero with call-to-action
- Services overview
- About section
- Service areas
- Portfolio
- Contact information

## Project Structure

```
├── src/
│   ├── components/     # React components
│   ├── pages/         # Page components
│   ├── hooks/         # Custom hooks
│   └── lib/           # Utilities
├── dist/              # Build output
├── netlify.toml       # Netlify config
└── vite.frontend.config.ts # Vite config
```