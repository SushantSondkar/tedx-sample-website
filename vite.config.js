import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Use relative base so GitHub Pages subpath deployments work cleanly
  base: './',
});
