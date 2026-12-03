import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base relativa: o build funciona na raiz do domínio ou numa subpasta.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
