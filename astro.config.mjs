import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

// robots.txt es estático en public/: astro-robots-txt (1.0.0, la última) traía
// zod 3 sin parche de seguridad y no funciona con zod 4.
export default defineConfig({
  site: 'https://damb.dev',

  trailingSlash: 'always',

  // Español en la raíz (/) e inglés en /en/
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false }
  },

  vite: {
    plugins: [tailwindcss()]
  }
})
