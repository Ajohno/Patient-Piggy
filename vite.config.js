import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite config for a React single-page app.
// Vercel can auto-detect this project, run `npm run build`, and serve `dist`.
export default defineConfig({
  plugins: [react()],
});
