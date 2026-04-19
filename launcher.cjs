// launcher.cjs - DUO Technics site launcher
// Opens browser automatically, then runs the HTTP server.
// Keep this window open while using the site.

const { execSync, spawn } = require('child_process')
const fs   = require('fs')
const path = require('path')
const os   = require('os')

const DIR  = __dirname
const DIST = path.join(DIR, 'dist')

// ── 1. Check dist folder ─────────────────────────────────────────
if (!fs.existsSync(path.join(DIST, 'index.html'))) {
  console.log('[building site, please wait ~15 sec...]')
  try {
    execSync(
      '"' + process.execPath + '" "' + path.join(DIR, 'node_modules/vite/bin/vite.js') + '" build',
      { cwd: DIR, stdio: 'inherit', timeout: 120000 }
    )
  } catch (e) {
    console.error('[ERROR] Build failed:', e.message)
    process.exit(1)
  }
}

// ── 2. Kill anything on port 3000 ────────────────────────────────
try {
  const lines = execSync('netstat -ano', { encoding: 'utf8', timeout: 5000 }).split('\n')
  lines.forEach(line => {
    if (line.includes(':3000 ') || line.includes(':3000\t')) {
      const pid = line.trim().split(/\s+/).pop()
      if (pid && /^\d+$/.test(pid) && pid !== '0') {
        try { execSync('taskkill /PID ' + pid + ' /F', { stdio: 'ignore' }) } catch {}
      }
    }
  })
} catch {}

// ── 3. Open browser after 2.5 seconds ────────────────────────────
setTimeout(function () {
  try {
    spawn('cmd.exe', ['/c', 'start', '', 'http://localhost:3000'],
          { detached: true, stdio: 'ignore' }).unref()
  } catch {}
}, 2500)

// ── 4. Start HTTP server (blocks until Ctrl+C) ───────────────────
// Inline server so we don't need a separate process

const http = require('http')

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.webp': 'image/webp',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.mp4':  'video/mp4',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
  '.woff2':'font/woff2',
  '.woff': 'font/woff',
  '.ttf':  'font/ttf',
  '.json': 'application/json',
}

function getPhoneIP() {
  const nets = os.networkInterfaces()
  let fallback = null
  for (const iface of Object.values(nets)) {
    for (const info of iface) {
      if (info.family !== 'IPv4' || info.internal) continue
      if (info.address.startsWith('192.168.')) return info.address
      if (!fallback) fallback = info.address
    }
  }
  return fallback || 'your-pc-ip'
}

const server = http.createServer(function (req, res) {
  let urlPath = req.url.split('?')[0]
  let filePath = path.join(DIST, urlPath)

  // Serve index.html for root and unknown routes (SPA fallback)
  if (urlPath === '/' || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST, 'index.html')
  }

  const ext   = path.extname(filePath).toLowerCase()
  const mime  = MIME[ext] || 'application/octet-stream'
  const cache = ext === '.html' ? 'no-cache' : 'public, max-age=3600'

  try {
    const data = fs.readFileSync(filePath)
    res.writeHead(200, { 'Content-Type': mime, 'Cache-Control': cache, 'Access-Control-Allow-Origin': '*' })
    res.end(data)
  } catch {
    res.writeHead(404)
    res.end('Not found')
  }
})

const PORT = 3000

server.listen(PORT, '0.0.0.0', function () {
  const ip = getPhoneIP()
  console.log('')
  console.log('  ================================================')
  console.log('   DUO Technics  -  site is running!')
  console.log('  ================================================')
  console.log('   PC      : http://localhost:' + PORT)
  console.log('   Phone   : http://' + ip + ':' + PORT)
  console.log('  ------------------------------------------------')
  console.log('   To open on phone: connect to the same Wi-Fi')
  console.log('   then open the Phone link above')
  console.log('  ================================================')
  console.log('   Press Ctrl+C to stop')
  console.log('')
})

server.on('error', function (e) {
  if (e.code === 'EADDRINUSE') {
    console.error('[!] Port ' + PORT + ' busy - close other Node processes and retry')
  } else {
    console.error('[!] Server error:', e.message)
  }
  process.exit(1)
})
