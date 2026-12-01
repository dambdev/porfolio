export function initMobileMenuClose() {
  const menuToggle = document.getElementById('menu-toggle')
  if (!(menuToggle instanceof HTMLInputElement)) return

  document.querySelectorAll('#mobile-menu a').forEach(link => {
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
