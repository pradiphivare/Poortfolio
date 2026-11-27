import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The project is published at https://pradiphivare.github.io/Poortfolio/.
export default defineConfig({
  base: '/Poortfolio/',
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
