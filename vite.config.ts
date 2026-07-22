import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';

export default defineConfig({
  base: process.env.GITHUB_PAGES ? '/shoresh-app/' : '/',
  plugins: [preact()],
  test: {
    environment: 'jsdom',
    globals: true,
    exclude: ['node_modules', 'tests/e2e/**'],
  },
});
