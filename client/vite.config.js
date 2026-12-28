import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// In Vite dev mode, public/ subdirectory URLs like /learn/fluxnova/ are not
// served as directory indexes — only the full path /learn/fluxnova/index.html
// works. This plugin intercepts the directory URL so local dev matches prod.
const serveFluxnovaCourse = {
  name: 'serve-fluxnova-course',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const url = new URL(req.url, 'http://localhost')
      if (url.pathname === '/learn/fluxnova' || url.pathname === '/learn/fluxnova/') {
        const file = path.join(__dirname, 'public/learn/fluxnova/index.html')
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        fs.createReadStream(file).pipe(res)
        return
      }
      next()
    })
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), serveFluxnovaCourse],
  server: {
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
})
