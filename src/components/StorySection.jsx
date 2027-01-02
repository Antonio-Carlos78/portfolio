import { useEffect, useRef } from 'react'
import { isProgrammaticScrolling } from '../scroll.js'

function StoryDemo({ item }) {
  const { visual } = item

  return (
    <div className={`story-demo story-demo--${item.kind}`} aria-hidden="true">
      <div className="story-demo-bar">
        <span className="story-demo-dots"><i /><i /><i /></span>
        <span className="story-demo-label">{visual.label}</span>
      </div>
      {item.kind === 'flow' && (
        <div className="story-demo-content">
          <div className="story-flow">
            <span className="story-flow-node">{visual.nodes[0]}</span>
            <span className="story-flow-link" />
            <span className="story-flow-node">{visual.nodes[1]}</span>
            <span className="story-flow-link is-broken" />
            <span className="story-flow-node">{visual.nodes[2]}</span>
          </div>
          <span className="story-demo-note">{visual.note}</span>
        </div>
      )}
      {item.kind === 'feedback' && (
        <div className="story-demo-content">
          <span className="story-form-label">{visual.field}</span>
          <div className="story-form-field"><span>{visual.value}</span><span>!</span></div>
          <div className="story-form-error"><span>{visual.error}</span><span>422</span></div>
          <span className="story-demo-note">{visual.note}</span>
        </div>
      )}
      {item.kind === 'sync' && (
        <div className="story-demo-content">
          <div className="story-sync-row"><span>{visual.source}</span><span className="story-sync-status">{visual.sourceStatus}</span></div>
          <div className="story-sync-row"><span>{visual.client}</span><span className="story-sync-status is-lagging">{visual.clientStatus}</span></div>
          <span className="story-demo-note">{visual.note}</span>
        </div>
      )}
      {item.kind === 'confirm' && (
        <div className="story-demo-content">
          <div className="story-confirm-box">
            <div className="story-confirm-head">
              <span className="story-confirm-action">{visual.action}</span>
              <span className="story-confirm-state">{visual.state}</span>
            </div>
            <p className="story-confirm-message">{visual.message}</p>
          </div>
          <span className="story-demo-note">{visual.note}</span>
        </div>
      )}
    </div>
  )
}

