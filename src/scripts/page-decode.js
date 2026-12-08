// Cambio de idioma con el texto de la página «descifrándose», como la barra (David,
// 08/12/2026): lo que se ve en pantalla al pulsar pasa del idioma de antes al nuevo en una ola
// de izquierda a derecha, a través de caracteres de código. Lo de fuera de la pantalla ya
// está en el idioma nuevo.
//
// Las dos versiones salen de los mismos componentes, así que cada texto se encuentra en la
// otra por su ruta: [raíz, posiciones desde la raíz hasta su elemento, nº de texto dentro de
// él]. Al llegar, cada texto empieza siendo el de antes (la página nueva se ve igual que la
// vieja: el fundido del navegador se quita, .lang-decode-text en global.css) y se descifra.
// Fuera: lo que ya se anima solo (letras del nombre, palabras que rotan) y lo oculto.
// Con el menú del móvil abierto, también sus textos (sigue abierto en la otra versión).

const GLYPHS = '!<>-_\\/[]{}—=+*^?#01'
const FRAME = 1000 / 60
// La ola recorre cada texto en hasta SWEEP fotogramas; cada letra baraja entre 6 y 6 + SPAN
const SWEEP = 42
const SPAN = 14
const MAX_TEXTS = 160
const SKIP = '.sr-only, .rotator, .char, script, style, noscript, [data-no-decode]'

const roots = () => [
  document.getElementById('contenido'),
  document.querySelector('[data-footer]'),
  document.getElementById('mobile-menu')
]

const menuOpen = () => Boolean(document.getElementById('menu-toggle')?.checked)

const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]

// Un texto hecho de caracteres de código, con los espacios en su sitio
export const scrambledLike = text => [...text].map(char => (/\s/.test(char) ? char : randomGlyph())).join('')

function pathFrom(root, element) {
  const path = []
  for (let node = element; node && node !== root; node = node.parentElement) {
    const parent = node.parentElement
    if (!parent) return null
    path.unshift([[...parent.children].indexOf(node), node.tagName])
  }
  return path
}

const textNodesOf = element => [...element.childNodes].filter(node => node.nodeType === Node.TEXT_NODE)

// Al pulsar: los textos que se ven (con su elemento dentro de la pantalla)
export function captureTexts() {
  const height = window.innerHeight
  const texts = []

  roots().forEach((root, rootIndex) => {
    if (!root || (rootIndex === 2 && !menuOpen())) return
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement
        if (!parent || !node.data.trim() || parent.closest(SKIP)) return NodeFilter.FILTER_REJECT
        const rect = parent.getBoundingClientRect()
        if (!rect.width || rect.bottom < 0 || rect.top > height) return NodeFilter.FILTER_REJECT
        return NodeFilter.FILTER_ACCEPT
      }
    })
    for (let node = walker.nextNode(); node && texts.length < MAX_TEXTS; node = walker.nextNode()) {
      const path = pathFrom(root, node.parentElement)
      if (path) texts.push([rootIndex, path, textNodesOf(node.parentElement).indexOf(node), node.data])
    }
  })

  return { texts, menuOpen: menuOpen() }
}

// Al llegar con el menú del móvil abierto en la otra versión: abierto ya, sin animación
export function reopenMobileMenu(state) {
  const toggle = document.getElementById('menu-toggle')
  if (!state.menuOpen || !(toggle instanceof HTMLInputElement)) return
  const root = document.documentElement
  root.classList.add('menu-instant')
  toggle.checked = true
  void root.offsetWidth
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('menu-instant')))
}

// Al llegar, antes de colocar el scroll: cada texto vuelve a ser el de antes. Devuelve lo
// que hay que descifrar.
export function preparePageDecode(state) {
  const root = document.documentElement
  if (!root.classList.contains('lang-decode-text')) return []

  const all = roots()
  const jobs = []
  for (const [rootIndex, path, textIndex, from] of state.texts ?? []) {
    let element = all[rootIndex]
    for (const [index, tag] of path) {
      const child = element?.children[index]
      element = child?.tagName === tag ? child : null
      if (!element) break
    }
    const node = element ? textNodesOf(element)[textIndex] : null
    if (!node || node.data === from) continue
    jobs.push({ node, from, to: node.data })
    node.data = from
  }
  return jobs
}

export function runPageDecode(jobs) {
  const root = document.documentElement
  if (!jobs.length) {
    root.classList.remove('lang-decode-text')
    return
  }

  // Mientras se descifra, para los lectores de pantalla la zona está «ocupada»: esperan y
  // leen el texto ya en su sitio, no los caracteres sueltos
  const busy = new Set(jobs.map(({ node }) => node.parentElement?.closest('main, footer, nav, [data-footer]')).filter(Boolean))
  busy.forEach(element => element.setAttribute('aria-busy', 'true'))
  const done = () => {
    busy.forEach(element => element.removeAttribute('aria-busy'))
    root.classList.remove('lang-decode-text')
  }

  // Cada letra: cuándo empieza a barajar (la ola, de izquierda a derecha) y cuándo se queda
  // en la nueva. Los espacios de la nueva no se barajan: las palabras conservan su forma.
  // delay (fotogramas, opcional): cuándo empieza cada texto (la 404 los escalona)
  const plans = jobs.map(({ node, from, to, delay = 0 }) => {
    const length = Math.max(from.length, to.length)
    const sweep = Math.min(SWEEP, length * 1.5)
    const letters = Array.from({ length }, (_, index) => {
      const start = delay + Math.floor((index / length) * sweep + Math.random() * 6)
      return { from: from[index] ?? '', to: to[index] ?? '', start, end: start + 6 + Math.floor(Math.random() * SPAN), glyph: '' }
    })
    return { node, letters, done: false }
  })

  let frame = 0
  let last = performance.now()

  const tick = now => {
    frame += (now - last) / FRAME
    last = now
    let pending = 0

    for (const plan of plans) {
      if (plan.done) continue
      let text = ''
      let settled = 0
      for (const letter of plan.letters) {
        if (frame >= letter.end) {
          settled++
          text += letter.to
        } else if (frame >= letter.start) {
          if (letter.to === ' ' || letter.to === '') {
            text += letter.to
          } else {
            if (!letter.glyph || Math.random() < 0.3) letter.glyph = randomGlyph()
            text += letter.glyph
          }
        } else {
          text += letter.from
        }
      }
      plan.node.data = text
      if (settled === plan.letters.length) plan.done = true
      else pending++
    }

    if (pending) requestAnimationFrame(tick)
    else done()
  }
  requestAnimationFrame(tick)
}
