import { Link } from 'react-router'
import { text } from '../content.js'
import { homePath } from '../routes.js'
import { arrow } from '../icons.jsx'

export function NotFound({ lang }) {
  const t = text[lang]
  return (
    <section className="case-hero not-found">
      <div className="wrap">
        <div className="kicker"><span>404</span> / ERROR</div>
        <h1>{t.notFound}</h1>
        <div className="actions"><Link className="primary specular-button" to={homePath(lang)}>{t.backHome} {arrow}</Link></div>
      </div>
    </section>
  )
}
