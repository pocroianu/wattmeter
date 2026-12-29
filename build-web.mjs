import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import binaryen from 'binaryen'

const dir = mkdtempSync(join(tmpdir(), 'wattmeter-'))
try {
  const wasm = join(dir, 'controls.wasm')
  const js = join(dir, 'controls.js')
  const blood = (...args) => execFileSync(process.env.BLOOD || 'blood', args, { stdio: 'inherit' })
  blood('check')
  blood('lint')
  blood('test', '--engine', 'vm')
  blood(
    'build',
    'wattmeter.update',
    '--emit',
    'cdylib',
    '--target',
    'wasm32-unknown-unknown',
    '--opt',
    'z',
    '-o',
    wasm,
  )

  // Keep the four public functions. No allocation or trap inspection API crosses this boundary.
  const bytes = readFileSync(wasm)
  const module = new WebAssembly.Module(bytes)
  if (WebAssembly.Module.imports(module).length) throw Error('Expected freestanding Wattmeter')
  const names = new Set(['energy', 'cost', 'view_value', 'update'])
  const core = binaryen.readBinary(bytes)
  for (const { name, kind } of WebAssembly.Module.exports(module)) {
    if (kind !== 'function' || !names.delete(name)) core.removeExport(name)
  }
  if (names.size) throw Error('Missing controls: ' + [...names])
  core.setFeatures(binaryen.Features.All)
  core.optimize()
  const optimized = core.emitBinary()
  core.dispose()
  writeFileSync(wasm, optimized)
  execFileSync(process.execPath, ['node_modules/binaryen/bin/wasm2js', wasm, '-O3', '-o', js], {
    stdio: 'inherit',
  })
  writeFileSync(
    'meter.js',
    readFileSync(js, 'utf8')
      .replace(/[ \t]+$/gm, '')
      .trim() + '\n',
  )
  writeFileSync('meter.wasm', optimized)
} finally {
  rmSync(dir, { recursive: true, force: true })
}
