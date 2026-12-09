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
        error: error => `${form.dataset.msgError} ${error.message}`
      }
    )
  })
}
