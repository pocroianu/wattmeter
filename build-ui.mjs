import { build } from 'esbuild'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { copyFileSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'

mkdirSync('dist', { recursive: true })
mkdirSync('.native', { recursive: true })

// Translate portable scalar Blood Web Wasm to strict-CSP static JS via Binaryen wasm2js.
execFileSync(process.execPath, [
  'node_modules/binaryen/bin/wasm2js',
  'wattmeter.wasm',
  '--all-features',
  '-O2',
  '-o',
  '.native/translated.js',
])

function replace(source, pattern, replacement) {
  if (!pattern.test(source)) throw new Error('Review the updated Blood Web/Binaryen ABI: ' + pattern)
  return source.replace(pattern, typeof replacement === 'function' ? replacement : () => replacement)
}

let translated = readFileSync('.native/translated.js', 'utf8')
translated = replace(
  translated,
  /import \* as env from 'env';/,
  'let high=0; const env={setTempRet0(n){high=n}};',
)
translated = replace(
  translated,
  /export var bw_call = retasmFunc\.bw_call;/,
  `export function bw_call(op,h,arg,ip,len,optr,cap){
    const low=retasmFunc.bw_call(op,Number(h&0xffffffffn),Number(h>>32n),arg,ip,len,optr,cap);
    return (BigInt(high)<<32n)|BigInt(low>>>0);
  }`,
)
writeFileSync('.native/translated.js', translated)

// Bundle CSS (@pocroianu/ui + @pocroianu/blood-ui/controls.css + app style.css + Archivo font).
await build({
  stdin: {
    contents: `
      @import "@pocroianu/ui/styles.css";
      @import "@pocroianu/blood-ui/controls.css";
      @import "./style.css";
    `,
    resolveDir: process.cwd(),
    loader: 'css',
  },
  outfile: 'dist/style.css',
  bundle: true,
  minify: true,
  loader: { '.woff2': 'file' },
})

// Bundle the translated Blood Web module and patch the Blood Web prod boot host
// to instantiate it directly so strict CSP (script-src 'self', no wasm-unsafe-eval) works with zero .wasm fetches.
const translatedOut = await build({
  entryPoints: ['.native/translated.js'],
  format: 'esm',
  outfile: 'dist/wattmeter-blood.js',
  bundle: true,
  minify: true,
})
void translatedOut

const bootRaw = readFileSync('vendor/blood-boot-prod.min.js', 'utf8')
const bootPatched = replace(
  bootRaw,
  /async function xt\(e,i=\{\}\)\{.*?return nn\(E\)\}/,
  `async function xt(){
    const E = await import("./wattmeter-blood.js");
    if (typeof E.__wasm_call_ctors === "function") E.__wasm_call_ctors();
    if (typeof E.bw_call !== "function") throw Error("blood-web: missing bw_call export");
    return nn(E);
  }`,
)

await build({
  stdin: {
    contents: bootPatched,
    resolveDir: 'vendor',
  },
  format: 'esm',
  outfile: 'dist/app.js',
  bundle: true,
  external: ['./wattmeter-blood.js', './blood-net.min.js', './blood-motion.min.js'],
  minify: true,
})

copyFileSync('vendor/blood-theme.min.js', 'dist/blood-theme.min.js')
copyFileSync('vendor/blood-web-LICENSE', 'dist/blood-web-LICENSE.txt')
copyFileSync('node_modules/@pocroianu/blood-ui/UI-LICENSE', 'dist/UI-LICENSE.txt')
copyFileSync('node_modules/@pocroianu/ui/LICENSE', 'dist/pocroianu-ui-license.txt')
copyFileSync('node_modules/@fontsource-variable/archivo/LICENSE', 'dist/archivo-license.txt')

let html = readFileSync('index.html', 'utf8')
for (const name of ['app.js', 'style.css', 'blood-theme.min.js']) {
  const hash = createHash('sha256').update(readFileSync('dist/' + name)).digest('hex').slice(0, 12)
  html = html.replace('./' + name, './' + name + '?v=' + hash)
}
writeFileSync('dist/index.html', html)
