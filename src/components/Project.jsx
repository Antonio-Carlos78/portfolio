import { Link } from 'react-router'
import { projects, text } from '../content.js'
import { homePath } from '../routes.js'
import { arrow } from '../icons.jsx'
import { ProjectMedia, ProjectTags, projectNumber } from './ProjectElements.jsx'

export function Project({ lang, project }) {
  const t = text[lang]
  const p = project[lang]
  const number = projectNumber(projects.indexOf(project))
  const links = [
    project.demo && { label: t.demo, href: project.demo },
    project.code && { label: t.code, href: project.code },
  ].filter(Boolean)

  return (
    <>
      <section className="case-hero">
        <div className="wrap">
          <Link className="case-back" to={`${homePath(lang)}#projetos`}>← {t.backToWork}</Link>
          <div className="kicker"><span>{number}</span> / {t.caseStudy}{project.year ? ` · ${project.year}` : ''}</div>
          <h1>{p.name}</h1>
          <p className="case-lead">{p.summary}</p>
          <ProjectTags stack={project.stack} />
          {links.length > 0 && (
            <div className="actions">
              {links[0] && <a className="primary specular-button" href={links[0].href} target="_blank" rel="noopener noreferrer">{links[0].label} {arrow}</a>}
              {links[1] && <a className="secondary" href={links[1].href} target="_blank" rel="noopener noreferrer">{links[1].label} ↗</a>}
            </div>
          )}
        </div>
      </section>

      <section className="projects section">
        <div className="wrap">
          <figure className="case-visual">
            <ProjectMedia project={project} lang={lang} caseStudy />
            <span className="project-index">{number}</span>
          </figure>
          <dl className="case-facts">
            <div><dt>{t.contribution}</dt><dd>{p.role}</dd></div>
            <div>
              <dt>{t.links}</dt>
              <dd className="case-links">
                {links.length
                  ? links.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>)
                  : t.privateLinks}
              </dd>
            </div>
          </dl>
          <div className="case-sections">
            {[
              [t.problem, p.problem],
              [t.decisions, p.decisions],
              [t.architecture, p.architecture],
              [t.result, p.result],
            ].map(([title, content], index) => (
              <section className="case-section" key={title}>
                <div>
                  <div className="kicker"><span>{String(index + 1).padStart(2, '0')}</span> / CASE</div>
                  <h2>{title}</h2>
                </div>
                <div>
                  {Array.isArray(content)
                    ? <ol className="case-flow">{content.map((step) => <li key={step}>{step}</li>)}</ol>
                    : <p>{content}</p>}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
