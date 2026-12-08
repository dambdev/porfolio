import { burst } from './confetti.js'
import { prefersReducedMotion } from './motion.js'
import { themeToggle } from './theme-toggle.js'
import { toast } from './toast.js'
import { track } from './track.js'

// Paleta de comandos: <dialog> modal con un buscador (combobox) y una lista de opciones.
// El HTML está en src/components/CommandPalette.astro.

// Sin tildes ni mayúsculas: "sobre mi" encuentra "Sobre mí"
const normalize = text =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()

function scrollToSection(id) {
  const section = document.getElementById(id)
  if (!section) return false

  section.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(null, '', `#${id}`)
  return true
}

// Confeti desde el centro de la pantalla
function celebrate() {
  const origin = document.createElement('span')
  origin.style.cssText = 'position:fixed;left:50%;top:40%;width:0;height:0'
  document.body.append(origin)
  burst(origin, 90)
  origin.remove()
}

export function initCommandPalette() {
  const dialog = document.getElementById('command-palette')
  const input = document.getElementById('palette-input')
  const list = document.getElementById('palette-list')
  if (!(dialog instanceof HTMLDialogElement) || !(input instanceof HTMLInputElement) || !list) return

  const empty = dialog.querySelector('.palette-empty')
  const items = [...dialog.querySelectorAll('.palette-item')].map(element => ({
    element,
    text: normalize(`${element.textContent} ${element.dataset.keywords ?? ''}`),
    secret: element.hasAttribute('data-secret')
  }))

  let visible = []
  let active = -1
  let returnFocus = null

  function setActive(index) {
    items.forEach(item => item.element.setAttribute('aria-selected', 'false'))
    active = visible.length ? (index + visible.length) % visible.length : -1

    const current = visible[active]
    if (!current) {
      input.removeAttribute('aria-activedescendant')
      return
    }

    current.element.setAttribute('aria-selected', 'true')
    input.setAttribute('aria-activedescendant', current.element.id)
    current.element.scrollIntoView({ block: 'nearest' })
  }

  function filter() {
    const words = normalize(input.value).split(/\s+/).filter(Boolean)

    visible = items.filter(item => {
      // Las escondidas (confeti) solo aparecen al buscarlas con al menos 3 letras
      if (item.secret && (!words.length || words.join('').length < 3)) return false
      return words.every(word => item.text.includes(word))
    })

    items.forEach(item => (item.element.hidden = !visible.includes(item)))
    dialog.querySelectorAll('.palette-group').forEach(group => {
      group.hidden = !group.querySelector('.palette-item:not([hidden])')
    })
    if (empty) empty.hidden = visible.length > 0

    setActive(0)
  }

  function open() {
    if (dialog.open) return
    returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    input.value = ''
    filter()
    dialog.classList.remove('is-instant')
    dialog.showModal()
    input.focus()
  }

  // instant: sin la animación de salida, para que el cambio de tema o de idioma
  // (View Transitions) no capture la paleta a medio desaparecer
  function close({ instant = false, restoreFocus = true } = {}) {
    if (!dialog.open) return
    dialog.classList.toggle('is-instant', instant)
    dialog.close()
    if (restoreFocus && returnFocus?.isConnected) returnFocus.focus({ preventScroll: true })
    returnFocus = null
  }

  const afterClose = callback => requestAnimationFrame(() => requestAnimationFrame(callback))

  const actions = {
    go(element) {
      close({ restoreFocus: false })
      if (!scrollToSection(element.dataset.target ?? '')) location.href = element.dataset.href ?? '/'
    },

    message(element) {
      close({ restoreFocus: false })
      if (!scrollToSection('contacto')) {
        location.href = element.dataset.href ?? '/'
        return
      }
      document.getElementById('name')?.focus({ preventScroll: true })
    },

    async copy(element) {
      close()
      try {
        await navigator.clipboard.writeText(element.dataset.value ?? '')
        toast.success(dialog.dataset.msgCopied ?? '')
      } catch {
        toast.error(dialog.dataset.msgCopyError ?? '')
      }
    },

    download(element) {
      close()
      track(`cv:paleta`)
      const link = document.createElement('a')
      link.href = element.dataset.href ?? '/'
      link.download = element.dataset.file ?? ''
      document.body.append(link)
      link.click()
      link.remove()
    },

    theme() {
      close({ instant: true })
      const button = document.getElementById('theme-toggle')
      afterClose(() => themeToggle(button?.offsetParent ? { currentTarget: button } : undefined))
    },

    lang() {
      close({ instant: true, restoreFocus: false })
      afterClose(() => document.querySelector('[data-lang-switch]')?.click())
    },

    open(element) {
      close()
      track(`${element.id.replace(/^palette-/, '')}:paleta`)
      window.open(element.dataset.href, '_blank', 'noopener,noreferrer')
    },

    confetti() {
      close()
      celebrate()
    }
  }

  function run(element) {
    const action = actions[element?.dataset.action ?? '']
    if (action) action(element)
  }

  input.addEventListener('input', filter)

  input.addEventListener('keydown', event => {
    if (event.isComposing) return

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      setActive(active + (event.key === 'ArrowDown' ? 1 : -1))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      run(visible[active]?.element)
    }
  })

  // pointermove y no mouseover: al desplazar la lista con la rueda no cambia la opción activa
  list.addEventListener('pointermove', event => {
    const element = event.target instanceof Element ? event.target.closest('.palette-item') : null
    const index = visible.findIndex(item => item.element === element)
    if (index !== -1 && index !== active) setActive(index)
  })

  list.addEventListener('click', event => {
    const element = event.target instanceof Element ? event.target.closest('.palette-item') : null
    if (element) run(element)
  })

  // Clic fuera del panel (en el fondo del <dialog>) para cerrar
  dialog.addEventListener('click', event => {
    if (event.target === dialog) close()
  })

  // Esc lo gestiona el propio <dialog>; aquí solo se recupera el foco
  dialog.addEventListener('cancel', event => {
    event.preventDefault()
    close()
  })

  document.addEventListener('keydown', event => {
    if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === 'k') {
      event.preventDefault()
      if (dialog.open) close()
      else open()
    }
  })

  document.querySelectorAll('[data-palette-open]').forEach(button => {
    button.addEventListener('click', open)
  })
}
