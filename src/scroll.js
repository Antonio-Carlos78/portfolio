// Permite que âncoras (#contato, #sobre, #inicio) atravessem seções com scroll lock.
const ATTR = 'data-anchor-scrolling'
const MANUAL_KEYS = new Set(['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '])
let timer = 0
let cleanupListeners = null

export function isProgrammaticScrolling() {
  return document.documentElement.hasAttribute(ATTR)
}

export function stopProgrammaticScroll() {
  clearTimeout(timer)
  timer = 0
  document.documentElement.removeAttribute(ATTR)
  if (cleanupListeners) {
    cleanupListeners()
    cleanupListeners = null
  }
}

export function scrollToSection(target, { block = 'start' } = {}) {
  if (!target) return
  stopProgrammaticScroll()
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduceMotion) {
    target.scrollIntoView({ behavior: 'auto', block })
    return
  }

  document.documentElement.setAttribute(ATTR, '')
  const onKeyDown = (event) => { if (MANUAL_KEYS.has(event.key)) stopProgrammaticScroll() }
  window.addEventListener('wheel', stopProgrammaticScroll, { passive: true })
  window.addEventListener('touchstart', stopProgrammaticScroll, { passive: true })
  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('scrollend', stopProgrammaticScroll)
  cleanupListeners = () => {
    window.removeEventListener('wheel', stopProgrammaticScroll)
    window.removeEventListener('touchstart', stopProgrammaticScroll)
    window.removeEventListener('keydown', onKeyDown)
    window.removeEventListener('scrollend', stopProgrammaticScroll)
  }
  timer = window.setTimeout(stopProgrammaticScroll, 2400)
  target.scrollIntoView({ behavior: 'smooth', block })
}
