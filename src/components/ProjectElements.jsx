import { text } from '../content.js'
import { asset } from '../routes.js'
import { ChatArt } from './ChatArt.jsx'

export const projectNumber = (index) => String(index + 1).padStart(2, '0')

export function ProjectMedia({ project, lang, number, caseStudy = false }) {
  const Container = caseStudy ? 'figure' : 'div'
  const name = project[lang].name
  return (
    <Container className={caseStudy ? 'case-visual' : 'project-image'}>
      {project.image ? (
        <img
          loading={caseStudy ? undefined : 'lazy'}
          src={asset(project.image)}
          alt={caseStudy ? `${text[lang].caseStudy} · ${name}` : name}
        />
      ) : <ChatArt lang={lang} />}
      <span className="project-index">{number}</span>
    </Container>
  )
}

export function ProjectTags({ stack }) {
  return <div className="tags">{stack.map((tag) => <span className="tech" key={tag}>{tag}</span>)}</div>
}
