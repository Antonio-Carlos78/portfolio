import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { projects, site, text } from '../content.js'
import { asset, homePath, projectPath } from '../routes.js'
import { arrow } from '../icons.jsx'
import { ProjectMedia, ProjectTags } from './ProjectElements.jsx'
import { HeroScene } from './HeroScene.jsx'
import { mark } from '../monogram.js'

const iconAliases = {
  'React 19': 'react', CSS3: 'css', 'Tailwind CSS': 'tailwindcss', 'Alpine.js': 'alpinedotjs',
  'PHP 8.3': 'php', 'Laravel 13': 'laravel', 'Livewire v4': 'livewire', 'Socket.IO': 'socketdotio',
}
const stacks = Object.values(site.stack).map((group) => group.map((name) => ({
  name,
  icon: asset(`media/tech/${iconAliases[name] ?? name.toLowerCase()}.svg`),
})))

function TechStack({ t }) {
  const ref = useRef(null)
  const [circuit, setCircuit] = useState({ w: 0, h: 0, core: null, items: [] })
  const [active, setActive] = useState(null)
  const groupOrder = ['front', 'data', 'infra', 'back']
  const groupMeta = { front: { label: t.stack[0], items: stacks[0], side: 'left' }, data: { label: t.stack[1], items: stacks[1], side: 'right' }, infra: { label: t.stack[2], items: stacks[2], side: 'right' }, back: { label: t.stack[3], items: stacks[3], side: 'left' } }

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const build = () => {
      const r = el.getBoundingClientRect()
      const columns = el.querySelector('.stack-columns')
      if (!columns) return
      const grid = columns.getBoundingClientRect()
      const items = []
      const rects = {}
      groupOrder.forEach((key) => {
        const groupEl = el.querySelector(`[data-group="${key}"]`)
        if (!groupEl) return
        const gr = groupEl.getBoundingClientRect()
        rects[key] = gr
        groupEl.querySelectorAll('.skill-icon').forEach((icon) => {
          const image = icon.querySelector('img')
          if (!image) return
          const b = image.getBoundingClientRect()
          items.push({
            name: icon.dataset.name,
            group: key,
            x: b.left - r.left + b.width / 2,
            y: b.top - r.top + b.height / 2,
            bottom: b.bottom - r.top,
          })
        })
      })
      const singleColumn = window.matchMedia('(max-width: 620px)').matches
      const left = Math.max(rects.front.right, rects.back.right)
      const right = Math.min(rects.data.left, rects.infra.left)
      const top = singleColumn ? rects.data.bottom : Math.max(rects.front.bottom, rects.data.bottom)
      const bottom = singleColumn ? rects.back.top : Math.min(rects.back.top, rects.infra.top)
      const core = {
        x: (singleColumn || left >= right ? grid.left + grid.width / 2 : (left + right) / 2) - r.left,
        y: (top + bottom) / 2 - r.top,
      }
      setCircuit({ w: r.width, h: r.height, core, items })
    }
    build()
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(build) : null
    ro?.observe(el)
    window.addEventListener('resize', build)
    return () => { ro?.disconnect(); window.removeEventListener('resize', build) }
  }, [t])

  const mainPaths = circuit.core ? groupOrder.flatMap((key) => {
    const rows = []
    circuit.items.filter((item) => item.group === key).forEach((item) => {
      const row = rows.find((entry) => Math.abs(entry[0].y - item.y) < 4)
      if (row) row.push(item)
      else rows.push([item])
    })
    return rows.map((row, index) => {
      const left = Math.min(...row.map((item) => item.x))
      const right = Math.max(...row.map((item) => item.x))
      const busY = Math.max(...row.map((item) => item.bottom)) + 12
      const onLeft = groupMeta[key].side === 'left'
      const junctionX = onLeft
        ? Math.min(circuit.w - 8, right + 16)
        : Math.max(8, left - 16)
      const endX = onLeft ? left : right
      return {
        key: `${key}-${index}`,
        group: key,
        row,
        busY,
        d: `M ${circuit.core.x} ${circuit.core.y} H ${junctionX} V ${busY} H ${endX}`,
      }
    })
  }) : []

  const itemPaths = mainPaths.flatMap(({ group, row, busY }) => row.map((item) => ({
    ...item,
    end: { x: item.x, y: item.bottom + 2 },
    d: `M ${item.x} ${busY} V ${item.bottom + 2}`,
    group,
  })))

  const renderGroup = (key) => {
    const meta = groupMeta[key]
    return (
      <div className={`skill-group ${meta.side === 'right' ? 'stack-group--right' : ''}`} data-group={key} key={key}>
        <div className="stack-group-head">
          <h3 className="stack-heading">{meta.label}</h3>
        </div>
        <ul className="skill-list">
          {meta.items.map(({ name, icon }) => (
            <li className="skill-icon" tabIndex={0} data-name={name} key={name}
              onMouseEnter={() => setActive({ name, group: key })} onMouseLeave={() => setActive(null)}
              onFocus={() => setActive({ name, group: key })} onBlur={() => setActive(null)}>
              <img src={icon} width="28" height="28" alt="" loading="lazy" />
              <span className="sr-only">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div className="about-skills tech-board" ref={ref}>
      <div className="tech-board-head">
        <p className="tech-board-kicker">{t.role}</p>
        <h3 className="about-block-title tech-board-title">{t.stackTitle}</h3>
      </div>
      <svg className="tech-circuit" width={circuit.w} height={circuit.h} viewBox={`0 0 ${circuit.w || 100} ${circuit.h || 100}`} aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="pcbPulse" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff6a7a" stopOpacity="0" />
            <stop offset="45%" stopColor="#ff9aa6" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#ffd7dc" stopOpacity="1" />
            <stop offset="55%" stopColor="#ff9aa6" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ff6a7a" stopOpacity="0" />
          </linearGradient>
          <filter id="pcbGlow" x="-10%" y="-20%" width="140%" height="160%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {mainPaths.map((p, i) => (
          <g key={p.key} className={`pcb-group ${active && active.group === p.group ? 'is-active' : ''}`}>
            <path className="pcb-trace pcb-trace--base" d={p.d} pathLength="100" />
            <path className="pcb-trace pcb-trace--pulse" d={p.d} pathLength="100" style={{ animationDelay: `${i * 0.35}s` }} />
          </g>
        ))}
        {itemPaths.map((p, i) => (
          <g key={p.name} className={`pcb-item ${active?.name === p.name ? 'is-active' : ''} ${active?.group === p.group ? 'is-group-active' : ''}`}>
            <path className="pcb-trace pcb-trace--item-base" d={p.d} pathLength="100" />
            <path className="pcb-trace pcb-trace--item-pulse" d={p.d} pathLength="100" style={{ animationDelay: `${0.8 + i * 0.12}s` }} />
            <circle className="pcb-via" cx={p.end.x} cy={p.end.y} r="2.4" />
            <circle className="pcb-via pcb-via--glow" cx={p.end.x} cy={p.end.y} r="2.4" />
          </g>
        ))}
        {circuit.core && (
          <g className="pcb-core pcb-monogram" transform={`translate(${circuit.core.x - 30} ${circuit.core.y - 13})`}>
            <path d={mark} />
          </g>
        )}
      </svg>

      <div className="stack-columns">
        {renderGroup('front')}
        {renderGroup('data')}
        {renderGroup('back')}
        {renderGroup('infra')}
      </div>
    </div>
  )
}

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
  const [activeProject, setActiveProject] = useState(0)
  const totalProjects = projects.length
  const wrapIndex = (i) => (i % totalProjects + totalProjects) % totalProjects
  const stepProject = (dir) => setActiveProject((i) => wrapIndex(i + dir))
  const drag = useRef(null)
  const onDragStart = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    drag.current = { x: event.clientX, id: event.pointerId, moved: false, switched: false }
    event.currentTarget.setPointerCapture(event.pointerId)
    event.currentTarget.classList.add('is-dragging')
  }
  const onDragMove = (event) => {
    const d = drag.current
    if (!d || d.id !== event.pointerId) return
    const dx = event.clientX - d.x
    if (!d.moved && Math.abs(dx) > 14) d.moved = true
    if (!d.moved) return
    event.preventDefault()
    const max = event.currentTarget.offsetWidth * 0.22
    if (d.switched) {
      if (Math.abs(dx) < max * 0.35) d.switched = false
      else return
    }
    const clamped = Math.max(-max, Math.min(max, dx))
    const p = clamped / max
    event.currentTarget.style.setProperty('--drag-x', `${clamped * 0.35}px`)
    event.currentTarget.style.setProperty('--drag-r', `${p * -8}deg`)
    event.currentTarget.style.setProperty('--drag-s', `${Math.abs(p) * 0.03}`)
    event.currentTarget.classList.add('is-dragging')
    if (Math.abs(dx) > max) {
      stepProject(dx < 0 ? 1 : -1)
      d.switched = true
      d.x = event.clientX
      event.currentTarget.style.setProperty('--drag-x', '0px')
      event.currentTarget.style.setProperty('--drag-r', '0deg')
      event.currentTarget.style.setProperty('--drag-s', '0')
      event.currentTarget.classList.remove('is-dragging')
    }
  }
  const onDragEnd = (event) => {
    const d = drag.current
    if (!d || d.id !== event.pointerId) return
    const dx = event.clientX - d.x
    const { moved, switched } = d
    drag.current = null
    const grid = event.currentTarget
    grid.style.setProperty('--drag-x', '0px')
    grid.style.setProperty('--drag-r', '0deg')
    grid.style.setProperty('--drag-s', '0')
    grid.classList.remove('is-dragging')
    const threshold = grid.offsetWidth * 0.18
    if (moved && !switched && Math.abs(dx) > threshold) stepProject(dx < 0 ? 1 : -1)
  }
  const projectStyle = (index) => {
    const raw = ((index - activeProject) % totalProjects + totalProjects) % totalProjects
    const offset = raw > totalProjects / 2 ? raw - totalProjects : raw
    const abs = Math.abs(offset)
    return {
      transform: `translateX(calc(${offset * 52}% + var(--drag-x, 0px))) rotateY(calc(${offset * -35}deg + var(--drag-r, 0deg))) scale(calc(${1 - Math.min(abs, 2) * .16} - var(--drag-s, 0)))`,
      zIndex: 10 - abs,
      opacity: abs === 0 ? 1 : abs === 1 ? .72 : .35,
      filter: abs === 0 ? 'none' : abs === 1 ? 'brightness(.72) saturate(.75)' : 'brightness(.5) saturate(.5)',
    }
  }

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
          <h2 className="projects-title">{t.work}</h2>
          <div className="project-carousel">
            <div className="project-grid" onPointerDown={onDragStart} onPointerMove={onDragMove} onPointerUp={onDragEnd} onPointerCancel={onDragEnd}>
              {projects.map((project, index) => {
                const active = index === activeProject
                return (
                  <article
                    className={`project${active ? ' is-active' : ''}`}
                    key={project.slug}
                    style={projectStyle(index)}
                    onMouseMove={active ? updateProjectGlow : undefined}
                    onClickCapture={(event) => {
                      if (drag.current?.moved) { event.preventDefault(); event.stopPropagation(); return }
                      if (active) return
                      if (event.target.closest('a')) event.preventDefault()
                      setActiveProject(index)
                    }}
                  >
                    <ProjectMedia project={project} lang={lang} />
                    <div className="project-body">
                      <h3>{project[lang].name}</h3>
                      <p>{project[lang].summary}</p>
                      <ProjectTags stack={project.stack} />
                      <Link className="case" to={projectPath(lang, project.slug)} tabIndex={active ? 0 : -1}>{t.case} {arrow}</Link>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
          <div className="project-dots" aria-label={lang === 'pt' ? 'Selecionar projeto' : 'Select project'}>
            {projects.map((project, index) => (
              <button
                type="button"
                key={project.slug}
                className={`project-dot${index === activeProject ? ' is-active' : ''}`}
                onClick={() => setActiveProject(index)}
                aria-label={project[lang].name}
                aria-pressed={index === activeProject}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="about section" id="sobre" aria-labelledby="ref-about">
        <div className="wrap">
          <div className="about-copy">
            <h2 id="ref-about">{t.about}</h2>
            <div className="location"><svg className="location-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="11" r="2.5" stroke="currentColor" strokeWidth="1.8"/></svg>{site.location}</div>
            {(Array.isArray(t.bio) ? t.bio : [t.bio]).map((paragraph) => (
              <p className="bio" key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="about-content">
            <TechStack t={t} />
            <div className="about-projects">
              <h3 className="stack-heading">{t.inPractice}</h3>
              {projects.map((project) => (
                <Link key={project.slug} to={projectPath(lang, project.slug)}>
                  <span>{project[lang].name}</span>
                  <small>{project.stack.slice(0, 2).join(' ? ')}</small>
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
