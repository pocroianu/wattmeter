import { build } from 'esbuild'
import { copyFileSync, renameSync } from 'node:fs'

await build({
  entryPoints: ['app.js'], outdir: 'dist', bundle: true, minify: true,
  jsx: 'automatic', loader: { '.js': 'jsx', '.woff2': 'dataurl' },
  define: { 'process.env.NODE_ENV': '"production"' },
})
renameSync('dist/app.css', 'dist/style.css')
for (const name of ['index.html', 'meter.wasm']) copyFileSync(name, 'dist/'+name)
for (const font of ['newsreader','plus-jakarta-sans']) {
  copyFileSync('node_modules/@fontsource-variable/'+font+'/LICENSE', 'dist/'+font+'-license.txt')
}
