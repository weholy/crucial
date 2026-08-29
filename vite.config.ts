import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/crucial/',
  plugins: [react(), tailwindcss()],
  server: { port: Number(process.env.PORT) || 5411, strictPort: false },
  build: {
    target: 'es2022',
    cssMinify: 'lightningcss',
  },
});
