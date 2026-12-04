import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use the root path on Vercel, but keep the repository path for GitHub Pages.
export default defineConfig({
  base: process.env.VERCEL ? '/' : '/Poortfolio/',
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
