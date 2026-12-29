import { build } from 'esbuild'
import { createHash } from 'node:crypto'
import { copyFileSync, renameSync, readFileSync, writeFileSync } from 'node:fs'

await build({
  entryPoints: ['app.js'], outdir: 'dist', bundle: true, minify: true,
  jsx: 'automatic', loader: { '.js': 'jsx', '.woff2': 'dataurl' },
  define: { 'process.env.NODE_ENV': '"production"' },
})
renameSync('dist/app.css', 'dist/style.css')
copyFileSync('meter.wasm', 'dist/meter.wasm')
let html = readFileSync('index.html', 'utf8')
for (const name of ['app.js', 'style.css']) {
  const hash = createHash('sha256').update(readFileSync('dist/'+name)).digest('hex').slice(0,12)
  html = html.replace('./'+name, './'+name+'?v='+hash)
}
writeFileSync('dist/index.html', html)
for (const font of ['newsreader','plus-jakarta-sans']) {
  copyFileSync('node_modules/@fontsource-variable/'+font+'/LICENSE', 'dist/'+font+'-license.txt')
}
