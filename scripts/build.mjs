#!/usr/bin/env node
// `pnpm build` sin dejar damb.dev caída. nginx sirve dist/ tal cual y `astro build` vacía su
// carpeta de salida nada más empezar: compilando directamente en dist/, la web daba 404 mientras
// duraba el build y, si fallaba, se quedaba vacía o a medias. Ahora se compila en .dist-next/,
// se le ponen los marcadores de nonce de la CSP (solo si existe el script de nginx, o sea, en el
// servidor) y solo entonces se cambia por dist/. Si algo falla, dist/ no se toca.
//
// Además, el build nuevo se lleva los ficheros de _astro/ que usaba el anterior (ver
// assetsInUse más abajo).
//
// Uso: pnpm build    (los argumentos de más pasan a astro build: pnpm build --verbose)

import { spawnSync } from 'node:child_process'
import { copyFileSync, existsSync, readFileSync, readdirSync, renameSync, rmSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'
import process from 'node:process'

const ROOT = resolve(import.meta.dirname, '..')
const DIST = resolve(ROOT, 'dist')
const NEXT = resolve(ROOT, '.dist-next')
const OLD = resolve(ROOT, '.dist-old')
const ASTRO = resolve(ROOT, 'node_modules/.bin/astro')
const NONCES = '/etc/nginx/lua/insert_nonce_placeholders.sh'

const remove = dir => rmSync(dir, { recursive: true, force: true })

const run = (command, args) => {
  const { status, error } = spawnSync(command, args, { cwd: ROOT, stdio: 'inherit' })
  if (status === 0) return
  remove(NEXT)
  console.error(`\n✗ Ha fallado ${error?.message ?? `${basename(command)} (código ${status})`}. dist/ sigue como estaba.`)
  process.exit(status || 1)
}

// Ficheros de _astro/ que usan las páginas de un build: los que nombra su HTML y, siguiendo
// la cadena, los que piden esos CSS y JS (fuentes, trozos de JS). Se parte solo del HTML, así
// que lo que un build heredó del anterior no pasa al siguiente y nada se acumula.
//
// Hace falta porque nginx guarda en caché los ficheros abiertos (open_file_cache_valid 60s):
// hasta un minuto después del cambio puede seguir sirviendo el HTML viejo, que pide CSS, JS e
// // imágenes con el hash del build anterior. Sin ellos, esa página salía sin estilos (el
// 10/12/2026 la portada en español tardó 55 s en verse nueva).
function assetsInUse(dir) {
  const astro = join(dir, '_astro')
  if (!existsSync(astro)) return new Set()
  const available = new Set(readdirSync(astro))
  const used = new Set()
  const scan = text => {
    for (const name of text.match(/[\w.-]+\.(?:js|css|woff2?|webp|avif|png|jpe?g|svg|gif)\b/g) ?? []) {
      if (!available.has(name) || used.has(name)) continue
      used.add(name)
      if (/\.(?:js|css)$/.test(name)) scan(readFileSync(join(astro, name), 'utf8'))
    }
  }
  for (const file of readdirSync(dir, { recursive: true })) {
    if (file.endsWith('.html')) scan(readFileSync(join(dir, file), 'utf8'))
  }
  return used
}

remove(NEXT)
run(ASTRO, ['build', '--outDir', NEXT, ...process.argv.slice(2)])
if (existsSync(NONCES)) run('bash', [NONCES, NEXT])

if (existsSync(DIST)) {
  let kept = 0
  for (const name of assetsInUse(DIST)) {
    const target = join(NEXT, '_astro', name)
    if (existsSync(target)) continue
    copyFileSync(join(DIST, '_astro', name), target)
    kept++
  }
  if (kept) console.log(`Conservados ${kept} ficheros de _astro/ del build anterior (para el HTML viejo que nginx aún pueda servir).`)
}

// Dos renombrados seguidos en el mismo disco: dist/ falta unos microsegundos, no lo que tarda
// el build. (Un cambio atómico de verdad necesita mv --exchange, de coreutils 9.5; el
// servidor tiene la 9.4.)
remove(OLD)
if (existsSync(DIST)) renameSync(DIST, OLD)
renameSync(NEXT, DIST)
remove(OLD)

console.log('\n✓ dist/ actualizado.')
