import { useEffect, useRef, useState } from 'react'
import { asset } from '../routes.js'

const name = 'TONY DEV'
const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

function HeroName({ active }) {
  const [label, setLabel] = useState(name)

  useEffect(() => {
    if (!active) {
      setLabel(name)
      return
    }
    let frame
    const cycle = window.setInterval(() => {
      let step = 0
      frame = window.setInterval(() => {
        step += 1
        const revealed = Math.floor(step / 2)
        setLabel([...name].map((character, index) => (
          character === ' ' || index < revealed
            ? character
            : glyphs[Math.floor(Math.random() * glyphs.length)]
        )).join(''))
        if (revealed >= name.length) window.clearInterval(frame)
      }, 45)
    }, 5000)
    return () => {
      window.clearInterval(cycle)
      window.clearInterval(frame)
    }
  }, [active])

  return (
    <span className={`hero-scene-label${label !== name ? ' is-scrambling' : ''}`}>
      <span>{label.slice(0, 4)}</span> <small>{label.slice(5)}</small>
    </span>
  )
}

function useSceneActive(sceneRef) {
  const [active, setActive] = useState(false)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let inView = !window.IntersectionObserver
    const update = () => setActive(inView && !motion.matches && !document.hidden)
    const observer = window.IntersectionObserver && new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      update()
    })
    observer?.observe(sceneRef.current)
    motion.addEventListener('change', update)
    document.addEventListener('visibilitychange', update)
    update()
    return () => {
      observer?.disconnect()
      motion.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [sceneRef])
  return active
}

function usePointerMotion(sceneRef, active) {
  useEffect(() => {
    if (!active) return
    const hero = sceneRef.current.parentElement
    const sceneFrame = sceneRef.current.querySelector('.hero-scene-frame')
    const layers = Array.from(sceneFrame.querySelectorAll('[data-depth], [data-repel]'))
    let pointer = null
    let frame = 0
    const paint = () => {
      frame = 0
      const bounds = hero.getBoundingClientRect()
      const origin = sceneFrame.getBoundingClientRect()
      // Leia todas as posições antes de atualizar os estilos das camadas.
      const offsets = layers.map((layer) => {
        let x = 0
        let y = 0
        if (pointer && layer.dataset.repel) {
          // O centro em repouso evita que o movimento altere a própria força.
          const dx = origin.left + layer.offsetLeft + layer.offsetWidth / 2 - pointer.x
          const dy = origin.top + layer.offsetTop + layer.offsetHeight / 2 - pointer.y
          const distance = Math.hypot(dx, dy)
          const radius = layer.offsetWidth * .65 + 80
          const proximity = Math.max(0, 1 - (distance / radius) ** 2)
          const force = Number(layer.dataset.repel) * proximity ** 2 / Math.hypot(distance, 32)
          x = dx * force
          y = dy * force
        } else if (pointer) {
          const depth = Number(layer.dataset.depth)
          x = ((pointer.x - bounds.left) / bounds.width * 2 - 1) * depth
          y = ((pointer.y - bounds.top) / bounds.height * 2 - 1) * depth
        }
        return `translate(${x.toFixed(2)}px,${y.toFixed(2)}px)`
      })
      layers.forEach((layer, index) => {
        layer.style.transform = offsets[index]
      })
    }
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(paint)
    }
    const reset = () => {
      pointer = null
      schedule()
    }
    const move = (event) => {
      if (event.pointerType !== 'mouse') return
      pointer = { x: event.clientX, y: event.clientY }
      schedule()
    }
    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', reset)
    return () => {
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', reset)
      window.cancelAnimationFrame(frame)
      layers.forEach((layer) => layer.style.removeProperty('transform'))
    }
  }, [sceneRef, active])
}

export function HeroScene() {
  const sceneRef = useRef(null)
  const videoRef = useRef(null)
  const active = useSceneActive(sceneRef)
  usePointerMotion(sceneRef, active)

  useEffect(() => {
    if (!active) return
    const video = videoRef.current
    void video.play().catch(() => {})
    return () => video.pause()
  }, [active])

  return (
    <div className="hero-scene" aria-hidden="true" ref={sceneRef}>
      <svg className="hero-black-key" width="0" height="0" focusable="false">
        <filter id="hero-black-key" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  .2126 .7152 .0722 0 0" />
        </filter>
      </svg>
      <div className="hero-scene-frame">
        <img className="hero-layer hero-layer--back" data-repel="10" src={asset('media/Back.webp')} width="1570" height="919" alt="" decoding="async" />
        <video className="hero-layer hero-layer--coding" data-repel="13" ref={videoRef} muted loop playsInline preload="none">
          <source src={asset('media/Codding.mp4')} type="video/mp4" />
        </video>
        <HeroName active={active} />
        <img className="hero-layer hero-layer--tony" data-depth="2" src={asset('media/Tony.webp')} width="1100" height="1335" alt="" decoding="async" fetchPriority="high" />
        <img className="hero-layer hero-layer--front" data-repel="16" src={asset('media/Front.webp')} width="1751" height="898" alt="" decoding="async" />
      </div>
    </div>
  )
}
