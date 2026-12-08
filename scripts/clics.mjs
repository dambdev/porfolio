#!/usr/bin/env node
// Resumen de los clics contados en damb.dev (src/scripts/track.js): qué proyectos y enlaces se
// abren. Lee los registros de nginx del servidor (también los .gz rotados), sin bots ni las
// pruebas con Chromium sin pantalla, y cuenta clics y visitantes distintos (por IP y día; las
// IP no se muestran).
//
// Uso (como root, en el servidor):   node scripts/clics.mjs [días]      (30 por defecto)

import { createReadStream, readdirSync } from 'node:fs'
import { createInterface } from 'node:readline'
import { createGunzip } from 'node:zlib'
import process from 'node:process'

const DIR = '/var/log/nginx'
const days = Number(process.argv[2]) || 30
const since = Date.now() - days * 864e5
const BOTS = /bot|crawl|spider|slurp|headless|lighthouse|curl|wget|python|preview/i
const MONTHS = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 }

// [08/Dec/2026:05:35:01 +0100] "HEAD /clic/?q=ver%3Atalleres-primocar HTTP/2.0" 200 0 "ref" "agente" "ip-real"
const LINE = /\[(\d+)\/(\w+)\/(\d+):(\d+):(\d+):(\d+) ([+-]\d{4})\] "(?:HEAD|GET) \/clic\/\?q=([^ "]+) [^"]*" \d+ \d+ "[^"]*" "([^"]*)" "([^"]*)"/

const files = readdirSync(DIR).filter(name => /^damb\.dev\.access\.log(\.\d+(\.gz)?)?$/.test(name))
const counts = new Map()

for (const name of files) {
  const raw = createReadStream(`${DIR}/${name}`)
  const lines = createInterface({ input: name.endsWith('.gz') ? raw.pipe(createGunzip()) : raw })
  for await (const line of lines) {
    if (!line.includes('/clic/?q=')) continue
    const m = LINE.exec(line)
    if (!m) continue
    const [, d, mon, y, hh, mm, ss, tz, query, agent, realIp] = m
    const offset = (Number(tz.slice(0, 3)) * 60 + Math.sign(Number(tz)) * Number(tz.slice(3))) * 6e4
    const time = Date.UTC(Number(y), MONTHS[mon], Number(d), Number(hh), Number(mm), Number(ss)) - offset
    if (time < since || BOTS.test(agent)) continue
    const what = decodeURIComponent(query).slice(0, 80)
    // Las comprobaciones a mano al desplegar (q=prueba:…) no cuentan
    if (what.startsWith('prueba:')) continue
    const entry = counts.get(what) ?? { clicks: 0, people: new Set() }
    entry.clicks++
    entry.people.add(`${realIp || 'sin-ip'}|${new Date(time).toISOString().slice(0, 10)}`)
    counts.set(what, entry)
  }
}

const rows = [...counts].sort((a, b) => b[1].clicks - a[1].clicks)
console.log(`Clics en damb.dev, últimos ${days} días (sin bots):\n`)
if (!rows.length) console.log('  Todavía ninguno.')
for (const [what, { clicks, people }] of rows) {
  const [action, where] = what.split(':')
  console.log(`  ${action.padEnd(10)} ${String(where ?? '').padEnd(26)} ${String(clicks).padStart(4)} clics · ${people.size} visitantes`)
}
