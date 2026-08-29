import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Exposes the server to local network (0.0.0.0)
    port: 5173,
    allowedHosts: true, // Allows all tunnel hosts (.loca.lt, pinggy, ngrok, etc.)
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
