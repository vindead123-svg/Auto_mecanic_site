const { execSync } = require('child_process')
const fs = require('fs')
try {
  const out = execSync(
    '"C:\\Program Files\\nodejs\\node.exe" node_modules/vite/bin/vite.js build',
    { cwd: 'C:\\Users\\PC\\Desktop\\Сайт вити', encoding: 'utf8', timeout: 90000, stdio: 'pipe' }
  )
  fs.writeFileSync('build_result.txt', 'BUILD OK:\n' + out, 'utf8')
} catch(e) {
  fs.writeFileSync('build_result.txt', 'BUILD ERROR:\nSTDOUT:\n' + (e.stdout || '') + '\nSTDERR:\n' + (e.stderr || '') + '\n' + e.message, 'utf8')
}
