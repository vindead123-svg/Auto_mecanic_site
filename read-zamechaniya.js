const fs = require('fs')
const path = require('path')
const AdmZip = require('adm-zip') // try built-in first

// docx = zip with word/document.xml
try {
  const buf = fs.readFileSync('C:\\Users\\PC\\Desktop\\Замечания.docx')
  // Find PK signature (ZIP)
  // Use built-in zlib approach via manual ZIP parsing or just copy file

  // Simple approach: use the 'unzipper' if available, otherwise manual
  const { execSync } = require('child_process')

  // Try PowerShell inline
  const result = execSync(`powershell -Command "
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $zip = [System.IO.Compression.ZipFile]::OpenRead('C:\\\\Users\\\\PC\\\\Desktop\\\\Замечания.docx')
    $entry = $zip.Entries | Where-Object { $_.FullName -eq 'word/document.xml' }
    $reader = New-Object System.IO.StreamReader($entry.Open())
    $xml = $reader.ReadToEnd()
    $reader.Close(); $zip.Dispose()
    $text = $xml -replace '<[^>]+>', ' '
    $text = ($text -replace '\\\\s+', ' ').Trim()
    $text
  "`, { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 })

  fs.writeFileSync('zamechaniya_output.txt', result, 'utf8')
  console.log('OK - written to zamechaniya_output.txt')
  console.log(result.substring(0, 2000))
} catch (e) {
  console.error('Error:', e.message)

  // Fallback: try direct XML extraction
  try {
    const buf = fs.readFileSync('C:\\Users\\PC\\Desktop\\Замечания.docx')
    const str = buf.toString('binary')
    // Find word/document.xml between PK headers
    const start = str.indexOf('word/document.xml')
    if (start > -1) {
      console.log('Found document.xml marker at', start)
    }
  } catch(e2) {
    console.error('Fallback error:', e2.message)
  }
}
