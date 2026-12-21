import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react()],
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    outDir: '../landing', emptyOutDir: true, minify: true, cssCodeSplit: false, chunkSizeWarningLimit: 4000,
    lib: { entry: 'src/main.jsx', formats: ['es'], fileName: () => 'landing.js' },
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
});
