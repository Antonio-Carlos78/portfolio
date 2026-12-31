import { text } from '../content.js'
import { asset } from '../routes.js'
import { ChatArt } from './ChatArt.jsx'


export function ProjectMedia({ project, lang, caseStudy = false }) {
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
    </Container>
  )
}

export function ProjectTags({ stack }) {
  return <div className="tags">{stack.map((tag) => <span className="tech" key={tag}>{tag}</span>)}</div>
}
