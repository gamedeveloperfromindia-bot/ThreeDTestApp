import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/ThreeDTestApp/',  // ← Change this to your GitHub repo name
  plugins: [react(), tailwindcss()],
  server: { port: 5173 },
})
