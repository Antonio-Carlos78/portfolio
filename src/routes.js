import { site, projects, text } from './content.js'

const segment = { pt: 'projetos', en: 'work' }

// Caminho público do GitHub Pages (/portfolio/); em outro host, ajuste `base` no vite.config.js.
export const base = import.meta.env.BASE_URL
export const asset = (path) => base + path.replace(/^\//, '')
export const withBase = (path) => base.replace(/\/$/, '') + path

export const homePath = (lang) => `/${lang}/`
export const projectPath = (lang, slug) => `/${lang}/${segment[lang]}/${slug}/`
export const notFoundPath = (lang) => `/${lang}/404/`

// Descobre idioma e página a partir do endereço.
export function parsePath(pathname) {
  const [first, second, slug, extra] = pathname.split('/').filter(Boolean)
  const lang = first === 'en' ? 'en' : 'pt'
  if (!first) return { lang, page: 'home' }
  if (first !== 'pt' && first !== 'en') return { lang, page: 'notFound' }
  if (!second) return { lang, page: 'home' }
  const project = second === segment[lang] && !extra && projects.find((p) => p.slug === slug)
  return project ? { lang, page: 'project', project } : { lang, page: 'notFound' }
}

export function pathFor(lang, route) {
  if (route.page === 'project') return projectPath(lang, route.project.slug)
  return route.page === 'home' ? homePath(lang) : notFoundPath(lang)
}

export function meta(route) {
  const { lang, page, project } = route
  const t = text[lang]
  if (page === 'project') {
    return { title: `${project[lang].name} — ${site.name}`, description: project[lang].summary }
  }
  if (page === 'notFound') return { title: `${t.notFound} — ${site.name}`, description: t.notFound }
  return { title: `${site.name} — ${site.role[lang]}`, description: t.description(site.name) }
}
