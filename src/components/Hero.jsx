import { useEffect, useRef } from 'react'
import { site, text } from '../content.js'
import { asset } from '../routes.js'

export function Hero({ lang }) {
  const t = text[lang]
  const portrait = width => asset(`foto/${site.portrait}-${width}.webp`)
  const portraits = [480, 800, 1200].map(width => `${portrait(width)} ${width}w`).join(', ')
  const heroRef = useRef(null)
  const portraitRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    const portraitEl = portraitRef.current
    if (!hero || !portraitEl) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0

    const update = () => {
      raf = 0
      if (reduce.matches) {
        portraitEl.style.transform = ''
        return
      }

      const rect = hero.getBoundingClientRect()
      const viewport = window.innerHeight || 1
      const progress = Math.min(Math.max((viewport - rect.top) / (viewport + rect.height), 0), 1)
      const offset = (progress - 0.5) * 36
      portraitEl.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`
    }

    const onScroll = () => {
      if (raf) return
      raf = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    reduce.addEventListener?.('change', update)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      reduce.removeEventListener?.('change', update)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <header className="hero-editorial" ref={heroRef}>
      <div className="hero-composition container">
        <h1 className="hero-title" aria-label={`${site.name} — ${site.role[lang]}`}>
          <span className="hero-first" aria-hidden="true">ANTONIO</span>
          <span className="hero-last" aria-hidden="true">CARLOS</span>
        </h1>
        {site.hasPhoto && <div className="hero-portrait">
          <img ref={portraitRef} src={portrait(800)} srcSet={portraits} sizes="(max-width: 760px) 80vw, 28vw" width="800" height="1000" alt={`${t.photoAlt} ${site.name}`} fetchPriority="high" />
        </div>}
        <span className="hero-star" aria-hidden="true">✳</span>
        <div className="hero-signature">
          <p>{site.role[lang]}</p>
          <span>{t.tagline}</span>
        </div>
      </div>
    </header>
  )
}
