import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react'; // 👈 Виправили на стандартний плагін
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
  },
});