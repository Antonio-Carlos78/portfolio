import { flushSync } from 'react-dom'
import { Link, useNavigate } from 'react-router'
import { projects, text } from '../content.js'
import { asset, homePath, projectPath } from '../routes.js'
import { Definition } from './Definition.jsx'

const projectText = {
  pt: {
    selected: 'Projetos selecionados',
    backToWork: 'Voltar aos projetos',
    contribution: 'Minha contribuição',
    privateLinks: 'Código e demonstração indisponíveis publicamente.',
  },
  en: {
    selected: 'Selected projects',
    backToWork: 'Back to projects',
    contribution: 'My contribution',
    privateLinks: 'The source code and demo are private.',
  },
}

function projectNumber(index) {
  return String(index + 1).padStart(2, '0')
}

function ProjectArrow({ back = false }) {
  return (
    <svg className="project-arrow" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={back ? 'M20 12H4m7-7-7 7 7 7' : 'M5 19 19 5M7 5h12v12'} stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function Shot({ project, lang, isCase = false }) {
  const p = project[lang]
  const browser = project.slug === 'voxly'
  return (
    <figure className={`project-visual project-visual--${project.slug}`}>
      {browser && (
        <div className="project-browser" aria-hidden="true">
          <span className="project-browser__controls"><i /><i /><i /></span>
          <span className="project-browser__address">voxly.com.br</span>
        </div>
      )}
      {project.image ? (
        <div className="project-visual__screen">
          <img
            src={asset(project.image)}
            width="1600"
            height="1000"
            loading={isCase ? 'eager' : 'lazy'}
            decoding={isCase ? 'auto' : 'async'}
            alt={isCase ? `${text[lang].shot} · ${p.name}` : ''}
          />
        </div>
      ) : (
        <div className="project-visual__diagram" aria-hidden="true">
          <ol>
            {p.architecture?.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </div>
      )}
    </figure>
  )
}

function ProjectCard({ project, index, lang }) {
  const p = project[lang]
  const to = projectPath(lang, project.slug)
  const navigate = useNavigate()

  function openCase(event) {
    const modified = event.altKey || event.ctrlKey || event.metaKey || event.shiftKey
    if (event.defaultPrevented || event.button !== 0 || modified) return
    if (!document.startViewTransition || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return

    event.preventDefault()
    if (document.querySelector('.project-visual--transition')) return

    const visual = event.currentTarget.querySelector('.project-visual')
    visual.classList.add('project-visual--transition')
    const transition = document.startViewTransition(() => flushSync(() => navigate(to)))
    const reset = () => visual.classList.remove('project-visual--transition')
    transition.finished.then(reset, reset)
  }

  return (
    <article className="project-card">
      <Link className="project-card__link" to={to} onClick={openCase}>
        <Shot project={project} lang={lang} />
        <div className="project-card__heading">
          <span className="project-number" aria-hidden="true">{projectNumber(index)}</span>
          <h3>{project.slug === 'voxly' ? 'Voxly' : p.name}</h3>
          <ProjectArrow />
        </div>
      </Link>
      <div className="project-card__notes">
        <p>{p.summary}</p>
        <p className="project-card__stack">{project.stack}</p>
      </div>
    </article>
  )
}

export function Gallery({ lang }) {
  return (
    <section className="project-gallery" id="projetos" aria-labelledby="h-work">
      <div className="container">
        <header className="project-gallery__head">
          <svg className="project-gallery__star" width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
            <path d="M22 2v40M2 22h40M8 8l28 28M36 8 8 36" stroke="currentColor" strokeWidth="1.7" />
          </svg>
          <h2 id="h-work">{projectText[lang].selected}</h2>
          <span className="project-gallery__range" aria-hidden="true">
            {projectNumber(0)} — {projectNumber(projects.length - 1)}
          </span>
        </header>
        <div className="project-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CaseSection({ title, children }) {
  if (!children) return null
  return (
    <section className="project-case__section">
      <h2>{title}</h2>
      {typeof children === 'string' ? <p>{children}</p> : children}
    </section>
  )
}

export function Project({ lang, project }) {
  const t = text[lang]
  const copy = projectText[lang]
  const p = project[lang]
  const number = projectNumber(projects.indexOf(project))

  return (
    <article className="project-case">
      <div className="container">
        <header className="project-case__head">
          <Link className="project-case__back" to={`${homePath(lang)}#projetos`}>
            <ProjectArrow back />
            {copy.backToWork}
          </Link>
          <p className="project-case__eyebrow">{t.caseStudy} / {number}{project.year ? ` · ${project.year}` : ''}</p>
          <h1>{p.name}</h1>
          <p className="project-case__summary">{p.summary}</p>
        </header>
        <Shot project={project} lang={lang} isCase />
        <dl className="project-case__facts">
          <Definition label={copy.contribution}>{p.role}</Definition>
          <Definition label="Stack">{project.stack}</Definition>
          <Definition label={t.duration}>{p.duration}</Definition>
          <Definition label={t.links}>
            {project.demo || project.code ? (
              <span className="project-case__links">
                {project.demo && <a href={project.demo}>{p.demoLabel || 'Demo'} <ProjectArrow /></a>}
                {project.code && <a href={project.code}>{t.code} <ProjectArrow /></a>}
              </span>
            ) : copy.privateLinks}
          </Definition>
        </dl>
        <div className="project-case__body">
          <CaseSection title={t.problem}>{p.problem}</CaseSection>
          <CaseSection title={t.decisions}>{p.decisions}</CaseSection>
          <CaseSection title={t.architecture}>
            {p.architecture?.length > 0 && (
              <ol className="project-case__flow">{p.architecture.map((step) => <li key={step}>{step}</li>)}</ol>
            )}
          </CaseSection>
          <CaseSection title={t.result}>{p.result}</CaseSection>
        </div>
      </div>
    </article>
  )
}
