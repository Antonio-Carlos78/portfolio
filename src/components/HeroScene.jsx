import { useEffect, useRef, useState } from 'react'
import { asset } from '../routes.js'

const name = 'TONY DEV'
const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

function HeroName() {
  const [label, setLabel] = useState(name)
  const [scrambling, setScrambling] = useState(false)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let cycle
    let frame
    const scramble = () => {
      let step = 0
      setScrambling(true)
      frame = window.setInterval(() => {
        step += 1
        const revealed = Math.floor(step / 2)
        setLabel([...name].map((character, index) => (
          character === ' ' || index < revealed
            ? character
            : glyphs[Math.floor(Math.random() * glyphs.length)]
        )).join(''))
        if (revealed >= name.length) {
          window.clearInterval(frame)
          frame = undefined
          setScrambling(false)
        }
      }, 45)
    }
    const updateMotion = () => {
      window.clearInterval(cycle)
      window.clearInterval(frame)
      setLabel(name)
      setScrambling(false)
      if (!motion.matches) cycle = window.setInterval(scramble, 5000)
    }
    updateMotion()
    motion.addEventListener('change', updateMotion)
    return () => {
      motion.removeEventListener('change', updateMotion)
      window.clearInterval(cycle)
      window.clearInterval(frame)
    }
  }, [])

  return (
    <span className={`hero-scene-label${scrambling ? ' is-scrambling' : ''}`}>
      <span>{label.slice(0, 4)}</span> <small>{label.slice(5)}</small>
    </span>
  )
}

export function HeroScene() {
  const sceneRef = useRef(null)
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let inView = false
    const updatePlayback = () => {
      if (motion.matches || !inView) video.pause()
      else void video.play().catch(() => {})
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      updatePlayback()
    })
    observer.observe(sceneRef.current)
    motion.addEventListener('change', updatePlayback)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', updatePlayback)
      video.pause()
    }
  }, [])

  useEffect(() => {
    const hero = sceneRef.current.parentElement
    const layers = sceneRef.current.querySelectorAll('[data-depth]')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let pointerX = 0
    let pointerY = 0
    let frame = 0
    const paint = () => {
      frame = 0
      layers.forEach((layer) => {
        const depth = Number(layer.dataset.depth)
        layer.style.setProperty('--pointer-x', `${Math.round(pointerX * depth)}px`)
        layer.style.setProperty('--pointer-y', `${Math.round(pointerY * depth)}px`)
      })
    }
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(paint)
    }
    const reset = () => {
      pointerX = 0
      pointerY = 0
      schedule()
    }
    const move = (event) => {
      if (event.pointerType !== 'mouse' || motion.matches) return
      const bounds = hero.getBoundingClientRect()
      pointerX = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
      pointerY = ((event.clientY - bounds.top) / bounds.height) * 2 - 1
      schedule()
    }
    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', reset)
    motion.addEventListener('change', reset)
    return () => {
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', reset)
      motion.removeEventListener('change', reset)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="hero-scene" aria-hidden="true" ref={sceneRef}>
      <svg className="hero-black-key" width="0" height="0" focusable="false">
        <filter id="hero-black-key" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  .2126 .7152 .0722 0 0" />
        </filter>
      </svg>
      <div className="hero-scene-frame">
        <img className="hero-layer hero-layer--back" data-depth="-3" src={asset('media/Back.png')} width="819" height="440" alt="" decoding="async" />
        <video className="hero-layer hero-layer--coding" data-depth="4" ref={videoRef} muted loop playsInline preload="none">
          <source src={asset('media/Codding.mp4')} type="video/mp4" />
        </video>
        <HeroName />
        <img className="hero-layer hero-layer--tony" data-depth="2" src={asset('media/Tony.png')} width="1100" height="1335" alt="" decoding="async" fetchPriority="high" />
        <img className="hero-layer hero-layer--front" data-depth="5" src={asset('media/Front.png')} width="598" height="307" alt="" decoding="async" />
      </div>
    </div>
  )
}
