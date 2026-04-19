import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// Папка с оригинальными ассетами
const VITYA = 'C:\\Users\\PC\\Desktop\\Victor'

// Маппинг: URL → оригинальный файл
const ASSET_MAP = {
  '/assets/hero-bg.webp':         path.join(VITYA, 'XXXL.webp'),
  '/assets/suv-lift.webp':        path.join(VITYA, 'XXXL (1).webp'),
  '/assets/underside.webp':       path.join(VITYA, 'XXXL (2).webp'),
  '/assets/fleet.webp':           path.join(VITYA, 'XXXL (3).webp'),
  '/assets/mercedes-neon.webp':   path.join(VITYA, 'XXXL (4).webp'),
  '/assets/dodge-engine.webp':    path.join(VITYA, 'XXXL (5).webp'),
  '/assets/bmw-lifts.webp':       path.join(VITYA, 'XXXL (6).webp'),
  '/assets/service-floor.webp':   path.join(VITYA, 'XXXL (7).webp'),
  '/assets/suspension.webp':      path.join(VITYA, 'XXXL (8).webp'),
  '/assets/team-range-rover.webp':path.join(VITYA, 'XXXL (9).webp'),
  '/assets/engine-bay.webp':      path.join(VITYA, 'XXXL (10).webp'),
  '/assets/brembo-caliper.webp':  path.join(VITYA, 'XXXL (11).webp'),
  '/assets/detailing.webp':       path.join(VITYA, 'XXXL (12).webp'),
  '/assets/hero-video.mp4':       path.join(VITYA, 'Коррекция_видео_без_голоса_и_лишнего.mp4'),
  '/assets/logo.png':             path.join(VITYA, 'логотип.png'),
  '/assets/viktor.png':           path.join(VITYA, 'Витя.png'),
  '/assets/kirill.png':           path.join(VITYA, 'Кирилл.png'),
}

const MIME = {
  '.webp': 'image/webp',
  '.mp4':  'video/mp4',
  '.jpg':  'image/jpeg',
  '.png':  'image/png',
}

// Плагин: раздаёт файлы из папки Витя в dev-режиме
function serveVityaAssets() {
  return {
    name: 'serve-vitya-assets',

    // Dev: кастомный middleware
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url.split('?')[0]
        const filePath = ASSET_MAP[url]
        if (filePath && fs.existsSync(filePath)) {
          const ext = path.extname(filePath)
          res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream')
          res.setHeader('Cache-Control', 'public, max-age=86400')
          fs.createReadStream(filePath).pipe(res)
          return
        }
        next()
      })
    },

    // Build: копируем файлы в dist/assets
    generateBundle() {
      const distAssets = path.resolve('dist', 'assets')
      if (!fs.existsSync(distAssets)) fs.mkdirSync(distAssets, { recursive: true })
      for (const [url, src] of Object.entries(ASSET_MAP)) {
        if (!fs.existsSync(src)) continue
        const name = path.basename(url)
        const dest = path.join(distAssets, name)
        fs.copyFileSync(src, dest)
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), serveVityaAssets()],
})
