import { clamp } from './motion.js'

// La línea de la experiencia se va dibujando con el scroll y cada punto se enciende
// cuando la línea llega a él. Si el navegador no soporta animation-timeline, también
// mueve aquí la barra de progreso de lectura.
export function initScrollEffects() {
  const timeline = document.querySelector('[data-timeline]')
  const progress = timeline?.querySelector('.timeline-progress')
  const items = timeline ? [...timeline.querySelectorAll('[data-timeline-item]')] : []

  const progressBar = document.querySelector('.scroll-progress')
  const needsBarFallback =
    progressBar instanceof HTMLElement && !CSS.supports('animation-timeline: scroll()')

  if (!(progress instanceof HTMLElement) && !needsBarFallback) return

  let ticking = false

  const update = () => {
    ticking = false

    if (timeline && progress instanceof HTMLElement) {
      const rect = timeline.getBoundingClientRect()
      const value = clamp((innerHeight * 0.6 - rect.top) / rect.height, 0, 1)
      progress.style.transform = `scaleY(${value})`

      const reached = value * rect.height
      for (const item of items) {
        item.classList.toggle('is-active', item.offsetTop + 12 <= reached)
      }
    }

    if (needsBarFallback) {
      const max = document.documentElement.scrollHeight - innerHeight
      progressBar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`
    }
  }

  const onScroll = () => {
    if (ticking) return
    ticking = true
    requestAnimationFrame(update)
  }

  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  // En el primer fotograma y no ya: medir aquí obligaba a maquetar antes de pintar (active-nav.js)
  onScroll()
}
