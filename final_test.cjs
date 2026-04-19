const { spawn } = require('child_process')
const fs = require('fs')
const http = require('http')

const NODE = 'C:\\Program Files\\nodejs\\node.exe'
const CWD  = 'C:\\Users\\PC\\Desktop\\Сайт вити'

const proc = spawn(NODE, ['serve.cjs'], { cwd: CWD, stdio: ['ignore','pipe','pipe'] })
let log = ''
proc.stdout.on('data', d => { log += d.toString() })
proc.stderr.on('data', d => { log += 'ERR:' + d.toString() })

setTimeout(() => {
  const checks = ['/', '/assets/logo.png', '/assets/viktor.png', '/assets/index-C4PzPUV7.js']
  let done = 0
  let results = ''
  checks.forEach(p => {
    http.get('http://localhost:3000' + p, res => {
      let n = 0; res.on('data', d => n += d.length); res.on('end', () => {
        results += (res.statusCode === 200 ? '[OK]' : '[FAIL]') + ' ' + p + ' (' + n + 'b)\n'
        if (++done === checks.length) {
          fs.writeFileSync('final_result.txt', log + '\n' + results, 'utf8')
          proc.kill()
        }
      })
    }).on('error', e => { results += '[ERR] ' + p + ' ' + e.message + '\n'; if (++done === checks.length) { proc.kill(); fs.writeFileSync('final_result.txt', log+'\n'+results, 'utf8') } })
  })
}, 2500)

setTimeout(() => proc.kill(), 12000)
