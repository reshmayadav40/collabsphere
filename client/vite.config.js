import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Proxy all /api requests to the Render backend (fixes CORS in local dev)
      '/api': {
        target: 'https://collabsphere-3-uvry.onrender.com',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path,
        timeout: 60000,
        proxyTimeout: 60000,
      },
      '/uploads': {
        target: 'https://collabsphere-3-uvry.onrender.com',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path,
        timeout: 60000,
        proxyTimeout: 60000,
      },
    },
  },
})
