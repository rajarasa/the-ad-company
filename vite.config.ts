import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { localContactPlugin } from './scripts/localContactPlugin.mjs';

export default defineConfig({
  plugins: [react(), localContactPlugin()],
  base: '/',
  build: {
    outDir: 'dist',
  },
});
