import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/** Brauzer to‘g‘ridan-to‘g‘ri image.tmdb.org ocholmasa, so‘rovlar Vite orqali ketadi */
const tmdbImgProxy = {
  '/tmdb-img': {
    target: 'https://image.tmdb.org',
    changeOrigin: true,
    secure: true,
    rewrite: (path) => path.replace(/^\/tmdb-img/, ''),
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: tmdbImgProxy,
  },
  preview: {
    proxy: tmdbImgProxy,
  },
})
