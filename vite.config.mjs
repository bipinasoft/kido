import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use .mjs extension for ESM-only plugins

export default defineConfig({
  plugins: [react()],
  base: '/kido/', // ✅ Works for localhost/kido and GitHub Pages
});
