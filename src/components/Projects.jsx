import { Link } from 'react-router'
import { projects, text } from '../content.js'
import { projectIcon } from '../icons.js'
import { asset, projectPath } from '../routes.js'
import { Definition } from './Definition.jsx'

function projectNumber(index) {
  return String(index + 1).padStart(2, '0')
}

function Shot({ project, lang, className = '' }) {
  if (!project.image) return <div className={`slot slot-shot ${className}`}>{text[lang].shot}</div>
  const icon = projectIcon(project.icon)
  return (
    <figure className={`shot-wrap ${className}`}>
      <img className="shot" src={asset(project.image)} width="1600" height="1000" loading="lazy" alt={`${text[lang].shot}: ${project[lang].name}`} />
      <span className="shot-veil" aria-hidden="true">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square">
          {icon.paths.map((d) => <path key={d} d={d} />)}
          {icon.circles.map(([cx, cy, r]) => <circle key={`${cx}-${cy}-${r}`} cx={cx} cy={cy} r={r} />)}
        </svg>
      </span>
    </figure>
  )
}

export function ProjectCard({ project, index, lang }) {
  const p = project[lang]
  return (
    <article className="card">
      <span className="label accent">{projectNumber(index)}</span>
      <Shot project={project} lang={lang} />
      <h3>{p.name}</h3>
      <p className="muted">{p.summary}</p>
      <span className="label">{project.stack}</span>
      <Link className="more" to={projectPath(lang, project.slug)}>
        {text[lang].more}<span className="sr-only">: {p.name}</span> →
      </Link>
    </article>
  )
}

function CaseSection({ title, children }) {
  if (!children) return null
  return (
    <section className="row">
      <h2>{title}</h2>
      {typeof children === 'string' ? <p>{children}</p> : children}
    </section>
  )
}

export function Project({ lang, project }) {
  const t = text[lang]
  const p = project[lang]
  const number = projectNumber(projects.indexOf(project))
  return (
    <article className="case">
      <header className="case-head">
        <p className="label accent">{t.caseStudy} {number}{project.year ? ` · ${project.year}` : ''}</p>
        <h1>{p.name}</h1>
        <p className="lead">{p.summary}</p>
      </header>
      <Shot project={project} lang={lang} className="wide" />
      <dl className="facts">
        <Definition label={t.role}>{p.role}</Definition>
        <Definition label="Stack">{project.stack}</Definition>
        <Definition label={t.duration}>{p.duration}</Definition>
        <Definition label={t.links}>
          {project.demo || project.code ? (
            <>
              {project.demo && <a href={project.demo}>{p.demoLabel || 'Demo'}</a>}
              {project.demo && project.code && ' · '}
              {project.code && <a href={project.code}>{t.code}</a>}
            </>
          ) : t.private}
        </Definition>
      </dl>
      <CaseSection title={t.problem}>{p.problem}</CaseSection>
      <CaseSection title={t.decisions}>{p.decisions}</CaseSection>
      <CaseSection title={t.architecture}>
        {p.architecture?.length > 0 && (
          <ol className="flow">{p.architecture.map((step) => <li key={step}>{step}</li>)}</ol>
        )}
      </CaseSection>
      <CaseSection title={t.result}>{p.result}</CaseSection>
    </article>
  )
}
