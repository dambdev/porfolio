import { burst } from './confetti.js'
import { prefersReducedMotion } from './motion.js'

// Botón «Ejecutar» de la tarjeta de código del hero (David, 08/12/2026): una consola sube por
// encima del código (sin cambiar el alto de la tarjeta: el hero no se mueve) y escribe la
// respuesta línea a línea, con confeti al llegar a la línea que lo pide. Las líneas, en
// data-lines (Hero.astro, en el idioma de la página). Con «reducir movimiento», todo de golpe
// y sin confeti. El botón sale cuando la tarjeta acaba de escribirse (.is-typed).

export function initHeroRun() {
  const button = document.getElementById('hero-run')
  const panel = document.getElementById('hero-console')
  const out = panel?.querySelector('[data-console-out]')
  if (!(button instanceof HTMLButtonElement) || !panel || !out) return

  let lines = []
  try {
    lines = JSON.parse(panel.dataset.lines ?? '[]')
  } catch {
    return
  }

  button.hidden = false
  const label = button.querySelector('.code-run-text')
  let running = false

  const wait = ms => new Promise(resolve => setTimeout(resolve, ms))

  async function type(element, text, quick) {
    if (quick) {
      element.textContent += text
      return
    }
    for (const char of text) {
      element.textContent += char
      await wait(char === ' ' ? 8 : 14 + Math.random() * 18)
    }
  }

  async function run() {
    if (running) return
    running = true
    const quick = prefersReducedMotion()
    button.classList.add('is-running')
    button.setAttribute('aria-disabled', 'true')
    out.replaceChildren()
    panel.classList.add('is-open')
    if (!quick) await wait(350)

    for (const line of lines) {
      const element = document.createElement(line.href ? 'a' : 'div')
      element.className = `console-line console-${line.kind}`
      if (line.href) element.setAttribute('href', line.href)
      out.append(element)
      await type(element, line.text, quick)
      if (line.then) {
        if (!quick) await wait(480)
        await type(element, line.then, true)
      }
      if (line.confetti) burst(button, 40)
      if (!quick) await wait(line.kind === 'cmd' ? 260 : 180)
    }

    if (label) label.textContent = button.dataset.again ?? ''
    if (button.dataset.againLabel) button.setAttribute('aria-label', button.dataset.againLabel)
    button.classList.remove('is-running')
    button.removeAttribute('aria-disabled')
    running = false
  }

  button.addEventListener('click', run)
}
