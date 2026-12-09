// Textos de la interfaz en cada idioma. El contenido largo (experiencia, proyectos)
// vive en src/constants con los dos idiomas juntos.

export const LANGS = ['es', 'en']
export const DEFAULT_LANG = 'es'

export const UI = {
  es: {
    meta: {
      title: 'David Mirás Bellón (dambdev) | Desarrollador Full Stack',
      description:
        'Desarrollador Full Stack especializado en React y Astro. Creo soluciones web modernas, rápidas y personalizadas. Explora mi portfolio de proyectos.',
      keywords:
        'desarrollo web, full stack, frontend, backend, HTML, CSS, Tailwind, JavaScript, TypeScript, MySQL, SQLite, Node.js, React, Next.js, Astro, portfolio, David Mirás Bellón, dambdev, proyectos web, aplicaciones web, Coruña',
      ogLocale: 'es_ES',
      ogImage: '/social/og-v2.jpg',
      ogAlt: 'David Mirás Bellón (dambdev), desarrollador web full stack',
      jobTitle: 'Desarrollador Web Full Stack'
    },
    nav: {
      main: 'Navegación principal',
      skip: 'Saltar al contenido',
      mobile: 'Navegación móvil',
      menu: 'Abrir o cerrar el menú de navegación',
      theme: 'Cambiar tema entre claro y oscuro',
      dark: 'Modo oscuro',
      light: 'Modo claro',
      switchLabel: 'Read this page in English',
      palette: 'Abrir la paleta de comandos',
      items: {
        inicio: 'Inicio',
        experiencia: 'Experiencia',
        proyectos: 'Proyectos',
        'sobre-mi': 'Sobre mí',
        contacto: 'Contacto'
      }
    },
    palette: {
      title: 'Paleta de comandos',
      placeholder: 'Busca una sección o una acción…',
      empty: 'Nada coincide con tu búsqueda',
      groups: { go: 'Ir a', actions: 'Acciones', links: 'Enlaces' },
      message: 'Escribirme un mensaje',
      copyEmail: 'Copiar mi email',
      copied: 'Email copiado: dambdev@icloud.com',
      copyError: 'No se ha podido copiar. Mi email es dambdev@icloud.com',
      themeDark: 'Cambiar a tema oscuro',
      themeLight: 'Cambiar a tema claro',
      confetti: 'Lanzar confeti',
      keys: { move: 'moverte', run: 'elegir', close: 'cerrar' }
    },
    hero: {
      badge: 'Abierto a nuevas oportunidades',
      role: 'Desarrollador Web Full Stack',
      intro: 'de Coruña. Especializado en el desarrollo de aplicaciones web únicas e innovadoras con',
      links: 'Enlaces principales',
      contact: 'Contáctame',
      cv: 'Descargar CV',
      cvFile: 'CV-David-Miras-Bellon.pdf',
      status: 'Compilado sin errores · listo para producción',
      // Botón «Ejecutar» de la tarjeta de código (src/scripts/hero-run.js)
      run: {
        button: 'Ejecutar',
        again: 'Otra vez',
        label: 'Ejecutar el código de la tarjeta',
        againLabel: 'Ejecutar otra vez el código de la tarjeta',
        lines: [
          { kind: 'cmd', text: '$ node hola.ts' },
          { kind: 'info', text: '› Compilando…', then: ' hecho en 0,42 s' },
          { kind: 'ok', text: '✓ David Mirás · Full Stack Developer' },
          { kind: 'ok', text: '✓ Disponible para tu próximo proyecto', confetti: true },
          { kind: 'link', text: '→ Escríbeme', href: '#contacto' }
        ]
      },
      scroll: 'Desliza',
      scrollLabel: 'Desliza hasta la sección de experiencia'
    },
    sections: {
      experience: 'Experiencia técnica',
      projects: 'Proyectos destacados',
      about: 'Sobre mí y habilidades',
      contact: 'Contáctame'
    },
    projects: {
      view: 'Ver proyecto',
      cursorView: 'Ver',
      code: 'Código',
      tech: 'Tecnologías utilizadas',
      alt: title => `Imagen del proyecto ${title}`,
      private: 'Herramienta interna · acceso privado',
      managementArt: {
        title: 'gestión del taller',
        orders: 'Órdenes de trabajo',
        label:
          'Ilustración de los módulos de la app: tablero de órdenes de trabajo, facturas VeriFactu, recordatorios por WhatsApp, lectura de facturas con OCR y acceso con passkeys'
      }
    },
    about: {
      // years: años de experiencia, calculados en src/constants/experience.js
      paragraphs: years => [
        `Soy desarrollador Full Stack con <strong>más de ${years === 1 ? 'un año' : `${years} años`} de experiencia</strong> creando aplicaciones web, desde la primera idea hasta el servidor en producción.`,
        'Hoy trabajo en <strong>Talleres Primocar</strong>, donde desarrollo la app con la que el taller lleva su día a día (órdenes de trabajo, facturación con VeriFactu, OCR, WhatsApp, passkeys) y también su web pública.',
        'Mi especialidad es <strong>React, Next.js y Astro</strong> en el frontend y <strong>Node.js con bases de datos SQL</strong> en el backend.',
        'También despliego y mantengo lo que construyo: servidores con Nginx, seguridad y, sobre todo, <strong>rendimiento web</strong>, que es lo que más disfruto optimizando.',
        'Fuera del trabajo sigo explorando nuevas tecnologías, compartiendo lo que aprendo y publicando proyectos en GitHub.'
      ],
      imageAlt: 'Logo de dambdev',
      skills: 'Tecnologías con las que trabajo',
      skillsRow: n => `Habilidades: fila ${n}`,
      marqueePause: 'Parar la cinta',
      marqueePlay: 'Reanudar la cinta'
    },
    contact: {
      name: 'Nombre',
      email: 'Email',
      message: 'Mensaje',
      send: 'Enviar mensaje',
      reset: 'Limpiar',
      title: '¿Hablamos?',
      text: 'Cuéntame tu idea o proyecto y te responderé lo antes posible.',
      phone: 'Teléfono',
      toasts: 'Avisos',
      loading: 'Enviando tu mensaje...',
      success: '¡Mensaje enviado con éxito!',
      // Avisos de error (src/scripts/contact-form.js): qué ha pasado, que lo escrito no se ha
      // perdido y otra forma de mandarlo. Antes salía «Status: 422» o «Failed to fetch».
      error:
        'No se ha podido enviar tu mensaje, pero sigue en el formulario. Inténtalo de nuevo o escríbeme a dambdev@icloud.com.',
      offline:
        'Sin conexión: tu mensaje no se ha enviado, pero sigue en el formulario. Vuelve a enviarlo cuando tengas internet.',
      // Enlace del aviso de error: abre el correo de quien escribe con el mensaje ya puesto
      byEmail: 'Enviarlo por email',
      emailSubject: 'Mensaje desde damb.dev'
    },
    footer: {
      made: 'Hecho con Astro',
      top: 'Arriba',
      topLabel: 'Volver arriba'
    }
  },

  en: {
    meta: {
      title: 'David Mirás Bellón (dambdev) | Full Stack Developer',
      description:
        'Full Stack Developer specialized in React and Astro. I build modern, fast and tailor-made web solutions. Explore my project portfolio.',
      keywords:
        'web development, full stack, frontend, backend, HTML, CSS, Tailwind, JavaScript, TypeScript, MySQL, SQLite, Node.js, React, Next.js, Astro, portfolio, David Mirás Bellón, dambdev, web projects, web applications, A Coruña, Spain',
      ogLocale: 'en_US',
      ogImage: '/social/og-en-v2.jpg',
      ogAlt: 'David Mirás Bellón (dambdev), full stack web developer',
      jobTitle: 'Full Stack Web Developer'
    },
    nav: {
      main: 'Main navigation',
      skip: 'Skip to content',
      mobile: 'Mobile navigation',
      menu: 'Open or close the navigation menu',
      theme: 'Toggle between light and dark theme',
      dark: 'Dark mode',
      light: 'Light mode',
      switchLabel: 'Ver esta página en español',
      palette: 'Open the command palette',
      items: {
        inicio: 'Home',
        experiencia: 'Experience',
        proyectos: 'Projects',
        'sobre-mi': 'About',
        contacto: 'Contact'
      }
    },
    palette: {
      title: 'Command palette',
      placeholder: 'Search for a section or an action…',
      empty: 'Nothing matches your search',
      groups: { go: 'Go to', actions: 'Actions', links: 'Links' },
      message: 'Send me a message',
      copyEmail: 'Copy my email',
      copied: 'Email copied: dambdev@icloud.com',
      copyError: "Couldn't copy it. My email is dambdev@icloud.com",
      themeDark: 'Switch to dark theme',
      themeLight: 'Switch to light theme',
      confetti: 'Throw confetti',
      keys: { move: 'move', run: 'select', close: 'close' }
    },
    hero: {
      badge: 'Open to new opportunities',
      role: 'Full Stack Web Developer',
      intro: 'from A Coruña, Spain. Specialized in building unique and innovative web applications with',
      links: 'Main links',
      contact: 'Contact me',
      cv: 'Download CV',
      cvFile: 'CV-David-Miras-Bellon-EN.pdf',
      status: 'Compiled successfully · ready for production',
      run: {
        button: 'Run',
        again: 'Again',
        label: 'Run the code on the card',
        againLabel: 'Run the code on the card again',
        lines: [
          { kind: 'cmd', text: '$ node hello.ts' },
          { kind: 'info', text: '› Compiling…', then: ' done in 0.42 s' },
          { kind: 'ok', text: '✓ David Mirás · Full Stack Developer' },
          { kind: 'ok', text: '✓ Available for your next project', confetti: true },
          { kind: 'link', text: '→ Get in touch', href: '#contacto' }
        ]
      },
      scroll: 'Scroll',
      scrollLabel: 'Scroll to the experience section'
    },
    sections: {
      experience: 'Technical experience',
      projects: 'Featured projects',
      about: 'About me & skills',
      contact: 'Get in touch'
    },
    projects: {
      view: 'View project',
      cursorView: 'View',
      code: 'Code',
      tech: 'Technologies used',
      alt: title => `Screenshot of the ${title} project`,
      private: 'Internal tool · private access',
      managementArt: {
        title: 'workshop management',
        orders: 'Work orders',
        label:
          "Illustration of the app's modules: work-order board, VeriFactu invoices, WhatsApp reminders, OCR invoice reading and passkey sign-in"
      }
    },
    about: {
      paragraphs: years => [
        `I'm a Full Stack developer with <strong>over ${years === 1 ? 'a year' : `${years} years`} of experience</strong> building web applications, from the first idea to the production server.`,
        'I currently work at <strong>Talleres Primocar</strong>, where I build the app the workshop runs its day-to-day on (work orders, VeriFactu invoicing, OCR, WhatsApp, passkeys) as well as its public website.',
        'My specialty is <strong>React, Next.js and Astro</strong> on the frontend and <strong>Node.js with SQL databases</strong> on the backend.',
        'I also deploy and maintain what I build: Nginx servers, security and, above all, <strong>web performance</strong>, which is what I enjoy optimizing most.',
        'Outside of work I keep exploring new technologies, sharing what I learn and publishing projects on GitHub.'
      ],
      imageAlt: 'dambdev logo',
      skills: 'Technologies I work with',
      skillsRow: n => `Skills: row ${n}`,
      marqueePause: 'Pause the ribbon',
      marqueePlay: 'Resume the ribbon'
    },
    contact: {
      name: 'Name',
      email: 'Email',
      message: 'Message',
      send: 'Send message',
      reset: 'Clear',
      title: "Let's talk",
      text: "Tell me about your idea or project and I'll get back to you as soon as possible.",
      phone: 'Phone',
      toasts: 'Notifications',
      loading: 'Sending your message...',
      success: 'Message sent successfully!',
      error:
        "Your message couldn't be sent, but it's still in the form. Try again or write to me at dambdev@icloud.com.",
      offline:
        "You're offline: your message wasn't sent, but it's still in the form. Send it again once you're back online.",
      byEmail: 'Send it by email',
      emailSubject: 'Message from damb.dev'
    },
    footer: {
      made: 'Built with Astro',
      top: 'Top',
      topLabel: 'Back to top'
    }
  }
}

export const getLang = locale => (LANGS.includes(locale) ? locale : DEFAULT_LANG)

export const t = locale => UI[getLang(locale)]

// Ruta de la portada en cada idioma ('/' o '/en/') con el ancla que se pase
export const homePath = (locale, hash = '') =>
  `${getLang(locale) === DEFAULT_LANG ? '/' : `/${getLang(locale)}/`}${hash}`

// Para campos que pueden ser texto o { es, en }
export const pick = (value, locale) =>
  value && typeof value === 'object' ? (value[getLang(locale)] ?? value[DEFAULT_LANG]) : value
