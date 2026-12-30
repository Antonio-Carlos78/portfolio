import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { site, text } from '../content.js'
import { homePath, pathFor } from '../routes.js'

export function Header({ route }) {
  const { lang } = route
  const t = text[lang]
  const nextLang = lang === 'pt' ? 'en' : 'pt'
  const home = homePath(lang)
  const [open, setOpen] = useState(false)
  const menuButton = useRef(null)
  const { pathname, hash } = useLocation()

  useEffect(() => setOpen(false), [pathname, hash, lang])

  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    const closeOnOutsideClick = (event) => {
      if (!event.target.closest('.nav')) setOpen(false)
    }
    const media = matchMedia('(min-width: 621px)')
    const closeOnResize = () => setOpen(false)
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('click', closeOnOutsideClick)
    media.addEventListener('change', closeOnResize)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('click', closeOnOutsideClick)
      media.removeEventListener('change', closeOnResize)
    }
  }, [open])

  const closeMenu = () => setOpen(false)

  return (
    <header className="header">
      <div className="nav wrap">
        <Link className="brand" to={`${home}#inicio`} aria-label={`${site.name}, ${t.home}`} onClick={closeMenu}>
          <span className="mark">A<span>C</span></span>
          <span className="brand-name">{site.name}<small>{t.role}</small></span>
        </Link>
        <button ref={menuButton} className="menu" type="button" aria-expanded={open} aria-label={open ? t.closeMenu : t.openMenu} aria-controls="navigation" onClick={() => setOpen(!open)}>☰</button>
        <nav id="navigation" className={open ? 'open' : ''} aria-label={t.menu}>
          <Link to={`${home}#projetos`} onClick={closeMenu}>{t.work}</Link>
          <Link to={`${home}#sobre`} onClick={closeMenu}>{t.about}</Link>
          <Link to={`${home}#contato`} onClick={closeMenu}>{t.contact}</Link>
        </nav>
        <Link className="language" to={pathFor(nextLang, route)} aria-label={t.switchLanguage} hrefLang={text[nextLang].htmlLang} lang={text[nextLang].htmlLang}>
          {lang.toUpperCase()} / {nextLang.toUpperCase()}
        </Link>
      </div>
    </header>
  )
}
