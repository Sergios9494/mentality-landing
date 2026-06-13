import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    dedupe: ['react', 'react-dom', 'framer-motion', 'motion'],
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'motion', 'framer-motion'],
    force: true,
  },
})
