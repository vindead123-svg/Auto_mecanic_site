// Запуск: node copy-assets.js  (в папке проекта)
const fs = require('fs')
const path = require('path')

const src = 'C:\\Users\\PC\\Desktop\\Витя'
const dst = path.join(__dirname, 'public', 'assets')

const files = {
  'XXXL.webp':      'hero-bg.webp',
  'XXXL (1).webp':  'suv-lift.webp',
  'XXXL (2).webp':  'underside.webp',
  'XXXL (3).webp':  'fleet.webp',
  'XXXL (4).webp':  'mercedes-neon.webp',
  'XXXL (5).webp':  'dodge-engine.webp',
  'XXXL (6).webp':  'bmw-lifts.webp',
  'XXXL (7).webp':  'service-floor.webp',
  'XXXL (8).webp':  'suspension.webp',
  'XXXL (9).webp':  'team-range-rover.webp',
  'XXXL (10).webp': 'engine-bay.webp',
  'XXXL (11).webp': 'brembo-caliper.webp',
  'XXXL (12).webp': 'detailing.webp',
  'Коррекция_видео_без_голоса_и_лишнего.mp4': 'hero-video.mp4',
}

fs.mkdirSync(dst, { recursive: true })
let ok = 0, fail = 0

for (const [from, to] of Object.entries(files)) {
  const s = path.join(src, from)
  const d = path.join(dst, to)
  try {
    fs.copyFileSync(s, d)
    console.log(`✓ ${to}`)
    ok++
  } catch (e) {
    console.error(`✗ ${from}: ${e.message}`)
    fail++
  }
}

console.log(`\nГотово: ${ok} скопировано, ${fail} ошибок`)
console.log('Теперь запустите: npm install && npm run dev')
