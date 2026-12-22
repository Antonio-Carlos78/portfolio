import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { faviconSvg } from './src/monogram.js'
import { site } from './src/content.js'

// Serve o favicon também no modo de desenvolvimento.
const favicon = {
  name: 'favicon',
  configureServer(server) {
    server.middlewares.use('/favicon.svg', (_req, res) => {
      res.setHeader('Content-Type', 'image/svg+xml')
      res.end(faviconSvg(site.initials))
    })
  },
}

export default defineConfig({ plugins: [react(), favicon] })
