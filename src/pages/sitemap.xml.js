// Sitemap de las dos versiones de la portada. Cada URL declara su alternativa en el otro
// idioma (hreflang), así Google relaciona / con /en/ y muestra la que toca a cada usuario.
import { SITE } from '../constants/site.js'
import { DEFAULT_LANG, LANGS, homePath } from '../i18n/ui.js'

const alternates = [
  ...LANGS.map(lang => ({ hreflang: lang, href: `${SITE.url}${homePath(lang)}` })),
  { hreflang: 'x-default', href: `${SITE.url}${homePath(DEFAULT_LANG)}` }
]

const links = alternates
  .map(({ hreflang, href }) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}"/>`)
  .join('\n')

const urls = LANGS.map(
  lang => `  <url>
    <loc>${SITE.url}${homePath(lang)}</loc>
${links}
  </url>`
).join('\n')

export function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
