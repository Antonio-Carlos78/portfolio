import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { mark } from '../monogram.js'

export function Monogram({ intro = true }) {
  const logo = useRef(null)
  const { hash } = useLocation()

  useEffect(() => {
    if (!intro || hash || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return
    const svg = logo.current
    try {
      if (sessionStorage.getItem('ac-intro') && !svg.classList.contains('opening')) return
      sessionStorage.setItem('ac-intro', '1')
    } catch { return }
    const rect = svg.parentElement.getBoundingClientRect()
    svg.style.setProperty('--x', `${innerWidth / 2 - rect.left - rect.width / 2}px`)
    svg.style.setProperty('--y', `${innerHeight / 2 - rect.top - rect.height / 2}px`)
    svg.classList.add('opening')
    const controller = new AbortController()
    const finish = () => {
      svg.classList.remove('opening')
      controller.abort()
    }
    const onAnimationFinish = event => {
      if (event.target === svg) finish()
    }
    svg.addEventListener('animationend', onAnimationFinish, { signal: controller.signal })
    svg.addEventListener('animationcancel', onAnimationFinish, { signal: controller.signal })
    for (const event of ['pointerdown', 'keydown', 'scroll', 'resize']) {
      window.addEventListener(event, finish, { signal: controller.signal })
    }
    return () => controller.abort()
  }, [intro, hash])

  return (
    <svg ref={logo} className="monogram" width="52" height="26" viewBox="0 0 60 26" aria-hidden="true">
      <path d={mark} pathLength="100" fill="currentColor" />
    </svg>
  )
}
