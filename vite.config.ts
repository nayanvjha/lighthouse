import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (
              id.includes('three') ||
              id.includes('react-three') ||
              id.includes('postprocessing')
            )
              return 'three'
            if (id.includes('framer-motion')) return 'motion'
            if (id.includes('gsap')) return 'gsap'
          }
        },
      },
    },
  },
})
