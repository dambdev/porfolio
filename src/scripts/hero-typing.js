import { prefersReducedMotion } from './motion.js'

// Escribe el código del hero carácter a carácter. El HTML trae el código completo
// (se ve igual sin JS); aquí se vacía y se vuelve a escribir con un cursor parpadeante.
export function initHeroTyping() {
  const code = document.getElementById('hero-code')
  const status = document.getElementById('hero-code-status')
  if (!code) return

  // Al acabar, la barra de estado y el botón «Ejecutar» (hero-run.js)
  const finish = () => {
    status?.classList.add('is-done')
    code.closest('[data-code-card]')?.classList.add('is-typed')
  }

  // Sin efecto si vienes del otro idioma: la tarjeta ya estaba escrita en la otra página
  if (prefersReducedMotion() || document.documentElement.classList.contains('lang-switched')) {
    finish()
    return
  }

  // En el primer fotograma, antes de pintarlo: medir ya obligaba a maquetar la página entera
  // mientras se ejecutaban los scripts (active-nav.js). Lo de escribir no cambia: el código se
  // vacía antes de que se vea y empieza a escribirse 800 ms después.
  requestAnimationFrame(() => start(code, finish))
}

function start(code, finish) {
  // Reserva el alto final para que la tarjeta no crezca mientras se escribe
  code.style.minHeight = `${code.offsetHeight}px`

  const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT)
  const nodes = []
  while (walker.nextNode()) {
    if (walker.currentNode.textContent) nodes.push(walker.currentNode)
  }
  const texts = nodes.map(node => node.textContent ?? '')
  nodes.forEach(node => (node.textContent = ''))

  const caret = document.createElement('span')
  caret.className = 'code-caret'
  code.prepend(caret)

  let nodeIndex = 0
  let charIndex = 0

  const type = () => {
    const node = nodes[nodeIndex]
    if (!node) {
      finish()
      return
    }

    const char = texts[nodeIndex][charIndex]
    node.textContent += char
    node.after(caret)

    charIndex++
    if (charIndex >= texts[nodeIndex].length) {
      nodeIndex++
      charIndex = 0
    }

    const delay = char === '\n' ? 140 : char === ' ' ? 12 : 16 + Math.random() * 38
    setTimeout(type, delay)
  }

  setTimeout(type, 800)
}
