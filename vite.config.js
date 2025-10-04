// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const BACKEND = process.env.VITE_BACKEND || 'http://127.0.0.1:8000' // <- AJUSTA AQUÍ

console.log('[VITE] Proxying /api ->', BACKEND)

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: BACKEND,
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
