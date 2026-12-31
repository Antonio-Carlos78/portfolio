import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { projects, site, text } from '../content.js'
import { asset, homePath, projectPath } from '../routes.js'
import { arrow } from '../icons.jsx'
import { ProjectMedia, ProjectTags, projectNumber } from './ProjectElements.jsx'
import { HeroScene } from './HeroScene.jsx'

const iconAliases = {
  'React 19': 'react', CSS3: 'css', 'Tailwind CSS': 'tailwindcss', 'Alpine.js': 'alpinedotjs',
  'PHP 8.3': 'php', 'Laravel 13': 'laravel', 'Livewire v4': 'livewire', 'Socket.IO': 'socketdotio',
}
const stacks = Object.values(site.stack).map((group) => group.map((name) => ({
  name,
  icon: asset(`media/tech/${iconAliases[name] ?? name.toLowerCase()}.svg`),
})))

function updateProjectGlow(event) {
  if (event.pointerType !== 'mouse') return
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`)
  event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`)
}

function BackToTop({ hero, home, label }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = hero.current
    if (!element || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [hero])

  return (
    <Link
      className={`back-to-top${visible ? ' is-visible' : ''}`}
      to={`${home}#inicio`}
      onClick={() => hero.current?.scrollIntoView()}
      aria-label={label}
      title={label}
      tabIndex={visible ? 0 : -1}
    >
      <span aria-hidden="true">↑</span>
    </Link>
  )
}

export function Home({ lang }) {
  const hero = useRef(null)
  const t = text[lang]
  const home = homePath(lang)

  return (
    <>
      <section className="hero" id="inicio" ref={hero}>
        <HeroScene />
        <div className="hero-grid wrap">
          <div className="hero-copy">
            <div className="eyebrow">{t.role}</div>
            <h1><span>{t.headline[0]}</span><em>{t.headline[1]}</em></h1>
            <div className="actions">
              <Link className="primary specular-button" to={`${home}#projetos`}>{t.view}{arrow}</Link>
              <Link className="secondary" to={`${home}#contato`}>{t.talk}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="projects section" id="projetos" aria-label={t.work}>
        <div className="wrap">
          <div className="project-grid">
            {projects.map((project, index) => (
              <article
                className="project"
                key={project.slug}
                onPointerMove={updateProjectGlow}
              >
                <ProjectMedia project={project} lang={lang} number={projectNumber(index)} />
                <div className="project-body">
                  <h3>{project[lang].name}</h3>
                  <p>{project[lang].summary}</p>
                  <ProjectTags stack={project.stack} />
                  <Link className="case" to={projectPath(lang, project.slug)}>{t.case} {arrow}</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about section" id="sobre" aria-labelledby="ref-about">
        <div className="wrap about-grid">
          <div className="about-copy">
            <h2 id="ref-about">{t.about}</h2>
            <div className="location">⌖ &nbsp; {site.location}</div>
            {(Array.isArray(t.bio) ? t.bio : [t.bio]).map((paragraph) => (
              <p className="bio" key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="about-content">
            <div className="about-skills">
              <h3 className="about-block-title">{t.stackTitle}</h3>
              {stacks.map((group, index) => (
                <div className="skill-group" key={t.stack[index]}>
                  <h3 className="stack-heading">{t.stack[index]}</h3>
                  <ul className="skill-list">
                    {group.map(({ name, icon }) => (
                      <li className="skill-icon" tabIndex={0} data-name={name} key={name}>
                        <img src={icon} width="28" height="28" alt="" loading="lazy" />
                        <span className="sr-only">{name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="about-projects">
              <h3 className="stack-heading">{t.inPractice}</h3>
              {projects.map((project) => (
                <Link key={project.slug} to={projectPath(lang, project.slug)}>
                  <span>{project[lang].name}</span>
                  <small>{project.stack.slice(0, 2).join(' · ')}</small>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="contact section" id="contato" aria-labelledby="ref-contact">
        <div className="wrap contact-layout">
          <div className="contact-copy">
            <span className="contact-kicker">{t.contact}</span>
            <h2 id="ref-contact">{t.contactTitle}</h2>
          </div>
          <div className="contact-actions">
            <p>{t.contactInvite}</p>
            <div className="contact-buttons">
              <a className="primary specular-button" href={site.whatsappUrl} target="_blank" rel="noopener noreferrer">{t.whatsapp} {arrow}</a>
            </div>
            <div className="contact-social">
              <a href={`mailto:${site.email}`}>{t.email}</a>
              <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a>
            </div>
          </div>
        </div>
      </section>
      <BackToTop hero={hero} home={home} label={t.backToTop} />
    </>
  )
}
