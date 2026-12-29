import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { faviconSvg } from './src/monogram.js'

const base = '/portfolio/'

// Serve o favicon também no modo de desenvolvimento.
const favicon = {
  name: 'favicon',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (!req.url?.startsWith(`${base}favicon.svg`) && !req.url?.startsWith('/favicon.svg')) return next()
      res.setHeader('Content-Type', 'image/svg+xml')
      res.end(faviconSvg())
    })
  },
}

export default defineConfig({ base, plugins: [react(), favicon] })
