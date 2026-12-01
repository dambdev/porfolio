import { prefersReducedMotion } from './motion.js'

// Pequeña explosión de confeti desde un elemento (se usa al enviar el formulario)
export function burst(origin, count = 42) {
  if (!(origin instanceof Element) || prefersReducedMotion()) return

  const rect = origin.getBoundingClientRect()
  const x = rect.left + rect.width / 2
  const y = rect.top + rect.height / 2

  const styles = getComputedStyle(document.documentElement)
  const colors = ['--accent', '--accent-2', '--accent-3'].map(name =>
    styles.getPropertyValue(name).trim()
  )

  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span')
    piece.className = 'confetti'
    piece.style.left = `${x}px`
    piece.style.top = `${y}px`
    piece.style.background = colors[i % colors.length] || '#fff'
    document.body.append(piece)

    const angle = Math.random() * Math.PI * 2
    const distance = 70 + Math.random() * 150
    const dx = Math.cos(angle) * distance
    const dy = Math.sin(angle) * distance - 90
    const spin = (Math.random() - 0.5) * 900

    piece
      .animate(
        [
          { transform: 'translate(-50%, -50%) rotate(0deg) scale(1)', opacity: 1 },
          {
            transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy + 160}px)) rotate(${spin}deg) scale(0.5)`,
            opacity: 0
          }
        ],
        { duration: 1000 + Math.random() * 700, easing: 'cubic-bezier(.15,.75,.3,1)' }
      )
      .finished.then(() => piece.remove())
  }
}
