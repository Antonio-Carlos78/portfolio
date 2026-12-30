import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App.jsx'
import { base } from './routes.js'

export { site, projects, text } from './content.js'
export { base, asset, withBase, parsePath, pathFor, meta, homePath, projectPath, notFoundPath } from './routes.js'
export { faviconSvg } from './monogram.js'

export const render = (url) =>
  renderToString(
    <StaticRouter basename={base} location={url}>
      <App />
    </StaticRouter>,
  )
