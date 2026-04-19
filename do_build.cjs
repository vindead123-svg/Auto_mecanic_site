const { execSync } = require('child_process')
const fs = require('fs')
const NODE = 'C:\\Program Files\\nodejs\\node.exe'
const CWD  = 'C:\\Users\\PC\\Desktop\\Сайт вити'
try {
  const out = execSync(`"${NODE}" node_modules/vite/bin/vite.js build`, {
    cwd: CWD, encoding: 'utf8', timeout: 120000, stdio: 'pipe'
  })
  fs.writeFileSync('build_ok.txt', out, 'utf8')
} catch(e) {
  fs.writeFileSync('build_ok.txt', 'ERROR:\n' + (e.stdout||'') + '\n' + (e.stderr||'') + '\n' + e.message, 'utf8')
}
