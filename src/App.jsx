import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { site, projects, text } from './content.js'
import { asset, parsePath, pathFor, homePath, projectPath, meta } from './routes.js'
import { mark } from './monogram.js'
import { icons } from './tech.js'
import { Project, Gallery } from './components/Projects.jsx'
import { Hero } from './components/Hero.jsx'

function Monogram({ intro = true }) {
  const logo = useRef(null)
  useEffect(() => {
    if (!intro || location.hash || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return
    const svg = logo.current
    try {
      if (sessionStorage.getItem('ac-intro') && !svg.classList.contains('opening')) return
      sessionStorage.setItem('ac-intro', '1')
    } catch { return }
    const rect = svg.getBoundingClientRect()
    svg.style.setProperty('--x', `${innerWidth / 2 - rect.left - rect.width / 2}px`)
    svg.style.setProperty('--y', `${innerHeight / 2 - rect.top - rect.height / 2}px`)
    svg.classList.add('opening')
    const controller = new AbortController()
    const finish = () => {
      svg.classList.remove('opening')
      controller.abort()
    }
    svg.onanimationend = e => {
      if (e.target === svg) finish()
    }
    for (const event of ['pointerdown', 'keydown', 'scroll', 'resize']) {
      window.addEventListener(event, finish, { signal: controller.signal })
    }
    return () => {
      controller.abort()
      svg.onanimationend = null
    }
  }, [intro])
  return (
    <svg ref={logo} className="monogram" width="52" height="26" viewBox="0 0 60 26" aria-hidden="true">
      <path d={mark} pathLength="100" fill="currentColor" />
    </svg>
  )
}

function Home({ lang }) {
  const t = text[lang]
  const contacts = [
    [t.emailLabel, site.email && 'mailto:' + site.email],
    ['GitHub', site.github],
    ['Instagram', site.instagram],
  ].filter(([, url]) => url)
  return (
    <>
      <Hero lang={lang} />
      <Gallery lang={lang} />
      <section className="about container" id="sobre" aria-labelledby="h-about">
        <div>
          <h2 id="h-about">{t.about}</h2>
          <p className="label">{site.location}</p>
          <p>{t.lead}</p>
          <p>{t.bio}</p>
          {site.cv[lang] && <a className="accent" href={asset(site.cv[lang])} download>{t.cv} ↗</a>}
        </div>
        <div className="skills">
          {[['Front-end', site.stack.front], ['Back-end', site.stack.back], [t.infra, site.stack.infra]].map(([title, items]) => (
            <div key={title}>
              <h3 className="label">{title}</h3>
              <ul>
                {items.map(({ name, slug }) => (
                  <li key={slug}><img src={icons[slug]} width="19" height="19" alt="" loading="lazy" />{name}</li>
                ))}
              </ul>
            </div>
          ))}
          <p className="label">{lang === 'pt' ? 'Na prática' : 'In practice'}</p>
          {projects.map(p => (
            <Link key={p.slug} to={projectPath(lang, p.slug)}>
              {p[lang].name} ↗ <small>{p.stack.split(', ').slice(0, 2).join(' · ')}</small>
            </Link>
          ))}
        </div>
      </section>
      <footer id="contato" className="contact">
        <div className="container">
          <h2>{t.talk}</h2>
          <p>{t.talkLead}</p>
          <div className="contact-links">
            {contacts.map(([label, url]) => <a key={label} href={url}>{label} ↗</a>)}
            <Link to={homePath(lang)} aria-label={t.home} onClick={() => window.scrollTo(0, 0)}><Monogram intro={false} /></Link>
          </div>
        </div>
      </footer>
    </>
  )
}

function Nav({ route }) {
  const { lang } = route
  const t = text[lang]
  const [open, setOpen] = useState(false)
  const button = useRef(null)
  const { pathname, hash } = useLocation()

  useEffect(() => setOpen(false), [pathname, hash])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <nav className="nav" aria-label={t.menu}>
      <Link to={homePath(lang)} aria-label={`${site.name} — ${t.home}`}><Monogram /></Link>
      <span className="location">Campina Grande, BR</span>
      <button ref={button} type="button" className="menu-button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {t.menu}
      </button>
      <ul id="menu" className={open ? 'menu open' : 'menu'}>
        <li><Link to={`${homePath(lang)}#projetos`}>{t.work}</Link></li>
        <li><Link to={`${homePath(lang)}#sobre`}>{t.about}</Link></li>
        <li><Link to={`${homePath(lang)}#contato`}>{t.contact} ↗</Link></li>
      </ul>
      <div className="lang" role="group" aria-label={t.language}>
        {['pt', 'en'].map((code) => (
          <Link key={code} to={pathFor(code, route)} hrefLang={text[code].htmlLang} lang={text[code].htmlLang} aria-current={code === lang ? 'true' : undefined}>
            {code.toUpperCase()}
          </Link>
        ))}
      </div>
    </nav>
  )
}

function NotFound({ lang }) {
  const t = text[lang]
  return (
    <div className="contact container">
      <p className="label accent">404</p>
      <h1>{t.notFound}</h1>
      <Link className="label" to={homePath(lang)}>← {t.back}</Link>
    </div>
  )
}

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
