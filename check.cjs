// Simple syntax check - runs with: node check.cjs
const fs = require('fs')
const path = require('path')

const files = [
  'src/utils/constants.js',
  'src/App.jsx',
  'src/main.jsx',
  'src/components/layout/Navbar.jsx',
  'src/components/layout/Footer.jsx',
  'src/components/layout/StickyButton.jsx',
  'src/components/modals/BookingModal.jsx',
  'src/components/modals/ServiceModal.jsx',
  'src/components/sections/Hero.jsx',
  'src/components/sections/Services.jsx',
  'src/components/sections/Technology.jsx',
  'src/components/sections/Team.jsx',
  'src/components/sections/Guarantees.jsx',
  'src/components/sections/Reviews.jsx',
  'src/components/sections/Location.jsx',
]

let results = []

for (const f of files) {
  const full = path.join(__dirname, f)
  if (!fs.existsSync(full)) {
    results.push(`MISSING: ${f}`)
    continue
  }
  const content = fs.readFileSync(full, 'utf8')

  // Count braces and brackets
  let curly = 0, round = 0, square = 0
  let inString = false, stringChar = ''
  for (let i = 0; i < content.length; i++) {
    const c = content[i]
    if (inString) {
      if (c === stringChar && content[i-1] !== '\\') inString = false
      continue
    }
    if (c === '"' || c === "'" || c === '`') { inString = true; stringChar = c; continue }
    if (c === '{') curly++
    else if (c === '}') curly--
    else if (c === '(') round++
    else if (c === ')') round--
    else if (c === '[') square++
    else if (c === ']') square--
  }

  const issues = []
  if (curly !== 0) issues.push(`unbalanced {} (${curly > 0 ? '+' : ''}${curly})`)
  if (round !== 0) issues.push(`unbalanced () (${round > 0 ? '+' : ''}${round})`)
  if (square !== 0) issues.push(`unbalanced [] (${square > 0 ? '+' : ''}${square})`)

  if (issues.length > 0) {
    results.push(`ERROR in ${f}: ${issues.join(', ')}`)
  } else {
    results.push(`OK: ${f} (${content.split('\n').length} lines)`)
  }
}

const output = results.join('\n')
console.log(output)
fs.writeFileSync(path.join(__dirname, 'check_result.txt'), output, 'utf8')
