// Avisos ligeros (sustituyen a Sonner + React): una pila en la esquina inferior izquierda.
// El contenedor #toaster está en Contact.astro y es una región aria-live, así que los
// lectores de pantalla anuncian cada mensaje.

// Los errores duran más: suelen traer algo que hacer (un email que copiar, un enlace). Los de
// carga no se van solos. Con el ratón encima o el foco dentro, ninguno se va.
const DURATIONS = { success: 4500, error: 10000 }
const EXIT_MS = 350

const ICONS = {
  loading: '<span class="toast-spinner" aria-hidden="true"></span>',
  success:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5l10 -10"/></svg>',
  error:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.4 3.9l-8.1 13.6a1.9 1.9 0 0 0 1.6 2.8h16.2a1.9 1.9 0 0 0 1.6 -2.8l-8.1 -13.6a1.9 1.9 0 0 0 -3.2 0z"/></svg>'
}

function getToaster() {
  let toaster = document.getElementById('toaster')
  if (!toaster) {
    toaster = document.createElement('ol')
    toaster.id = 'toaster'
    toaster.className = 'toaster'
    toaster.setAttribute('aria-live', 'polite')
    document.body.append(toaster)
  }
  return toaster
}

function createToast() {
  const item = document.createElement('li')
  item.className = 'toast'

  const icon = document.createElement('span')
  icon.className = 'toast-icon'

  const message = document.createElement('p')
  message.className = 'toast-message'

  const close = document.createElement('button')
  close.type = 'button'
  close.className = 'toast-close'
  close.setAttribute(
    'aria-label',
    document.documentElement.lang === 'en' ? 'Close notification' : 'Cerrar aviso'
  )
  close.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>'

  item.append(icon, message, close)
  getToaster().append(item)
  requestAnimationFrame(() => item.classList.add('is-shown'))

  let timer = 0
  let duration = 0
  let hovered = false
  let focused = false

  const dismiss = () => {
    clearTimeout(timer)
    item.classList.remove('is-shown')
    item.classList.add('is-leaving')
    setTimeout(() => item.remove(), EXIT_MS)
  }

  // Al salir el ratón o el foco, vuelve a contar desde el principio
  const schedule = () => {
    clearTimeout(timer)
    if (duration && !hovered && !focused) timer = setTimeout(dismiss, duration)
  }

  // content: el texto, o { text, action: { label, href } } para poner un enlace debajo.
  // Todo va con textContent: los mensajes pueden traer contenido del servidor o del formulario
  const update = (type, content) => {
    const { text = '', action } = content && typeof content === 'object' ? content : { text: content }
    item.dataset.type = type
    icon.innerHTML = ICONS[type]
    message.textContent = text ?? ''
    if (action?.href) {
      const link = document.createElement('a')
      link.className = 'toast-action'
      link.href = action.href
      link.textContent = action.label ?? ''
      message.append(link)
    }
    duration = DURATIONS[type] ?? 0
    schedule()
  }

  close.addEventListener('click', dismiss)
  item.addEventListener('pointerenter', () => {
    hovered = true
    schedule()
  })
  item.addEventListener('pointerleave', () => {
    hovered = false
    schedule()
  })
  item.addEventListener('focusin', () => {
    focused = true
    schedule()
  })
  item.addEventListener('focusout', event => {
    focused = item.contains(event.relatedTarget)
    schedule()
  })

  return { update, dismiss }
}

export const toast = {
  success: text => createToast().update('success', text),
  error: text => createToast().update('error', text),

  // Muestra "cargando" mientras la promesa está pendiente y luego el resultado
  promise(promise, { loading, success, error }) {
    const item = createToast()
    item.update('loading', loading)

    promise.then(
      value => item.update('success', typeof success === 'function' ? success(value) : success),
      reason => item.update('error', typeof error === 'function' ? error(reason) : error)
    )

    return promise
  }
}
