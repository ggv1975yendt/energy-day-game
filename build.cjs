const fs = require('node:fs')
let html = fs.readFileSync('src/game.html', 'utf8')
for (const [key, file] of [['START_IMG', 'start'], ['END_IMG', 'finish']]) {
  const data = fs.readFileSync('src/' + file + '.png').toString('base64')
  html = html.replace(key, 'data:image/png;base64,' + data)
}
fs.writeFileSync('index.html', html)
