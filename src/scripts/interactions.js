import { canAnimatePointer } from './motion.js'

// Tarjetas que se inclinan en 3D siguiendo el ratón, con un reflejo de luz (.tilt-glare)
function initTilt() {
  document.querySelectorAll('[data-tilt]').forEach(el => {
    const max = Number(el.dataset.tilt) || 10
    let frame = 0

    el.addEventListener('pointerenter', () => el.classList.add('is-tilting'))

    el.addEventListener('pointermove', event => {
      const rect = el.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width
      const y = (event.clientY - rect.top) / rect.height

      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--rx', `${((0.5 - y) * max).toFixed(2)}deg`)
        el.style.setProperty('--ry', `${((x - 0.5) * max).toFixed(2)}deg`)
        el.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`)
        el.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`)
      })
    })

    el.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame)
      el.classList.remove('is-tilting')
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
    })
  })
}

// Botones que se dejan "atraer" un poco por el cursor
function initMagnetic() {
  document.querySelectorAll('[data-magnetic]').forEach(el => {
    const strength = Number(el.dataset.magnetic) || 0.3

    el.addEventListener('pointermove', event => {
      const rect = el.getBoundingClientRect()
      const x = event.clientX - (rect.left + rect.width / 2)
      const y = event.clientY - (rect.top + rect.height / 2)
      el.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`
    })

    el.addEventListener('pointerleave', () => {
      el.style.transform = ''
    })
  })
}

// Foco de luz dentro de las tarjetas [data-spotlight]: un solo listener para todas
function initSpotlight() {
  document.addEventListener(
    'pointermove',
    event => {
      const target = event.target instanceof Element ? event.target : null
      const el = target?.closest('[data-spotlight]')
      if (!(el instanceof HTMLElement)) return

      const rect = el.getBoundingClientRect()
      el.style.setProperty('--sx', `${event.clientX - rect.left}px`)
      el.style.setProperty('--sy', `${event.clientY - rect.top}px`)
    },
    { passive: true }
  )
}

// La rejilla del hero se ilumina alrededor del ratón (solo mientras el hero está a la vista)
function initHeroSpot() {
  const spot = document.getElementById('hero-spot')
  if (!spot) return

  let inView = true
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting
  }).observe(spot)

  let frame = 0
  window.addEventListener(
    'pointermove',
    event => {
      if (!inView) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = spot.getBoundingClientRect()
        spot.style.setProperty('--mx', `${event.clientX - rect.left}px`)
        spot.style.setProperty('--my', `${event.clientY - rect.top}px`)
      })
    },
    { passive: true }
  )
}

export function initInteractions() {
  if (!canAnimatePointer()) return

  initTilt()
  initMagnetic()
  initSpotlight()
  initHeroSpot()
}
