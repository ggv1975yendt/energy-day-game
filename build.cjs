const fs = require('node:fs')
let html = fs.readFileSync('src/game.html', 'utf8')
for (const [key, file] of [['START_IMG', 'start'], ['END_IMG', 'finish']]) {
  const data = fs.readFileSync('src/' + file + '.png').toString('base64')
  html = html.replace(key, 'data:image/png;base64,' + data)
}
fs.writeFileSync('index.html', html)
const tree = fs.readFileSync('src/tree.html', 'utf8')
const square = fs.readFileSync('src/square.png').toString('base64')
fs.writeFileSync('tree.html', tree.replace('SQUARE_IMG', square))
