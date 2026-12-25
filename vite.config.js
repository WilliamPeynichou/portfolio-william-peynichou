import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(path.dirname(fileURLToPath(import.meta.url)), './src')
    }
  },
  build: {
    rollupOptions: {
      output: {
        // Three.js n'a pas de chunk manuel : il reste dans celui de la scène 3D,
        // chargé à la demande. Forcé à part, il embarquait React et partait sur toutes les pages.
        manualChunks: isSsrBuild ? undefined : {
          'vendor-react': ['react', 'react/jsx-runtime', 'react-dom', 'react-dom/client', 'react-router-dom'],
        }
      }
    },
    chunkSizeWarningLimit: 1100
  }
}))
