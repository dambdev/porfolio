import { clamp, prefersReducedMotion } from './motion.js'

// Lo que se mueve al bajar (David, 08/12/2026), con un solo listener de scroll y solo para lo
// que está cerca de la pantalla:
// - [data-parallax]: la captura de cada proyecto se mueve un poco dentro de su marco (la capa
//   mide un 12 % más: hasta un 5 % arriba o abajo).
// - [data-number]: el número de contorno de cada proyecto va más despacio que la página y se
//   enciende (.is-lit) cuando el proyecto pasa por el centro de la pantalla.
// - [data-footer]: lo de dentro del pie va más despacio que la página y su borde de arriba lo
//   va descubriendo (telón); al asomar, las letras del «dambdev» suben (.is-visible).
// Se mide siempre la caja que no se mueve (el marco, el proyecto, el pie), no la que se
// desplaza. Con «reducir movimiento», nada.

const SHOT_SHIFT = 5 // % de la capa
const NUMBER_LAG = 0.22 // de cada px que sube el proyecto, el número se queda atrás esto
const FOOTER_LAG = 0.6 // al empezar a asomar, lo de dentro va desplazado esta parte de su alto

export function initParallax() {
  const footer = document.querySelector('[data-footer]')
  const footerInner = footer?.querySelector('[data-footer-inner]')

  if (prefersReducedMotion()) {
    footer?.classList.add('is-visible')
    return
  }

  const targets = new Map()
  document.querySelectorAll('[data-parallax]').forEach(layer => {
    const frame = layer.parentElement
    if (frame) targets.set(frame, { type: 'shot', layer })
  })
  document.querySelectorAll('[data-number]').forEach(number => {
    const project = number.closest('article')
    if (project) targets.set(project, { type: 'number', layer: number })
  })
  if (footer && footerInner) targets.set(footer, { type: 'footer', layer: footerInner })

  const near = new Set()
  let pending = false

  const update = () => {
    pending = false
    const height = window.innerHeight

    for (const box of near) {
      const target = targets.get(box)
      if (!target) continue
      const rect = box.getBoundingClientRect()

      if (target.type === 'shot') {
        const progress = clamp((rect.top + rect.height / 2 - height / 2) / (height / 2 + rect.height / 2), -1, 1)
        target.layer.style.translate = `0 ${(-progress * SHOT_SHIFT).toFixed(2)}%`
      } else if (target.type === 'number') {
        const fromCenter = rect.top + rect.height / 2 - height / 2
        // Solo hacia arriba: mientras el proyecto entra por abajo el número va algo más alto y
        // se asienta en su sitio al llegar al centro; de ahí no baja (se montaba sobre el título:
        // David, 08/12/2026). Con tope de 60 px; en el móvil, quieto (la captura va justo encima)
        const max = window.innerWidth >= 1024 ? 60 : 0
        target.layer.style.translate = `0 ${clamp(-fromCenter * NUMBER_LAG, -max, 0).toFixed(1)}px`
        target.layer.classList.toggle('is-lit', Math.abs(fromCenter) < height * 0.3)
      } else {
        const shown = clamp((height - rect.top) / rect.height, 0, 1)
        target.layer.style.translate = `0 ${(-(1 - shown) * FOOTER_LAG * 100).toFixed(2)}%`
        if (shown > 0.25) box.classList.add('is-visible')
      }
    }
  }

  const request = () => {
    if (pending) return
    pending = true
    requestAnimationFrame(update)
  }

  const observer = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) near.add(entry.target)
        else near.delete(entry.target)
      }
      request()
    },
    { rootMargin: '15% 0px' }
  )
  targets.forEach((_, box) => observer.observe(box))

  window.addEventListener('scroll', request, { passive: true })
  window.addEventListener('resize', request)
}
