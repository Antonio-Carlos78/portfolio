import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { text } from './content.js'
import { parsePath, meta } from './routes.js'
import { Nav } from './components/Nav.jsx'
import { Home } from './components/Home.jsx'
import { Project } from './components/Projects.jsx'
import { NotFound } from './components/NotFound.jsx'

export default function App() {
  const { pathname, hash } = useLocation()
  const route = parsePath(pathname)
  const t = text[route.lang]
  const main = useRef(null)
  const previous = useRef(null)

  useEffect(() => {
    document.documentElement.lang = t.htmlLang
    document.title = meta(route).title
    const location = pathname + hash
    // Na primeira carga o navegador já cuida da posição e do foco.
    if (previous.current && previous.current.location !== location) {
      const target = hash && document.getElementById(hash.slice(1))
      if (target) {
        target.setAttribute('tabindex', '-1')
        target.focus({ preventScroll: true })
        target.scrollIntoView()
      } else if (previous.current.page !== `${route.page}:${route.project?.slug}`) {
        window.scrollTo({ top: 0, behavior: 'instant' })
        main.current.focus({ preventScroll: true })
      }
    }
    previous.current = { location, page: `${route.page}:${route.project?.slug}` }
  }, [pathname, hash])

  return (
    <div className="frame">
      <a className="skip" href="#conteudo">{t.skip}</a>
      <Nav route={route} />
      <main id="conteudo" ref={main} tabIndex="-1">
        {route.page === 'home' && <Home lang={route.lang} />}
        {route.page === 'project' && <Project lang={route.lang} project={route.project} />}
        {route.page === 'notFound' && <NotFound lang={route.lang} />}
      </main>
    </div>
  )
}
