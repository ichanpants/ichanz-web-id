import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        kelas: resolve(import.meta.dirname, 'kelas/index.html'),
        terms: resolve(import.meta.dirname, 'kelas/syarat-ketentuan/index.html'),
      },
    },
  },
})
