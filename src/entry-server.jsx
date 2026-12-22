import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App.jsx'

export { site, projects, text } from './content.js'
export { parsePath, pathFor, meta, homePath, projectPath, notFoundPath } from './routes.js'
export { faviconSvg } from './monogram.js'

export const render = (url) =>
  renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )
