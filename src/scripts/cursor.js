import { canAnimatePointer } from './motion.js'

const INTERACTIVE = 'a, button, label, [data-cursor="hover"]'
const TEXT_FIELDS = 'input, textarea'
// Con etiqueta: el anillo se hace un círculo de color con el texto (las capturas de los
// proyectos, «Ver»; David, 08/12/2026)
const LABELLED = '[data-cursor-label]'

// Punto que va pegado al ratón, anillo y halo del fondo que lo siguen con inercia.
// Todo se mueve con transform dentro de un único requestAnimationFrame.
export function initCursor() {
  if (!canAnimatePointer()) return

  const dot = document.getElementById('cursor-dot')
  const ring = document.getElementById('cursor-ring')
  const label = document.getElementById('cursor-label')
  const glow = document.getElementById('cursor-glow')
  if (!dot || !ring) return

  document.documentElement.classList.add('has-cursor')

  // Dónde está el ratón: lo lee lang-switch.js al cambiar de idioma para que en la otra
  // versión el cursor siga ahí (window.__cursorStart, del script del <head>). Sin eso, el
  // anillo y el halo salían del centro de la pantalla y viajaban hasta el ratón (David,
  // 08/12/2026: «da un salto al centro y vuelve»)
  const start = window.__cursorStart
  delete window.__cursorStart
  const mouse = start ? { x: start.x, y: start.y } : { x: innerWidth / 2, y: innerHeight / 2 }
  const ringPos = { ...mouse }
  const glowPos = { ...mouse }
  window.__cursor = mouse
  let visible = false
  // Hasta el primer movimiento no se sabe dónde está el ratón: entonces el anillo y el halo
  // aparecen ya en él, sin venir desde el centro
  let placed = Boolean(start)
  let frame = 0

  const setVisible = value => {
    visible = value
    for (const el of [dot, ring, glow]) el?.classList.toggle('is-visible', value)
  }

  const render = () => {
    ringPos.x += (mouse.x - ringPos.x) * 0.2
    ringPos.y += (mouse.y - ringPos.y) * 0.2
    glowPos.x += (mouse.x - glowPos.x) * 0.08
    glowPos.y += (mouse.y - glowPos.y) * 0.08

    dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`
    ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`
    if (glow) glow.style.transform = `translate3d(${glowPos.x}px, ${glowPos.y}px, 0)`

    const settled =
      Math.abs(mouse.x - glowPos.x) < 0.5 && Math.abs(mouse.y - glowPos.y) < 0.5
    frame = settled ? 0 : requestAnimationFrame(render)
  }

  const wake = () => {
    if (!frame) frame = requestAnimationFrame(render)
  }

  window.addEventListener(
    'pointermove',
    event => {
      if (event.pointerType !== 'mouse') return
      mouse.x = event.clientX
      mouse.y = event.clientY
      if (!placed) {
        placed = true
        Object.assign(ringPos, mouse)
        Object.assign(glowPos, mouse)
      }
      if (!visible) setVisible(true)

      const target = event.target instanceof Element ? event.target : null
      const overText = Boolean(target?.closest(TEXT_FIELDS))
      const labelled = overText ? null : target?.closest(LABELLED)
      const hovering = !overText && !labelled && Boolean(target?.closest(INTERACTIVE))
      dot.classList.toggle('is-hovering', hovering)
      ring.classList.toggle('is-hovering', hovering)
      ring.classList.toggle('is-labelled', Boolean(labelled))
      if (labelled instanceof HTMLElement && label) label.textContent = labelled.dataset.cursorLabel ?? ''
      dot.style.opacity = overText || labelled ? '0' : ''
      ring.style.opacity = overText ? '0' : ''

      wake()
    },
    { passive: true }
  )

  // Vienes del otro idioma: el cursor, ya visible donde estaba (sin fundido: en la página
  // de antes se veía)
  if (start) {
    const pieces = [dot, ring, glow].filter(Boolean)
    pieces.forEach(el => {
      el.style.transition = 'none'
      el.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`
    })
    setVisible(true)
    wake()
    requestAnimationFrame(() => requestAnimationFrame(() => pieces.forEach(el => (el.style.transition = ''))))
  }

  document.documentElement.addEventListener('pointerleave', () => setVisible(false))
  window.addEventListener('pointerdown', () => ring.classList.add('is-pressed'))
  window.addEventListener('pointerup', () => ring.classList.remove('is-pressed'))
}
