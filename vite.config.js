import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/lattice/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        docs: resolve(__dirname, 'docs.html'),
        pricing: resolve(__dirname, 'pricing.html'),
        company: resolve(__dirname, 'company.html')
      }
    }
  }
})
