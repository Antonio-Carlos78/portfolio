import { Link } from 'react-router'
import { projects, site, text } from '../content.js'
import { asset, homePath, projectPath } from '../routes.js'
import { icons } from '../tech.js'
import { Hero } from './Hero.jsx'
import { Gallery } from './Projects.jsx'
import { BalancedText } from './BalancedText.jsx'
import { Monogram } from './Monogram.jsx'

export function Home({ lang }) {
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
      <section className="about" id="sobre" aria-labelledby="h-about">
        <div className="about-content container">
          <div>
            <h2 id="h-about">{t.about}</h2>
            <p className="label">{site.location}</p>
            <p><BalancedText>{t.lead}</BalancedText></p>
            <p><BalancedText>{t.bio}</BalancedText></p>
            {site.cv[lang] && <a className="accent" href={asset(site.cv[lang])} download>{t.cv}</a>}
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
            <p className="label">{t.inPractice}</p>
            {projects.map(p => (
              <Link key={p.slug} to={projectPath(lang, p.slug)}>
                {p[lang].name} <small>{p.stack.split(', ').slice(0, 2).join(' · ')}</small>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <footer id="contato" className="contact">
        <div className="container">
          <h2><BalancedText>{t.talk}</BalancedText></h2>
          <div className="contact-links">
            {contacts.map(([label, url]) => <a key={label} href={url}>{label}</a>)}
            <Link to={homePath(lang)} aria-label={t.home} onClick={() => window.scrollTo(0, 0)}><Monogram intro={false} /></Link>
          </div>
        </div>
      </footer>
    </>
  )
}
