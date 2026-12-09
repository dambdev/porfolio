import { toast } from './toast.js'
import { burst } from './confetti.js'

export function initContactForm() {
  const form = document.getElementById('contactForm')

  if (!form) return

  // La misma URL que usa el formulario sin JS (action, en Contact.astro)
  const formUrl = form.getAttribute('action')

  form.addEventListener('submit', async event => {
    event.preventDefault()
    const formData = new FormData(event.target)

    // Un bot ha rellenado el campo trampa: se le da la respuesta de éxito sin enviar nada
    if (formData.get('_gotcha')) {
      form.reset()
      toast.success(form.dataset.msgSuccess)
      return
    }

    const submitButton = form.querySelector('button[type="submit"]')
    if (submitButton) submitButton.disabled = true

    toast.promise(
      fetch(formUrl, {
        method: 'POST',
        body: formData,
        mode: 'cors',
        headers: {
          Accept: 'application/json'
        }
      })
        .then(response => {
          if (!response.ok) {
            throw new Error(`Status: ${response.status}`)
          }
          form.reset()
          burst(submitButton)
          return response
        })
        .finally(() => {
          if (submitButton) submitButton.disabled = false
        }),
      {
        loading: form.dataset.msgLoading,
        success: form.dataset.msgSuccess,
        // Sin el código de estado ni el «Failed to fetch» del navegador (va a la consola): qué
        // ha pasado, que lo escrito sigue ahí (solo se vacía al enviarse) y un enlace para
        // mandarlo por email, que también funciona sin conexión (el correo lo deja en cola)
        error: error => {
          console.error('Formulario de contacto:', error)
          return {
            text: navigator.onLine === false ? form.dataset.msgOffline : form.dataset.msgError,
            action: { label: form.dataset.msgByEmail, href: mailtoFrom(form, formData) }
          }
        }
      }
    )
  })
}

// mailto: con el mensaje escrito y firmado con el nombre. encodeURIComponent y no
// URLSearchParams: este pone los espacios como «+» y muchos programas de correo los dejan así.
function mailtoFrom(form, formData) {
  const message = String(formData.get('message') ?? '').trim()
  const name = String(formData.get('name') ?? '').trim()
  const body = name ? `${message}\n\n${name}` : message
  const subject = form.dataset.emailSubject ?? ''
  return `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
