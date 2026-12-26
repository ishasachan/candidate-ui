import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // In development, API calls go to the Spring Boot app, so no CORS setup is needed.
    proxy: { '/api': 'http://localhost:8080' },
  },
})
