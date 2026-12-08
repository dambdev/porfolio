// Cambio de idioma sin saltos. Al pulsar ES/EN se apunta qué hay a un tercio de la pantalla
// (la ruta de ese elemento dentro de <main>, que es igual en las dos versiones porque salen de
// los mismos componentes) y la otra versión se abre en ese mismo punto, sin repetir las
// animaciones de entrada y con las de fondo en la misma fase. El fundido entre las dos
// páginas y el de la barra del menú los hace el navegador (@view-transition en global.css).
//
// El script inline del <head> (Layout.astro) recoge lo guardado antes de pintar, pone
// .lang-switched y .reveal-instant y lo deja en window.__langSwitch para restoreLangSwitch().
// Con los textos de la barra guardados (y movimiento), también .lang-decode: la barra se
// «descifra» al nuevo idioma (nav-decode.js); y con los de la página, .lang-decode-text: lo
// que se veía se descifra igual (page-decode.js).

import { captureNav, decodeNav } from './nav-decode.js'
import { captureTexts, preparePageDecode, reopenMobileMenu, runPageDecode } from './page-decode.js'

const STORAGE_KEY = 'lang-switch'

const focusLine = () => Math.round(window.innerHeight / 3)

// Posición en el documento sin transformaciones: los [data-reveal] aún ocultos están
// desplazados con transform y getBoundingClientRect() daría un sitio equivocado
function documentTop(element) {
  let top = 0
  for (let node = element; node instanceof HTMLElement; node = node.offsetParent) {
    top += node.offsetTop
  }
  return top
}

function capture() {
  const y = window.scrollY
  const root = document.documentElement
  const state = {
    y,
    atBottom: window.innerHeight + y >= root.scrollHeight - 4,
    elapsed: Number(document.timeline?.currentTime) || 0,
    path: [],
    // Dónde está el cursor propio (cursor.js), para que en la otra versión siga ahí
    pointer: window.__cursor ? { x: window.__cursor.x, y: window.__cursor.y } : null,
    ...captureNav(),
    ...captureTexts()
  }

  const main = document.getElementById('contenido')
  if (!main || state.atBottom) return state

  const line = y + focusLine()
  let hit = document
    .elementsFromPoint(window.innerWidth / 2, focusLine())
    .find(element => element !== main && main.contains(element))
  while (hit && !(hit instanceof HTMLElement)) hit = hit.parentElement

  // De <main> hacia dentro: [posición entre sus hermanos, etiqueta, dónde cae la línea (0-1)]
  for (let element = hit; element && element !== main; element = element.parentElement) {
    const parent = element.parentElement
    if (!parent) break
    const height = element.offsetHeight
    state.path.unshift([
      [...parent.children].indexOf(element),
      element.tagName,
      height ? (line - documentTop(element)) / height : 0
    ])
  }

  return state
}

function restoreScroll(state) {
  const root = document.documentElement
  let top = state.y

  if (state.atBottom) {
    top = root.scrollHeight
  } else {
    // Baja por la ruta mientras coincida; se queda con el elemento más profundo encontrado
    let element = document.getElementById('contenido')
    let target = null
    let ratio = 0

    for (const [index, tag, at] of state.path ?? []) {
      const child = element?.children[index]
      if (!(child instanceof HTMLElement) || child.tagName !== tag) break
      element = child
      target = child
      ratio = at
    }

    if (target) top = documentTop(target) + ratio * target.offsetHeight - focusLine()
  }

  window.scrollTo({ top: Math.max(0, top), behavior: 'instant' })
}

// Las animaciones infinitas (manchas del fondo, palabras que rotan, tarjetas que flotan…)
// siguen por donde iban en la otra página, así el fundido no las hace saltar
function syncAmbientAnimations(elapsed) {
  if (!elapsed || typeof CSSAnimation === 'undefined') return

  for (const animation of document.getAnimations()) {
    if (!(animation instanceof CSSAnimation) || animation.timeline !== document.timeline) continue
    if (animation.effect?.getTiming().iterations !== Infinity) continue
    animation.currentTime = (Number(animation.currentTime) || 0) + elapsed
  }
}

export function restoreLangSwitch() {
  const state = window.__langSwitch
  if (!state) return
  delete window.__langSwitch

  // Primero el menú del móvil (si estaba abierto) y los textos de antes (la página se ve igual
  // que la que dejas) y después el scroll
  reopenMobileMenu(state)
  const jobs = preparePageDecode(state)
  restoreScroll(state)
  syncAmbientAnimations(state.elapsed)
  decodeNav(state)
  runPageDecode(jobs)
}

export function initLangSwitch() {
  document.querySelectorAll('[data-lang-switch]').forEach(link => {
    if (!(link instanceof HTMLAnchorElement)) return

    link.addEventListener('click', event => {
      const base = (link.getAttribute('href') ?? '/').split('#')[0]

      // Nueva pestaña, clic con modificadores o sin sessionStorage: abre la misma sección (#…)
      link.href = `${base}${location.hash}`

      const plainClick =
        !event.defaultPrevented &&
        event.button === 0 &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.shiftKey &&
        !event.altKey
      if (!plainClick) return

      try {
        sessionStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ to: link.hreflang, time: Date.now(), ...capture() })
        )
        // Sin #: el navegador no intentaría llevar a la sección y pelearía con restoreScroll()
        link.href = base
      } catch {
        // Almacenamiento bloqueado: se queda el enlace con la sección
      }
    })
  })
}
