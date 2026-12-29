import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { site, text } from '../content.js'
import { homePath, pathFor } from '../routes.js'
import { Monogram } from './Monogram.jsx'

export function Nav({ route }) {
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
      <span className="location">{site.shortLocation}</span>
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
