import { build } from 'esbuild'
import { createHash } from 'node:crypto'
import { copyFileSync, renameSync, readFileSync, writeFileSync } from 'node:fs'

await build({
  entryPoints: ['app.js'], outdir: 'dist', bundle: true, minify: true,
  loader: { '.woff2': 'file' },

})
renameSync('dist/app.css', 'dist/style.css')
copyFileSync('node_modules/@pocroianu/blood-ui/UI-LICENSE','dist/UI-LICENSE.txt')
copyFileSync('node_modules/@pocroianu/ui/LICENSE','dist/pocroianu-ui-license.txt')
copyFileSync('meter.wasm', 'dist/meter.wasm')
let html = readFileSync('index.html', 'utf8')
for (const name of ['app.js', 'style.css']) {
  const hash = createHash('sha256').update(readFileSync('dist/'+name)).digest('hex').slice(0,12)
  html = html.replace('./'+name, './'+name+'?v='+hash)
}
writeFileSync('dist/index.html', html)
copyFileSync('node_modules/@fontsource-variable/archivo/LICENSE', 'dist/archivo-license.txt')
