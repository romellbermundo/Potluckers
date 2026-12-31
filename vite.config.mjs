import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/',
  build: { outDir: 'build' },
  server: { port: 3000, proxy: {"/auth":"http://localhost:4000","/potluck":"http://localhost:4000","/recipes":"http://localhost:4000"} },
  test: { globals: true, environment: 'jsdom', setupFiles: ['./src/setupTests.js'] },
});
