import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const proxy = mode === 'development' && env.VITE_API_PROXY_TARGET
    ? { '/api': { target: env.VITE_API_PROXY_TARGET, changeOrigin: true } }
    : undefined;
  return {
    plugins: [react()],
    server: { host: '127.0.0.1', proxy },
    optimizeDeps: {
      include: ['react', 'react-dom/client', 'react-router-dom', 'cookie'],
    },
    build: { outDir: 'build' },
  };
});

