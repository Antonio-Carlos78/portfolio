// Gera um HTML por página e idioma, com as tags de SEO, além de sitemap, robots e favicon.
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import * as app from '../dist-ssr/entry-server.js'

const { site, projects, render, parsePath, pathFor, meta, homePath, projectPath, notFoundPath, faviconSvg, withBase } = app
const template = await readFile('dist/index.html', 'utf8')
const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function page(url) {
  const route = parsePath(url)
  const { title, description } = meta(route)
  const abs = (lang) => site.url + pathFor(lang, route)
  const tags = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}">`,
  ]
  if (route.page === 'notFound') {
    tags.push('<meta name="robots" content="noindex">')
  } else {
    tags.push(
      `<link rel="canonical" href="${abs(route.lang)}">`,
      `<link rel="alternate" hreflang="pt-BR" href="${abs('pt')}">`,
      `<link rel="alternate" hreflang="en" href="${abs('en')}">`,
      `<link rel="alternate" hreflang="x-default" href="${abs('pt')}">`,
      `<meta property="og:type" content="website">`,
      `<meta property="og:title" content="${escape(title)}">`,
      `<meta property="og:description" content="${escape(description)}">`,
      `<meta property="og:url" content="${abs(route.lang)}">`,
      `<meta property="og:locale" content="${route.lang === 'pt' ? 'pt_BR' : 'en_US'}">`,
    )
    if (site.hasPhoto) tags.push(`<meta property="og:image" content="${site.url}/foto/retrato-1200.jpg">`)
    const person = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: site.name,
      jobTitle: site.role[route.lang],
      url: site.url,
      sameAs: [site.github, site.instagram, site.linkedin].filter(Boolean),
    }
    tags.push(`<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`)
  }
  return template
    .replace('<html lang="pt-BR">', `<html lang="${route.lang === 'pt' ? 'pt-BR' : 'en'}">`)
    .replace('<!--head-->', () => tags.join('\n    '))
    .replace('<!--app-->', () => render(withBase(url)))
}

async function save(file, content) {
  await mkdir(file.slice(0, file.lastIndexOf('/')), { recursive: true })
  await writeFile(file, content)
}

const indexable = ['pt', 'en'].flatMap((lang) => [homePath(lang), ...projects.map((p) => projectPath(lang, p.slug))])

for (const url of [...indexable, notFoundPath('pt'), notFoundPath('en')]) {
  await save(`dist${url}index.html`, page(url))
}
// Preserva os links compartilhados antes da mudança de nome do Desktop Robot.
for (const lang of ['pt', 'en']) {
  const oldPath = projectPath(lang, 'robot-mascot-desktop')
  const target = withBase(projectPath(lang, 'desktop-robot'))
  await save(`dist${oldPath}index.html`, `<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=${target}"><title>Desktop Robot</title><a href="${target}">Desktop Robot</a>`)
}
await save('dist/index.html', page('/'))
await save('dist/404.html', page(notFoundPath('pt')))
await save('dist/favicon.svg', faviconSvg(site.initials))
await save(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable.map((u) => `  <url><loc>${site.url}${u}</loc></url>`).join('\n')}\n</urlset>\n`,
)
await save('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`)
await rm('dist-ssr', { recursive: true, force: true })

const pending = JSON.stringify({ site, projects }).match(/\[[^\]"{}]*[A-ZÀ-Ú][^\]"{}]*\]|seudominio|Nome Sobrenome/g)
console.log(`\n${indexable.length} páginas geradas em dist/.`)
if (pending) console.log(`ATENÇÃO: ainda há ${pending.length} dados provisórios em src/content.js. Não publique assim.`)
