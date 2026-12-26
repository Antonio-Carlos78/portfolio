import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { site, projects, text } from './content.js'
import { base, asset, parsePath, pathFor, homePath, projectPath, meta } from './routes.js'
import { letterPaths } from './monogram.js'
import { projectIcon } from './icons.js'

function Monogram() {
  const [a, b] = letterPaths(site.initials)
  return (
    <svg width="44" height="44" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M7 1H25L31 7V25L25 31H7L1 25V7Z" fill="none" stroke="var(--accent)" />
      <g fill="none" stroke="var(--ivory)" strokeWidth="2" strokeLinecap="square">
        <path transform="translate(7 9)" d={a} />
        <path transform="translate(18 9)" d={b} />
      </g>
    </svg>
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
      <button ref={button} type="button" className="menu-button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {t.menu}
      </button>
      <ul id="menu" className={open ? 'menu open' : 'menu'}>
        <li><Link to={`${homePath(lang)}#projetos`}>{t.work}</Link></li>
        <li><Link to={`${homePath(lang)}#sobre`}>{t.about}</Link></li>
        <li><Link to={`${homePath(lang)}#contato`}>{t.contact}</Link></li>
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

function Photo({ t }) {
  if (!site.hasPhoto) return <div className="slot slot-photo">{t.photo}</div>
  const set = (ext) => [480, 800, 1200].map((w) => `${asset(`foto/retrato-${w}.${ext}`)} ${w}w`).join(', ')
  const sizes = '(max-width: 800px) 100vw, 40vw'
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img className="photo" src={asset('foto/retrato-800.jpg')} width="800" height="1000" alt={`${t.photoAlt} ${site.name}`} fetchPriority="high" />
    </picture>
  )
}

function Shot({ project, lang, className = '' }) {
  if (!project.image) return <div className={`slot slot-shot ${className}`}>{text[lang].shot}</div>
  const icon = projectIcon(project.icon)
  return (
    <figure className={`shot-wrap ${className}`}>
      <img className="shot" src={asset(project.image)} width="1600" height="1000" loading="lazy" alt={`${text[lang].shot}: ${project[lang].name}`} />
      <span className="shot-veil" aria-hidden="true">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square">
          {icon.paths.map((d) => <path key={d} d={d} />)}
          {icon.circles.map(([cx, cy, r]) => <circle key={`${cx}-${cy}-${r}`} cx={cx} cy={cy} r={r} />)}
        </svg>
      </span>
    </figure>
  )
}

function ProjectCarousel({ lang }) {
  const t = text[lang]
  const track = useRef(null)
  const drag = useRef(null)
  const [range, setRange] = useState({ first: 1, last: Math.min(3, projects.length) })

  useEffect(() => {
    const list = track.current
    function updateRange() {
      const width = list.firstElementChild.getBoundingClientRect().width
      if (!width) return
      const count = Math.round(list.clientWidth / width)
      const start = Math.max(0, Math.min(Math.round(list.scrollLeft / width), projects.length - count))
      const first = start + 1
      const last = Math.min(start + count, projects.length)
      setRange(prev => prev.first === first && prev.last === last ? prev : { first, last })
    }
    const observer = new ResizeObserver(updateRange)
    observer.observe(list.firstElementChild)
    list.addEventListener('scroll', updateRange)
    return () => {
      observer.disconnect()
      list.removeEventListener('scroll', updateRange)
    }
  }, [])

  function move(direction) {
    const list = track.current
    list.scrollBy({ left: direction * list.firstElementChild.getBoundingClientRect().width })
  }

  function startDrag(e) {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    drag.current = { id: e.pointerId, x: e.clientX, left: e.currentTarget.scrollLeft, active: false }
    e.target.setPointerCapture(e.pointerId)
  }

  function dragProjects(e) {
    const start = drag.current
    if (start?.id !== e.pointerId) return
    const list = e.currentTarget
    const distance = start.x - e.clientX
    if (!start.active) {
      if (Math.abs(distance) < 6) return
      start.active = true
      list.setPointerCapture(e.pointerId)
      list.classList.add('dragging')
    }
    list.scrollLeft = start.left + distance
  }

  function endDrag(e) {
    const start = drag.current
    if (start?.id !== e.pointerId) return
    drag.current = null
    if (!start.active) return
    const list = e.currentTarget
    const width = list.firstElementChild.getBoundingClientRect().width
    const distance = list.scrollLeft - start.left
    const steps = Math.sign(distance) * Math.floor(Math.abs(distance) / width + 0.8)
    list.classList.remove('dragging')
    list.scrollTo({ left: start.left + steps * width })
  }

  return (
    <section id="projetos" aria-labelledby="h-work">
      <div className="section-head">
        <h2 id="h-work">{t.work}</h2>
        <div className="carousel-controls">
          <button type="button" aria-label={t.previousProject} disabled={range.first === 1} onClick={() => move(-1)}>←</button>
          <span className="label" aria-live="polite" aria-atomic="true">
            {range.first}{range.first !== range.last && `–${range.last}`} / {projects.length}
          </span>
          <button type="button" aria-label={t.nextProject} disabled={range.last === projects.length} onClick={() => move(1)}>→</button>
        </div>
      </div>
      <div
        className="project-track"
        ref={track}
        onPointerDown={startDrag}
        onPointerMove={dragProjects}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDragStart={e => e.preventDefault()}
      >
        {projects.map((p, i) => (
          <article className="card" key={p.slug}>
            <span className="label accent">{String(i + 1).padStart(2, '0')}</span>
            <Shot project={p} lang={lang} />
            <h3>{p[lang].name}</h3>
            <p className="muted">{p[lang].summary}</p>
            <span className="label">{p.stack}</span>
            <Link className="more" to={projectPath(lang, p.slug)}>
              {t.more}<span className="sr-only">: {p[lang].name}</span> →
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

function Home({ lang }) {
  const t = text[lang]
  const contacts = [
    site.email && { href: `mailto:${site.email}`, label: t.emailLabel, primary: true },
    site.github && { href: site.github, label: 'GitHub', external: true },
    site.instagram && { href: site.instagram, label: 'Instagram', external: true },
    site.linkedin && { href: site.linkedin, label: 'LinkedIn', external: true },
  ].filter(Boolean)
  return (
    <>
      <header className="hero">
        <div className="hero-text rise">
          <p className="label accent">{site.role[lang]}</p>
          <h1>{t.h1}</h1>
          <span className="rule" />
          <p className="lead">{t.lead}</p>
          <div className="actions">
            <Link className="button primary" to={`${homePath(lang)}#projetos`}>{t.cta}</Link>
            <Link className="button" to={`${homePath(lang)}#contato`}>{t.cta2}</Link>
          </div>
        </div>
        <div className="hero-photo"><Photo t={t} /></div>
      </header>

      <ProjectCarousel lang={lang} />

      <section id="sobre" className="about" aria-labelledby="h-about">
        <div className="about-text">
          <h2 id="h-about">{t.about}</h2>
          {site.location && <p className="label">{site.location}</p>}
          <p className="muted">{t.bio}</p>
          {site.cv[lang] && <a className="accent" href={asset(site.cv[lang])} download>{t.cv} →</a>}
        </div>
        <dl className="stack">
          {[['Front-end', site.stack.front], ['Back-end', site.stack.back], [t.infra, site.stack.infra]].map(([k, items]) => (
            <div key={k}>
              <dt className="label accent">{k}</dt>
              <dd>
                <ul className="stack-icons">
                  {items.map((tech) => (
                    <li key={tech.slug} className="stack-item" tabIndex={0}>
                      <img
                        className="stack-icon"
                        src={`https://cdn.simpleicons.org/${tech.slug}/b0a3a1`}
                        alt=""
                        loading="lazy"
                        width="28"
                        height="28"
                        aria-hidden="true"
                      />
                      <span className="stack-tip" role="tooltip">{tech.name}</span>
                      <span className="sr-only">{tech.name}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <footer id="contato" className="contact">
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2l10 10-10 10L2 12z" fill="none" stroke="var(--accent)" />
          <path d="M12 8l4 4-4 4-4-4z" fill="var(--accent)" />
        </svg>
        <h2>{t.talk}</h2>
        <ul className="contact-list">
          {contacts.map((c) => (
            <li key={c.label}>
              <a
                className={c.primary ? 'contact-primary' : undefined}
                href={c.href}
                target={c.external ? '_blank' : undefined}
                rel={c.external ? 'noopener noreferrer' : undefined}
              >
                {c.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </>
  )
}

function Project({ lang, project }) {
  const t = text[lang]
  const p = project[lang]
  const number = String(projects.indexOf(project) + 1).padStart(2, '0')
  return (
    <article className="case">
      <header className="case-head">
        <p className="label accent">{t.caseStudy} {number}{project.year ? ` · ${project.year}` : ''}</p>
        <h1>{p.name}</h1>
        <p className="lead">{p.summary}</p>
      </header>
      <Shot project={project} lang={lang} className="wide" />
      <dl className="facts">
        {p.role && <div><dt className="label">{t.role}</dt><dd>{p.role}</dd></div>}
        {project.stack && <div><dt className="label">Stack</dt><dd>{project.stack}</dd></div>}
        {p.duration && <div><dt className="label">{t.duration}</dt><dd>{p.duration}</dd></div>}
        <div>
          <dt className="label">{t.links}</dt>
          <dd>
            {project.demo || project.code ? (
              <>
                {project.demo && <a href={project.demo}>{p.demoLabel || 'Demo'}</a>}
                {project.demo && project.code && ' · '}
                {project.code && <a href={project.code}>{t.code}</a>}
              </>
            ) : t.private}
          </dd>
        </div>
      </dl>
      {p.problem && <section className="row"><h2>{t.problem}</h2><p>{p.problem}</p></section>}
      {p.decisions && <section className="row"><h2>{t.decisions}</h2><p>{p.decisions}</p></section>}
      {p.architecture?.length > 0 && (
        <section className="row">
          <h2>{t.architecture}</h2>
          <ol className="flow">{p.architecture.map((step) => <li key={step}>{step}</li>)}</ol>
        </section>
      )}
      {p.result && <section className="row"><h2>{t.result}</h2><p>{p.result}</p></section>}
    </article>
  )
}

function NotFound({ lang }) {
  const t = text[lang]
  return (
    <div className="contact">
      <p className="label accent">404</p>
      <h1>{t.notFound}</h1>
      <Link className="button primary" to={homePath(lang)}>{t.back}</Link>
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
        window.scrollTo(0, 0)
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
