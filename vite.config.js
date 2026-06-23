import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// kianbir.com is a custom domain — GitHub Pages serves it from /, not /kianbir/
const repoBase = process.env.GITHUB_PAGES === 'true' ? '/' : '/'

export default defineConfig({
  base: repoBase,
  plugins: [react(), tailwindcss()],
})
