import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configure Vite to prefer .js when resolving and to parse .js as JSX
export default defineConfig({
  resolve: {
    // prefer .js over .jsx when both exist
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json']
  },
  plugins: [react()],
  esbuild: {
    loader: 'jsx'
  },
  // avoid passing an object mapping into esbuild.transform
  optimizeDeps: {}
})
