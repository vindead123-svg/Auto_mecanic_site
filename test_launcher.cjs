// Tests the launcher logic without opening a browser
const { execSync, spawn } = require('child_process')
const fs   = require('fs')
const path = require('path')
const http = require('http')

const DIR  = 'C:\\Users\\PC\\Desktop\\Сайт вити'
const DIST = path.join(DIR, 'dist')
const LOG  = path.join(DIR, 'test_result.txt')

let out = ''
const log = s => { out += s + '\n'; fs.writeFileSync(LOG, out, 'utf8') }

// Check 1: dist exists
log('[1] dist/index.html: ' + (fs.existsSync(path.join(DIST, 'index.html')) ? 'EXISTS' : 'MISSING'))
log('[2] dist/assets/logo.png: ' + (fs.existsSync(path.join(DIST, 'assets/logo.png')) ? 'EXISTS' : 'MISSING'))
log('[3] dist/assets/viktor.png: ' + (fs.existsSync(path.join(DIST, 'assets/viktor.png')) ? 'EXISTS' : 'MISSING'))
log('[4] dist/assets/hero-video.mp4: ' + (fs.existsSync(path.join(DIST, 'assets/hero-video.mp4')) ? 'EXISTS' : 'MISSING'))
log('[5] launcher.cjs: ' + (fs.existsSync(path.join(DIR, 'launcher.cjs')) ? 'EXISTS' : 'MISSING'))

// Check 2: start server and test
const node = process.execPath
const proc = spawn(node, [path.join(DIR, 'launcher.cjs')], {
  cwd: DIR, stdio: ['ignore', 'pipe', 'pipe'],
  env: Object.assign({}, process.env, { NO_BROWSER: '1' })
})
let serverOut = ''
proc.stdout.on('data', d => { serverOut += d.toString(); fs.writeFileSync(LOG, out + '\nSERVER:\n' + serverOut, 'utf8') })
proc.stderr.on('data', d => { serverOut += 'ERR:' + d.toString() })

setTimeout(() => {
  const urls = ['/', '/assets/index-C4PzPUV7.js', '/assets/logo.png', '/assets/viktor.png', '/assets/kirill.png', '/assets/hero-video.mp4']
  let done = 0
  let checks = ''
  urls.forEach(u => {
    http.get('http://localhost:3000' + u, res => {
      let n = 0; res.on('data', d => n += d.length); res.on('end', () => {
        checks += (res.statusCode === 200 ? '[OK]' : '[FAIL ' + res.statusCode + ']') + ' ' + u + ' (' + (n/1024).toFixed(1) + ' KB)\n'
        if (++done === urls.length) finish()
      })
    }).on('error', e => { checks += '[NET ERR] ' + u + ': ' + e.message + '\n'; if (++done === urls.length) finish() })
  })
  function finish() {
    fs.writeFileSync(LOG, out + '\nSERVER OUTPUT:\n' + serverOut + '\nHTTP CHECKS:\n' + checks, 'utf8')
    proc.kill()
  }
}, 3000)

setTimeout(() => proc.kill(), 12000)
