import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Allows the React app to call the ASP.NET API via `/api/...` in dev.
      '/api': {
        target: 'http://localhost:5195',
        changeOrigin: true,
      },
    },
  },
})
