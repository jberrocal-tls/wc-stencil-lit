import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      external: (id) => {
        return id.includes('.test.') || id.includes('.spec.') || id.includes('__tests__')
      }
    }
  },
  server: {
    port: 3000
  }
})
