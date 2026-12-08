// Cambio de idioma con la barra «descifrándose» (David, 08/12/2026): cada enlace pasa del
// idioma de antes al nuevo letra a letra a través de caracteres de código, de izquierda a
// derecha y escalonados, y el botón del idioma gira como una moneda (ES ↔ EN).
//
// Los textos de antes los guarda lang-switch.js al pulsar. Mientras dura, el texto de verdad
// se queda donde está (con su ancho, para la transición de la píldora) pero transparente, y
// encima va una capa con lo que se está descifrando. El fundido de los textos que haría el
// navegador se quita (.lang-decode en global.css): aquí ya se ve el cambio.

const GLYPHS = '!<>-_\\/[]{}—=+*^?#01'
const FRAME = 1000 / 60
// Fotogramas: cuándo empieza a cambiar cada letra (al azar hasta START), cuánto baraja (hasta
// SPAN) y el escalón entre enlaces
const START = 14
const SPAN = 22
const STEP = 5

const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]

const escape = text =>
  text.replace(/[&<>"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char])

function scramble(link, from, to, delay) {
  return new Promise(resolve => {
    const layer = document.createElement('span')
    layer.className = 'decode-layer'
    layer.setAttribute('aria-hidden', 'true')
    // Desde el primer fotograma, el texto de antes
    layer.textContent = from
    link.classList.add('is-decoding')
    link.append(layer)

    const length = Math.max(from.length, to.length)
    const queue = Array.from({ length }, (_, index) => {
      const start = delay + Math.floor(Math.random() * START) + Math.floor((index / length) * 8)
      return { from: from[index] ?? '', to: to[index] ?? '', start, end: start + 4 + Math.floor(Math.random() * SPAN), glyph: '' }
    })

    let frame = 0
    let last = performance.now()

    const tick = now => {
      // Al paso del reloj, no de los fotogramas: igual en pantallas de 60 y de 120 Hz
      frame += (now - last) / FRAME
      last = now

      let html = ''
      let done = 0
      for (const item of queue) {
        if (frame >= item.end) {
          done++
          html += escape(item.to)
        } else if (frame >= item.start) {
          if (!item.glyph || Math.random() < 0.28) item.glyph = randomGlyph()
          html += `<span class="decode-glyph">${escape(item.glyph)}</span>`
        } else {
          html += escape(item.from)
        }
      }
      layer.innerHTML = html

      if (done === queue.length) {
        layer.remove()
        link.classList.remove('is-decoding')
        link.classList.add('decode-done')
        resolve()
        return
      }
      requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  })
}

// El botón del idioma: la cara de atrás es el idioma de antes y la de delante el nuevo
function flipCoin(button, before) {
  const after = button.textContent?.trim() ?? ''
  if (!before || before === after) {
    button.classList.add('lang-coin-done')
    return
  }

  const coin = document.createElement('span')
  coin.className = 'lang-coin'
  coin.setAttribute('aria-hidden', 'true')
  coin.innerHTML = `<span class="lang-coin-face">${escape(after)}</span><span class="lang-coin-face lang-coin-back">${escape(before)}</span>`
  button.classList.add('is-flipping')
  button.append(coin)
  coin.addEventListener('animationend', () => {
    coin.remove()
    button.classList.remove('is-flipping')
    button.classList.add('lang-coin-done')
  })
}

export function decodeNav(state) {
  const root = document.documentElement
  if (!root.classList.contains('lang-decode')) return

  const before = new Map(state.nav ?? [])
  const links = [...document.querySelectorAll('#desktop-nav a[id^="desktop-"]')]
  const jobs = links.map((link, index) => {
    const to = link.textContent?.trim() ?? ''
    const from = before.get(link.id) ?? to
    return scramble(link, from, to, index * STEP)
  })

  const button = document.querySelector('#desktop-nav [data-lang-switch]')
  if (button instanceof HTMLElement) flipCoin(button, state.langLabel)

  // Para los lectores de pantalla, la barra está «ocupada» mientras se descifra
  const nav = document.getElementById('desktop-nav')
  nav?.setAttribute('aria-busy', 'true')
  Promise.all(jobs).then(() => {
    nav?.removeAttribute('aria-busy')
    root.classList.remove('lang-decode')
  })
}

// Lo que hay que guardar al pulsar: el texto de cada enlace y el del botón del idioma
export function captureNav() {
  const nav = [...document.querySelectorAll('#desktop-nav a[id^="desktop-"]')].map(link => [
    link.id,
    link.textContent?.trim() ?? ''
  ])
  const button = document.querySelector('#desktop-nav [data-lang-switch]')
  return { nav, langLabel: button?.textContent?.trim() ?? '' }
}
