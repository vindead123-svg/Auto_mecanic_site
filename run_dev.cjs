const { spawn } = require('child_process')
const fs = require('fs')

const proc = spawn(
  'C:\\Program Files\\nodejs\\node.exe',
  ['node_modules/vite/bin/vite.js', '--port', '5173', '--host'],
  { cwd: 'C:\\Users\\PC\\Desktop\\Сайт вити', stdio: ['ignore', 'pipe', 'pipe'] }
)

let output = ''
proc.stdout.on('data', d => { output += d.toString(); fs.writeFileSync('dev_output.txt', output, 'utf8') })
proc.stderr.on('data', d => { output += 'ERR: ' + d.toString(); fs.writeFileSync('dev_output.txt', output, 'utf8') })

setTimeout(() => { proc.kill(); fs.writeFileSync('dev_output.txt', output + '\n[stopped after 8s]', 'utf8') }, 8000)
