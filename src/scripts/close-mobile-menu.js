export function initMobileMenuClose() {
  const menuToggle = document.getElementById('menu-toggle')
  if (!(menuToggle instanceof HTMLInputElement)) return

  // El del idioma no: el menú sigue abierto en la otra versión y sus textos se descifran
  // (lang-switch.js y page-decode.js)
  document.querySelectorAll('#mobile-menu a:not([data-lang-switch])').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.checked = false
    })
  })

  // Tocar fuera del menú (el fondo oscurecido) también lo cierra
  document.getElementById('menu-backdrop')?.addEventListener('click', () => {
    menuToggle.checked = false
  })

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuToggle.checked) {
      menuToggle.checked = false
      menuToggle.focus()
    }
  })
}
