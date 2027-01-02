import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const { instance } = await WebAssembly.instantiate(readFileSync('wattmeter.wasm'))
const wasmCall = instance.exports.bw_call

mkdirSync('.native', { recursive: true })
execFileSync(process.execPath, [
  'node_modules/binaryen/bin/wasm2js',
  'wattmeter.wasm',
  '--all-features',
  '-O2',
  '-o',
  '.native/test-translated.js',
])
let js = readFileSync('.native/test-translated.js', 'utf8')
js = js.replace(/import \* as env from 'env';/, 'let high=0; const env={setTempRet0(n){high=n}};')
js = js.replace(
  /export var bw_call = retasmFunc\.bw_call;/,
  `export function bw_call(op,h,arg,ip,len,optr,cap){
    const low=retasmFunc.bw_call(op,Number(h&0xffffffffn),Number(h>>32n),arg,ip,len,optr,cap);
    return (BigInt(high)<<32n)|BigInt(low>>>0);
  }`,
)
writeFileSync('.native/test-translated.js', js)
const generated = await import(pathToFileURL('.native/test-translated.js').href)
const jsCall = generated.bw_call

const energy = (call, watts, hours) => Number(call(65533, BigInt(watts), hours, 0, 0, 0, 0))
const cost = (call, wh, rate, days) => Number(call(65532, BigInt(wh), (days << 16) | rate, 0, 0, 0, 0))

test('gaming PC at 1.30 RON/kWh', () => {
  const wh = energy(wasmCall, 350, 4) + energy(wasmCall, 45, 20)
  assert.equal(wh, 2300)
  assert.equal(cost(wasmCall, wh, 1300, 30), 8970)
  assert.equal(cost(wasmCall, wh, 1300, 365), 109135)
})

test('round to bani once per period', () => {
  assert.equal(cost(wasmCall, 1, 500, 30), 2)
  assert.equal(cost(wasmCall, 1, 500, 365), 18)
})

test('zero usage, free tariff and maximum values', () => {
  assert.equal(energy(wasmCall, 2000, 0), 0)
  assert.equal(cost(wasmCall, 48000, 0, 365), 0)
  assert.equal(cost(wasmCall, energy(wasmCall, 2000, 24), 10000, 365), 17520000)
})

test('static JS matches Blood Web Wasm across the full daily hour range', () => {
  for (let h = 0; h <= 24; h++) {
    for (const watts of [0, 1, 45, 350, 2000]) {
      const wh = energy(wasmCall, watts, h)
      assert.equal(energy(jsCall, watts, h), wh)
      for (const rate of [0, 1, 500, 1300, 10000]) {
        for (const days of [30, 365]) {
          assert.equal(cost(jsCall, wh, rate, days), cost(wasmCall, wh, rate, days))
        }
      }
    }
  }
})
