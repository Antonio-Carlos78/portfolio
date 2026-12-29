import { Link } from 'react-router'
import { text } from '../content.js'
import { homePath } from '../routes.js'

export function NotFound({ lang }) {
  const t = text[lang]
  return (
    <div className="contact container">
      <p className="label accent">404</p>
      <h1>{t.notFound}</h1>
      <Link className="label" to={homePath(lang)}>{t.back}</Link>
    </div>
  )
}
