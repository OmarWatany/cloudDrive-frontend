import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  process.env = { ...process.env, ...env };
  return {
    base: "/",
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    preview: {
      port: process.env.FE_PORT,
      strictPort: true,
    },
    server: {
      port: process.env.FE_PORT,
      strictPort: true,
      host: true,
      origin: `http://0.0.0.0:${process.env.FE_PORT}`,
      proxy: {
        '/api': {
          target: process.env.VITE_BACKEND_PROXY_TARGET || `http://localhost:${process.env.BE_PORT || 3000}`,
          changeOrigin: true,
        },
      },
    },
  };
});