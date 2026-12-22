import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { faviconSvg } from './src/monogram.js'
import { site } from './src/content.js'

const base = '/portfolio/'

// Serve o favicon também no modo de desenvolvimento.
const favicon = {
  name: 'favicon',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (!req.url?.startsWith(`${base}favicon.svg`) && !req.url?.startsWith('/favicon.svg')) return next()
      res.setHeader('Content-Type', 'image/svg+xml')
      res.end(faviconSvg(site.initials))
    })
  },
}

export default defineConfig({ base, plugins: [react(), favicon] })
