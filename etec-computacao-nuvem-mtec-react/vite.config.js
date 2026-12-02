import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Caminhos relativos: o site funciona no Render, no GitHub Pages
  // ou em qualquer pasta, sem precisar mudar nada.
  base: './',
})
