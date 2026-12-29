import { Link } from 'react-router'
import { site, text } from '../content.js'
import { asset, homePath } from '../routes.js'

export function Hero({ lang }) {
  const t = text[lang]
  const portrait = width => asset(`foto/${site.portrait}-${width}.webp`)
  const portraits = [480, 800, 1200].map(width => `${portrait(width)} ${width}w`).join(', ')

  return (
    <header className="hero-editorial">
      <div className="hero-composition container">
        <h1 className="hero-title" aria-label={`${site.name} — ${site.role[lang]}`}>
          <span className="hero-title-full" aria-hidden="true">FULL</span>
          <span className="hero-title-stack" aria-hidden="true">STACK</span>
        </h1>
        {site.hasPhoto && <div className="hero-portrait">
          <img src={portrait(800)} srcSet={portraits} sizes="(max-width: 760px) 80vw, 28vw" width="800" height="1000" alt={`${t.photoAlt} ${site.name}`} fetchPriority="high" />
        </div>}
        <span className="hero-star" aria-hidden="true">✳</span>
        <div className="hero-signature">
          <p>{site.name}</p>
          <span>{lang === 'pt' ? 'Desenvolvedor' : 'Developer'}</span>
        </div>
        <Link className="hero-cta" to={`${homePath(lang)}#projetos`}>
          <span className="hero-cta-arrow" aria-hidden="true">↘</span>
          <span>{lang === 'pt' ? 'Explorar projetos' : 'Explore projects'}</span>
        </Link>
      </div>
    </header>
  )
}
