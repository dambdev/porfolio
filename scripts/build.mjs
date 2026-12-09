#!/usr/bin/env node
// `pnpm build` sin dejar damb.dev caída. nginx sirve dist/ tal cual y `astro build` vacía su
// carpeta de salida nada más empezar: compilando directamente en dist/, la web daba 404 mientras
// duraba el build y, si fallaba, se quedaba vacía o a medias. Ahora se compila en .dist-next/,
// se le ponen los marcadores de nonce de la CSP (solo si existe el script de nginx, o sea, en el
// servidor) y solo entonces se cambia por dist/. Si algo falla, dist/ no se toca.
//
// Uso: pnpm build    (los argumentos de más pasan a astro build: pnpm build --verbose)

import { spawnSync } from 'node:child_process'
import { existsSync, renameSync, rmSync } from 'node:fs'
import { basename, resolve } from 'node:path'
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

remove(NEXT)
run(ASTRO, ['build', '--outDir', NEXT, ...process.argv.slice(2)])
if (existsSync(NONCES)) run('bash', [NONCES, NEXT])

// Dos renombrados seguidos en el mismo disco: dist/ falta unos microsegundos, no lo que tarda
// el build. (Un cambio atómico de verdad necesita mv --exchange, de coreutils 9.5; el
// servidor tiene la 9.4.)
remove(OLD)
if (existsSync(DIST)) renameSync(DIST, OLD)
renameSync(NEXT, DIST)
remove(OLD)

console.log('\n✓ dist/ actualizado.')