export function StorySection({ copy }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const listEl = section.querySelector('.story-list')
    const items = [...section.querySelectorAll('.story-item')]
    const stops = [...section.querySelectorAll('.story-rail-stop')]
    const visuals = [...section.querySelectorAll('.story-visual')]
    const desktopQuery = window.matchMedia('(min-width: 901px) and (min-height: 701px)')
    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let listening = false
    let step = 0
    let currentStopIndex = 0
    let lockUntil = 0
    let lockDir = 0
    let lastTouchY = null
    let stepAnchorScroll = 0
    let wheelGestureTimer = 0
    let wheelConsumed = false

    const maxStep = () => Math.max(items.length - 1, 0)

    const positionTrack = () => {
      if (!listEl || !stops.length) return
      const listTop = listEl.getBoundingClientRect().top
      const centers = stops.map((stopEl) => {
        const r = stopEl.getBoundingClientRect()
        return r.top + r.height / 2 - listTop
      })
      const first = centers[0]
      const last = centers[centers.length - 1]
      const active = centers[Math.min(Math.max(currentStopIndex, 0), centers.length - 1)] ?? first
      listEl.style.setProperty('--track-start', `${first.toFixed(2)}px`)
      listEl.style.setProperty('--track-end', `${(listEl.offsetHeight - last).toFixed(2)}px`)
      listEl.style.setProperty('--track-fill', `${Math.max(0, active - first).toFixed(2)}px`)
    }

    const clearProgress = () => {
      visuals.forEach((visual) => visual.style.removeProperty('--story-presence'))
    }

    const applyStates = (revealedCount, activeVisual) => {
      currentStopIndex = Math.max(0, revealedCount - 1)
      items.forEach((item, itemIndex) => {
        item.dataset.state = itemIndex < revealedCount - 1 ? 'past' : itemIndex === revealedCount - 1 ? 'current' : 'upcoming'
      })
      visuals.forEach((visual, visualIndex) => {
        visual.style.setProperty('--story-presence', visualIndex === activeVisual ? '1' : '0')
      })
      positionTrack()
    }

    const render = () => {
      applyStates(step + 1, step)
    }

    const isInteractive = () => desktopQuery.matches && !reduceQuery.matches

    const metrics = () => {
      const rect = section.getBoundingClientRect()
      const total = Math.max(section.offsetHeight - window.innerHeight, 0)
      // Extra scroll distance after the last point before leaving the section.
      const gate = Math.min(window.innerHeight * 0.45, Math.max(0, total * 0.22))
      const travel = Math.max(total - gate, 1)
      const scrolled = Math.min(total, Math.max(0, -rect.top))
      return { rect, total, gate, travel, scrolled }
    }

    const inPinnedZone = () => {
      const { rect, total } = metrics()
      return total > 2 && rect.top <= 2 && rect.bottom >= window.innerHeight - 2
    }

    const canStepForward = () => step < maxStep()
    const canStepBack = () => step > 0
    // "instant" ignora o scroll-behavior:smooth global para travar na etapa sem disputar animações.
    const jumpTo = (top) => window.scrollTo({ top, behavior: 'instant' })

    const syncFromScroll = () => {
      frame = 0
      if (isProgrammaticScrolling()) return
      if (!isInteractive()) {
        clearProgress()
        if (reduceQuery.matches) {
          // Sem coreografia de scroll: tudo visível e estático.
          items.forEach((item) => { item.dataset.state = 'past' })
          visuals.forEach((visual) => visual.style.removeProperty('--story-presence'))
          currentStopIndex = items.length - 1
          positionTrack()
          return
        }
        // Layout fluido (mobile/telas baixas): cada título é revelado quando sua
        // bolinha cruza a linha de leitura e permanece visível daí em diante.
        const anchor = window.innerHeight * 0.86
        let revealedCount = 0
        items.forEach((item) => {
          const rect = item.getBoundingClientRect()
          if (rect.top + rect.height / 2 < anchor) revealedCount += 1
        })
        step = Math.max(0, revealedCount - 1)
        applyStates(revealedCount, step)
        return
      }

      const { rect, total, travel, scrolled } = metrics()
      if (total <= 2) {
        const anchor = window.innerHeight * 0.6
        let revealedCount = 0
        items.forEach((item) => {
          const itemRect = item.getBoundingClientRect()
          if (itemRect.top + itemRect.height / 2 < anchor) revealedCount += 1
        })
        step = Math.max(0, Math.min(maxStep(), revealedCount - 1))
        applyStates(Math.max(revealedCount, 1), step)
        return
      }

      // If we are outside the pinned zone, infer state from position.
      if (rect.top > 2) {
        step = 0
        stepAnchorScroll = 0
        lockUntil = 0
        lockDir = 0
        gestureConsumed = false
        render()
        return
      }
      if (rect.bottom < window.innerHeight - 2) {
        step = maxStep()
        stepAnchorScroll = total
        lockUntil = 0
        lockDir = 0
        gestureConsumed = false
        render()
        return
      }

      // Inside pinned zone: advance/recede steps based on natural scroll position.
      // No scroll snapping (snapping made 2->1 feel stuck / ate wheel gestures).
      const count = maxStep()
      const threshold = Math.max(28, window.innerHeight * 0.06)
      // Trigger a step when the user scrolls a bit past the point where the
      // current step was entered. This is responsive and symmetric in both directions.
      const forwardAt = stepAnchorScroll + threshold
      const backAt = stepAnchorScroll - threshold

      // Cooldown after a step change: allow immediate reversal.
      if (Date.now() < lockUntil) {
        const reversing = (lockDir > 0 && canStepBack() && scrolled < backAt) || (lockDir < 0 && canStepForward() && scrolled > forwardAt)
        if (reversing) {
          lockUntil = 0
          lockDir = 0
          // Fall through so the reversal can be handled below.
        } else {
          render()
          return
        }
      } else if (lockDir !== 0) {
        lockDir = 0
      }

      if (!wheelConsumed && canStepForward() && scrolled > forwardAt) {
        step += 1
        stepAnchorScroll = scrolled
        lockUntil = Date.now() + 180
        lockDir = 1
        wheelConsumed = true
        render()
        return
      }
      if (!wheelConsumed && canStepBack() && scrolled < backAt) {
        step -= 1
        stepAnchorScroll = scrolled
        lockUntil = Date.now() + 180
        lockDir = -1
        wheelConsumed = true
        render()
        return
      }

      // Allow leaving at edges naturally.
      if (step >= count && scrolled > travel) {
        render()
        return
      }
      if (step <= 0 && scrolled < 2) {
        render()
        return
      }

      render()
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(syncFromScroll)
    }

    const markWheelGesture = () => {
      clearTimeout(wheelGestureTimer)
      wheelGestureTimer = window.setTimeout(() => {
        // Gesture ended: rebase so leftover natural scroll doesn't chain-step.
        wheelConsumed = false
        const { scrolled } = metrics()
        stepAnchorScroll = scrolled
      }, 140)
    }

    const onWheel = (event) => {
      if (isProgrammaticScrolling() || !isInteractive() || !inPinnedZone()) return
      markWheelGesture()
      // While a wheel gesture is in progress, consume extra delta to enforce 1 step/gesture.
      if (wheelConsumed) event.preventDefault()
    }

    const nudge = (direction) => {
      if (!isInteractive() || !inPinnedZone()) return
      // Keyboard/touch: explicit single-step action.
      if (direction > 0 && canStepForward()) {
        step += 1
        stepAnchorScroll = metrics().scrolled
        lockDir = 1
        lockUntil = Date.now() + 180
      } else if (direction < 0 && canStepBack()) {
        step -= 1
        stepAnchorScroll = metrics().scrolled
        lockDir = -1
        lockUntil = Date.now() + 180
      } else {
        return
      }
      render()
      schedule()
    }

    const onKeyDown = (event) => {
      if (isProgrammaticScrolling() || !isInteractive() || !inPinnedZone()) return
      const down = ['ArrowDown', 'PageDown', ' '].includes(event.key)
      const up = ['ArrowUp', 'PageUp'].includes(event.key)
      if (down) {
        if (!canStepForward()) return
        event.preventDefault()
        nudge(1)
      } else if (up) {
        if (!canStepBack()) return
        event.preventDefault()
        nudge(-1)
      }
    }

    const onTouchStart = (event) => {
      lastTouchY = event.touches[0]?.clientY ?? null
    }

    const onTouchEnd = (event) => {
      if (lastTouchY == null || isProgrammaticScrolling() || !isInteractive() || !inPinnedZone()) {
        lastTouchY = null
        return
      }
      const endY = event.changedTouches[0]?.clientY ?? lastTouchY
      const dy = lastTouchY - endY
      lastTouchY = null
      if (Math.abs(dy) < 36) return
      if (dy > 0 && !canStepForward()) return
      if (dy < 0 && !canStepBack()) return
      nudge(dy > 0 ? 1 : -1)
    }

    const start = () => {
      if (listening) return
      window.addEventListener('scroll', schedule, { passive: true })
      window.addEventListener('scrollend', schedule, { passive: true })
      window.addEventListener('resize', schedule)
      window.addEventListener('keydown', onKeyDown)
      window.addEventListener('wheel', onWheel, { passive: false })
      window.addEventListener('touchstart', onTouchStart, { passive: true })
      window.addEventListener('touchend', onTouchEnd, { passive: true })
      listening = true
      schedule()
    }

    const stop = () => {
      if (listening) {
        window.removeEventListener('scroll', schedule)
        window.removeEventListener('scrollend', schedule)
        window.removeEventListener('resize', schedule)
        window.removeEventListener('keydown', onKeyDown)
        window.removeEventListener('wheel', onWheel)
        window.removeEventListener('touchstart', onTouchStart)
        window.removeEventListener('touchend', onTouchEnd)
        listening = false
      }
      if (frame) {
        window.cancelAnimationFrame(frame)
        frame = 0
      }
      clearTimeout(wheelGestureTimer)
      wheelGestureTimer = 0
      wheelConsumed = false
      lastTouchY = null
    }

    const onChange = () => {
      stop()
      start()
    }

    const resizeObserver = 'ResizeObserver' in window && listEl ? new ResizeObserver(() => positionTrack()) : null
    resizeObserver?.observe(listEl)

    desktopQuery.addEventListener('change', onChange)
    reduceQuery.addEventListener('change', onChange)
    onChange()
    positionTrack()

    return () => {
      resizeObserver?.disconnect()
      desktopQuery.removeEventListener('change', onChange)
      reduceQuery.removeEventListener('change', onChange)
      stop()
      clearProgress()
    }
  }, [copy])

  return (
    <section className="story section" aria-labelledby="story-title" ref={sectionRef} style={{ '--story-count': copy.items.length }}>
      <div className="story-sticky">
        <div className="wrap story-layout">
          <div className="story-stage">
            <p className="story-kicker">{copy.kicker}</p>
            <h2 className="story-title" id="story-title">{copy.title}</h2>
            <p className="story-intro">{copy.intro}</p>
            <div className="story-visuals" aria-hidden="true">
              {copy.items.map((item, index) => (
                <div className="story-visual" key={item.kind} style={{ '--story-presence': index === 0 ? 1 : 0 }}>
                  <StoryDemo item={item} />
                </div>
              ))}
            </div>
          </div>

          <ol className="story-list">
            {copy.items.map((item, index) => (
              <li className="story-item" data-state={index === 0 ? 'current' : 'upcoming'} key={item.kind}>
                <span className="story-rail-stop" aria-hidden="true">
                  <span className="story-rail-node">
                    <span className="story-rail-number">{String(index + 1).padStart(2, '0')}</span>
                  </span>
                </span>
                <span className="story-item-link" aria-hidden="true" />
                <div className="story-item-inner">
                  <h3 className="story-item-title">{item.title}</h3>
                  <p className="story-item-copy">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
