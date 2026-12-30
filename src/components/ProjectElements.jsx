import { text } from '../content.js'
import { asset } from '../routes.js'
import { ChatArt } from './ChatArt.jsx'

export const projectNumber = (index) => String(index + 1).padStart(2, '0')

export function ProjectMedia({ project, lang, caseStudy = false }) {
  if (!project.image) return <ChatArt lang={lang} />

  return <img
    loading={caseStudy ? undefined : 'lazy'}
    src={asset(project.image)}
    alt={caseStudy ? `${text[lang].caseStudy} · ${project[lang].name}` : project[lang].name}
  />
}

export function ProjectTags({ stack }) {
  return <div className="tags">{stack.split(', ').map((tag) => <span className="tech" key={tag}>{tag}</span>)}</div>
}
