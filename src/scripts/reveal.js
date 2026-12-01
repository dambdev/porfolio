// Añade .is-visible a cada [data-reveal] la primera vez que entra en pantalla.
// El estado oculto lo pone el CSS solo cuando hay JS (.js en <html>).
export function initReveal() {
  const elements = document.querySelectorAll('[data-reveal]')
  if (!elements.length) return

  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('is-visible'))
    return
  }

  // Si vienes del otro idioma (.reveal-instant), lo que ya está a la vista aparece sin
  // animación, como estaba en la otra página; lo de más abajo se sigue revelando al bajar
  const root = document.documentElement
  let instant = root.classList.contains('reveal-instant')

  const observer = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }

      if (instant) {
        instant = false
        void root.offsetWidth // aplica .is-visible con las transiciones aún desactivadas
        root.classList.remove('reveal-instant')
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.12 }
  )

  elements.forEach(el => observer.observe(el))
}
