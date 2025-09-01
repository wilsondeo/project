import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/internal/redesgin/', // 👈 important for correct asset paths
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
})
