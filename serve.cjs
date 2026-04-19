// serve.cjs - production HTTP server for DUO Technics
// Usage: node serve.cjs
const http = require('http')
const fs   = require('fs')
const path = require('path')
const os   = require('os')

const PORT = 3000
const DIST = path.join(__dirname, 'dist')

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

// Prefer 192.168.x.x (home WiFi/LAN) over virtual adapters
function getLocalIP() {
  const nets = os.networkInterfaces()
  let fallback = null
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family !== 'IPv4' || net.internal) continue
      if (net.address.startsWith('192.168.')) return net.address
      if (!fallback) fallback = net.address
    }
  }
  return fallback || 'localhost'
}

const server = http.createServer((req, res) => {
  let urlPath = req.url.split('?')[0]
  let filePath = path.join(DIST, urlPath)

  if (urlPath.endsWith('/') || urlPath === '') {
    filePath = path.join(DIST, 'index.html')
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST, 'index.html')
  }

  const ext   = path.extname(filePath).toLowerCase()
  const mime  = MIME[ext] || 'application/octet-stream'
  const cache = ext === '.html' ? 'no-cache' : 'public, max-age=3600'

  try {
    const data = fs.readFileSync(filePath)
    res.writeHead(200, {
      'Content-Type':  mime,
      'Cache-Control': cache,
      'Access-Control-Allow-Origin': '*',
    })
    res.end(data)
  } catch {
    res.writeHead(404)
    res.end('Not found')
  }
})

server.listen(PORT, '0.0.0.0', () => {
  const ip = getLocalIP()
  console.log('')
  console.log('  ==========================================')
  console.log('   DUO Technics - server started!')
  console.log('  ==========================================')
  console.log('   Computer : http://localhost:' + PORT)
  console.log('   Telefon  : http://' + ip + ':' + PORT)
  console.log('  ------------------------------------------')
  console.log('   Open the Telefon link on your phone')
  console.log('   (same Wi-Fi network required)')
  console.log('  ==========================================')
  console.log('   Ctrl+C to stop')
  console.log('')
})

server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') {
    console.error('[!] Port ' + PORT + ' is in use. Close other apps or change PORT in serve.cjs')
  } else {
    console.error('[!] Error: ' + e.message)
  }
  process.exit(1)
})
