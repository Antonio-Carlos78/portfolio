import { Link } from 'react-router'
import { site, text } from '../content.js'
import { homePath, pathFor } from '../routes.js'
import { Monogram } from './Monogram.jsx'

export function Header({ route }) {
  const { lang } = route
  const t = text[lang]
  const nextLang = lang === 'pt' ? 'en' : 'pt'
  const home = homePath(lang)

  return (
    <header className="header">
      <div className="nav wrap">
        <Link className="brand" to={`${home}#inicio`} aria-label={`${site.name}, ${t.home}`}>
          <Monogram />
        </Link>
        <nav id="navigation" aria-label={t.menu}>
          <Link className="nav-button" to={`${home}#projetos`}>{t.work}</Link>
          <Link className="nav-button" to={`${home}#sobre`}>{t.about}</Link>
          <Link className="nav-button" to={`${home}#contato`}>{t.contact}</Link>
        </nav>
        <Link className="language" to={pathFor(nextLang, route)} aria-label={t.switchLanguage} hrefLang={text[nextLang].htmlLang} lang={text[nextLang].htmlLang}>
          {lang.toUpperCase()} / {nextLang.toUpperCase()}
        </Link>
      </div>
    </header>
  )
}
