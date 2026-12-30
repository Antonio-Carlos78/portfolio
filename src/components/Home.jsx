import { Link } from 'react-router'
import { projects, site, text } from '../content.js'
import { asset, homePath, projectPath } from '../routes.js'
import { arrow } from '../icons.jsx'
import { ChatArt } from './ChatArt.jsx'

export function Home({ lang }) {
  const t = text[lang]
  const home = homePath(lang)
  const stacks = [site.stack.front, site.stack.back, site.stack.infra]

  return (
    <>
      <section className="hero" id="inicio">
        <video className="hero-video" autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
          <source src={asset('media/hero.mp4')} type="video/mp4" />
        </video>
        <div className="hero-grid wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="dash" /><span>{t.role}</span></div>
            <h1><span>{t.headline[0]}</span><em>{t.headline[1]}</em></h1>
            <p>{t.lead}</p>
            <div className="actions">
              <Link className="primary specular-button" to={`${home}#projetos`}>{t.view}{arrow}</Link>
              <Link className="secondary" to={`${home}#contato`}>{t.talk}</Link>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true"><div className="art-fade" /><span className="art-coordinate">AC / 01</span></div>
        </div>
        <div className="hero-bottom wrap"><span>PORTFOLIO / 2026</span><Link to={`${home}#projetos`}>{t.explore} <span className="arrow">↓</span></Link></div>
      </section>

      <section className="projects section" id="projetos" aria-labelledby="ref-projects">
        <div className="wrap">
          <div className="section-top">
            <div><div className="kicker"><span>01</span> / PORTFOLIO</div><h2 id="ref-projects">{t.work}</h2></div>
            <p>{t.projectIntro}</p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article
                className="project"
                key={project.slug}
                onPointerMove={(event) => {
                  if (event.pointerType !== 'mouse') return
                  const rect = event.currentTarget.getBoundingClientRect()
                  event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`)
                  event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`)
                }}
              >
                <div className="project-image">
                  {project.image
                    ? <img loading="lazy" src={asset(project.image)} alt={project[lang].name} />
                    : <ChatArt lang={lang} />}
                  <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="project-body">
                  <h3>{project[lang].name}</h3>
                  <p>{project[lang].summary}</p>
                  <div className="tags">{project.stack.split(', ').map((tag) => <span className="tech" key={tag}>{tag}</span>)}</div>
                  <Link className="case" to={projectPath(lang, project.slug)}>{t.case} {arrow}</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about section" id="sobre" aria-labelledby="ref-about">
        <div className="wrap about-grid">
          <div>
            <div className="kicker"><span>02</span> / PROFILE</div>
            <h2 id="ref-about">{t.about}</h2>
            <div className="location">⌖ &nbsp; {site.location}</div>
          </div>
          <div>
            <p className="bio">{t.bio}</p>
            {stacks.map((group, index) => (
              <div key={t.stack[index]}>
                <div className="stack-heading">{t.stack[index]}</div>
                <div className="tags">{group.map((name) => <span className="tech" key={name}>{name}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact section" id="contato" aria-labelledby="ref-contact">
        <div className="wrap">
          <div className="kicker"><span>03</span> / CONTACT</div>
          <h2 id="ref-contact">{t.contactTitle}</h2>
          <a className="primary specular-button" href={`mailto:${site.email}`}>{t.email} {arrow}</a>
          <div className="social">
            <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a>
          </div>
        </div>
      </section>
    </>
  )
}
