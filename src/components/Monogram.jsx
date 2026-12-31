import { useEffect, useRef } from 'react'
import { mark } from '../monogram.js'

export function Monogram() {
  const logo = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const svg = logo.current
    if (started.current && !svg.classList.contains('opening')) return

    // No StrictMode o efeito roda duas vezes; só posiciona e inicia na primeira.
    if (!started.current) {
      const rect = svg.parentElement.getBoundingClientRect()
      svg.style.setProperty('--x', `${innerWidth / 2 - rect.left - rect.width / 2}px`)
      svg.style.setProperty('--y', `${innerHeight / 2 - rect.top - rect.height / 2}px`)
      svg.classList.add('opening')
      started.current = true
    }

    const controller = new AbortController()
    const finish = () => {
      svg.classList.remove('opening')
      controller.abort()
    }
    const onAnimationFinish = (event) => {
      if (event.target === svg) finish()
    }
    svg.addEventListener('animationend', onAnimationFinish, { signal: controller.signal })
    svg.addEventListener('animationcancel', onAnimationFinish, { signal: controller.signal })
    for (const event of ['pointerdown', 'keydown', 'scroll', 'resize']) {
      window.addEventListener(event, finish, { signal: controller.signal })
    }
    return () => controller.abort()
  }, [])

  return (
    <svg ref={logo} className="monogram mark" width="52" height="26" viewBox="0 0 60 26" aria-hidden="true">
      <path d={mark} pathLength="100" fill="currentColor" />
    </svg>
  )
}
