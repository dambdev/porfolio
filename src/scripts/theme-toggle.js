import { prefersReducedMotion } from './motion.js'

// El tema inicial lo pone un script inline en el <head> de Layout.astro, antes de
// pintar, para que no haya un parpadeo del tema claro al cargar.

// Los mismos que el background-color del <body> (Layout.astro), que es lo que usa Safari 26
const THEME_COLORS = { dark: '#000033', light: '#ebe5fb' }

function applyTheme(isDark) {
  document.documentElement.classList.toggle('dark', isDark)

  try {
    localStorage.theme = isDark ? 'dark' : 'light'
  } catch {
    // Navegación privada o almacenamiento bloqueado: el tema dura hasta recargar
  }

  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', isDark ? THEME_COLORS.dark : THEME_COLORS.light)
  document
    .querySelector('meta[name="color-scheme"]')
    ?.setAttribute('content', isDark ? 'dark' : 'light')
}

// El nuevo tema se extiende en un círculo desde el botón pulsado
export function themeToggle(event) {
  const isDark = !document.documentElement.classList.contains('dark')

  if (!document.startViewTransition || prefersReducedMotion()) {
    applyTheme(isDark)
    return
  }

  const button = event?.currentTarget
  const rect = button instanceof Element ? button.getBoundingClientRect() : null
  const x = rect ? rect.left + rect.width / 2 : innerWidth / 2
  const y = rect ? rect.top + rect.height / 2 : 0
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

  // .theme-transition: el círculo sustituye al fundido normal y la barra del menú no se
  // separa en piezas (eso es solo para el cambio de idioma; ver global.css)
  const root = document.documentElement
  root.classList.add('theme-transition')

  const transition = document.startViewTransition(() => applyTheme(isDark))
  transition.finished.finally(() => root.classList.remove('theme-transition'))

  transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`]
        },
        {
          duration: 800,
          easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
          pseudoElement: '::view-transition-new(root)'
        }
      )
    })
    .catch(() => {})
}

export function initThemeToggle() {
  document.getElementById('theme-toggle')?.addEventListener('click', themeToggle)
  document.getElementById('mobile-theme-toggle')?.addEventListener('click', themeToggle)
}
