const { execSync, spawn } = require('child_process')
const fs = require('fs')
const path = require('path')

const NODE = 'C:\\Program Files\\nodejs\\node.exe'
const CWD  = 'C:\\Users\\PC\\Desktop\\Сайт вити'

console.log('[1/2] Собираю сайт...')
try {
  const out = execSync(`"${NODE}" node_modules/vite/bin/vite.js build`, {
    cwd: CWD, encoding: 'utf8', timeout: 120000, stdio: 'pipe'
  })
  console.log(out)
  console.log('[OK] Сборка завершена!')
} catch (e) {
  fs.writeFileSync(path.join(CWD, 'build_error.txt'),
    (e.stdout || '') + '\n' + (e.stderr || '') + '\n' + e.message, 'utf8')
  console.error('[ОШИБКА] Сборка упала. Смотрите build_error.txt')
  process.exit(1)
}

console.log('[2/2] Запускаю сервер...')
require(path.join(CWD, 'serve.cjs'))
