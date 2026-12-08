// Cuenta los clics en los enlaces que importan (David, 08/12/2026: «qué proyectos abren»).
// Web Analytics de Cloudflare cuenta las visitas pero no los clics: cada clic en un enlace
// con data-track hace una petición HEAD a /clic/?q=<acción:sitio> que queda en el registro de
// nginx de damb.dev (sin cookies ni nada guardado en el navegador). El resumen lo saca
// scripts/clics.mjs. Si el navegador pide no seguir (Do Not Track / GPC), no se cuenta.

const optOut = () => navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true

export function track(what) {
  if (!what || optOut()) return
  try {
    fetch(`/clic/?q=${encodeURIComponent(what)}`, { method: 'HEAD', keepalive: true, cache: 'no-store', credentials: 'omit' }).catch(() => {})
  } catch {
    // Sin fetch o bloqueado: no pasa nada
  }
}

export function initTrack() {
  document.addEventListener(
    'click',
    event => {
      const link = event.target instanceof Element ? event.target.closest('[data-track]') : null
      if (link instanceof HTMLElement) track(link.dataset.track)
    },
    { capture: true }
  )
}
