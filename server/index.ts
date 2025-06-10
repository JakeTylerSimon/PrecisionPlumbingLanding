import { spawn } from 'child_process';

console.log('Starting frontend development server...');

const viteProcess = spawn('npx', ['vite', '--config', 'vite.frontend.config.ts', '--host', '0.0.0.0', '--port', '5000'], {
  stdio: 'inherit'
});

viteProcess.on('error', (error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});

viteProcess.on('close', (code) => {
  process.exit(code || 0);
});

process.on('SIGINT', () => viteProcess.kill('SIGINT'));
process.on('SIGTERM', () => viteProcess.kill('SIGTERM'));