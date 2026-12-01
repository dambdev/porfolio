// Avisos ligeros (sustituyen a Sonner + React): una pila en la esquina inferior izquierda.
// El contenedor #toaster está en Contact.astro y es una región aria-live, así que los
// lectores de pantalla anuncian cada mensaje.

const DURATION = 4500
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

  const dismiss = () => {
    clearTimeout(timer)
    item.classList.remove('is-shown')
    item.classList.add('is-leaving')
    setTimeout(() => item.remove(), EXIT_MS)
  }

  // El texto va con textContent: los mensajes de error pueden traer contenido del servidor
  const update = (type, text) => {
    item.dataset.type = type
    icon.innerHTML = ICONS[type]
    message.textContent = text
    clearTimeout(timer)
    if (type !== 'loading') timer = setTimeout(dismiss, DURATION)
  }

  close.addEventListener('click', dismiss)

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
