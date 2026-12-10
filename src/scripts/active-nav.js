// Marca con aria-current el enlace de la sección visible y desliza hasta él la
// "píldora" de fondo del menú de escritorio (#nav-indicator).
export function initActiveNav() {
  const $navLinks = [...document.querySelectorAll('header nav a')]
  const indicator = document.getElementById('nav-indicator')
  const sections = []

  $navLinks.forEach(link => {
    const href = link.getAttribute('href')
    if (!href?.includes('#')) return

    const id = href.substring(href.lastIndexOf('#') + 1)
    const element = document.getElementById(id)

    if (element && !sections.some(section => section.id === id)) {
      sections.push({
        id,
        element,
        links: $navLinks.filter(a => a.getAttribute('href')?.endsWith(`#${id}`))
      })
    }
  })

  let ticking = false
  let current = null

  function moveIndicator() {
    if (!indicator) return

    const link = current?.links.find(a => a.closest('#desktop-nav'))
    if (!(link instanceof HTMLElement) || !link.offsetParent) {
      indicator.style.opacity = '0'
      return
    }

    // La primera vez aparece ya en su sitio (sin cruzar la barra desde la izquierda)
    const firstTime = indicator.style.opacity !== '1'
    if (firstTime) indicator.style.transitionProperty = 'opacity'

    indicator.style.opacity = '1'
    indicator.style.width = `${link.offsetWidth}px`
    indicator.style.transform = `translateX(${link.offsetLeft}px)`

    if (firstTime) {
      void indicator.offsetWidth
      indicator.style.transitionProperty = ''
    }
  }

  function highlightActiveSection() {
    ticking = false

    const offset = window.innerWidth >= 1024 ? 128 : 96
    const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4
    let next = null

    if (atBottom) {
      next = sections.at(-1) ?? null
    } else {
      for (const section of sections) {
        if (window.scrollY >= section.element.offsetTop - offset) next = section
        else break
      }
    }

    if (next !== current) {
      current = next
      $navLinks.forEach(link => link.removeAttribute('aria-current'))
      current?.links.forEach(link => link.setAttribute('aria-current', 'true'))
    }

    moveIndicator()
  }

  const schedule = () => {
    if (ticking) return
    ticking = true
    window.requestAnimationFrame(highlightActiveSection)
  }

  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
  // Las fuentes web cambian el ancho de los enlaces: recoloca la píldora al cargarlas
  document.fonts?.ready.then(schedule)

  // También la primera vez, en el primer fotograma: leer aquí las posiciones (offsetTop,
  // scrollHeight) obligaba a maquetar la página entera mientras se ejecutaban los scripts, antes
  // de pintar nada (unos 300 ms en un móvil lento, medido el 10/12/2026). En el fotograma, el
  // navegador maqueta una vez y aprovecha esa maquetación.
  schedule()
}
