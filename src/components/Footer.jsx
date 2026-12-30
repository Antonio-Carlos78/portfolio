import { Link } from 'react-router'
import { site, text } from '../content.js'
import { homePath } from '../routes.js'

export function Footer({ lang }) {
  const home = homePath(lang)
  return (
    <footer>
      <div className="wrap">{site.name} <Link to={`${home}#inicio`}>{text[lang].back}</Link></div>
    </footer>
  )
}
