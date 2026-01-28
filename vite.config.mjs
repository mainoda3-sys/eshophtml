import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ESM config (.mjs) to avoid "ESM file cannot be loaded by require" issues
export default defineConfig({
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json']
  },
  plugins: [react()],
  // Ensure esbuild treats files as JSX during transform/import-analysis
  // `esbuild.loader` should be a string (applies to all files);
  // keep per-extension mapping for dependency prebundling in `optimizeDeps`.
  esbuild: {
    loader: 'jsx'
  },
  // Leave optimizeDeps at defaults to avoid passing an object to esbuild.transform
  // (esbuild.transform expects a string `loader`, not an object mapping).
  optimizeDeps: {}
})
