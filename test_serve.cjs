const { spawn } = require('child_process')
const fs = require('fs')
const http = require('http')

const NODE = 'C:\\Program Files\\nodejs\\node.exe'
const CWD  = 'C:\\Users\\PC\\Desktop\\Сайт вити'

const proc = spawn(NODE, ['serve.cjs'], { cwd: CWD, stdio: ['ignore','pipe','pipe'] })
let log = ''
proc.stdout.on('data', d => { log += d.toString(); fs.writeFileSync('serve_test.txt', log, 'utf8') })
proc.stderr.on('data', d => { log += 'ERR:'+d.toString() })

const check = (path, label) => new Promise(resolve => {
  http.get('http://localhost:3000' + path, res => {
    let len = 0
    res.on('data', d => len += d.length)
    res.on('end', () => { log += `\n${res.statusCode === 200 ? '[OK]' : '[ERR]'} ${label} → ${res.statusCode} (${len} bytes)`; resolve() })
  }).on('error', e => { log += `\n[ERR] ${label} → ${e.message}`; resolve() })
})

setTimeout(async () => {
  await check('/', 'HTML index')
  await check('/assets/index-By-56B1Z.css', 'CSS')
  await check('/assets/index-C4PzPUV7.js', 'JS bundle')
  await check('/assets/logo.png', 'Логотип')
  await check('/assets/viktor.png', 'Фото Виктора')
  await check('/assets/kirill.png', 'Фото Кирилла')
  await check('/assets/hero-bg.webp', 'Hero фон')
  await check('/assets/hero-video.mp4', 'Видео')
  fs.writeFileSync('serve_test.txt', log + '\n\n[Тест завершён]', 'utf8')
  proc.kill()
}, 2000)

setTimeout(() => proc.kill(), 15000)
