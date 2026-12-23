import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Forward API calls to FastAPI during development.
      '/api': 'http://127.0.0.1:8000',
    },
  },
})
