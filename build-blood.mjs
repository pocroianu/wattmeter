// Compile wattmeter Blood Web app to portable scalar WebAssembly (no SIMD128)
// so Binaryen wasm2js can translate it for strict-CSP browsers.
import { spawnSync, execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'

function lower(source) {
  const vec = '<16 x i8>'
  return source
    .replaceAll('+simd128,', '')
    .replace(/@llvm\.wasm\.(swizzle|(?:anytrue|alltrue|bitmask)\.v16i8)/g, '@scalar_$1')
    .replace(/^declare .* @scalar_(\w+).*$/gm, (_, op) => {
      if (op === 'swizzle') {
        let code = `define internal ${vec} @scalar_swizzle(${vec} %x, ${vec} %key) {\n`
        for (let i = 0; i < 16; i++)
          code += `
 %k${i} = extractelement <16 x i8> %key, i32 ${i}
 %ok${i} = icmp ult i8 %k${i}, 16
 %v${i} = extractelement <16 x i8> %x, i8 %k${i}
 %s${i} = select i1 %ok${i}, i8 %v${i}, i8 0
 %o${i} = insertelement <16 x i8> ${i ? '%o' + (i - 1) : 'poison'}, i8 %s${i}, i32 ${i}`
        return code + '\n ret <16 x i8> %o15\n}'
      }
      return `define internal i32 @scalar_${op}.v16i8(<16 x i8> %x) {
 %bits = icmp ${op === 'bitmask' ? 'slt' : 'ne'} <16 x i8> %x, zeroinitializer
 %mask = bitcast <16 x i1> %bits to i16
 ${op === 'bitmask' ? '%out = zext i16 %mask to i32' : '%test = icmp ' + (op === 'alltrue' ? 'eq i16 %mask, -1' : 'ne i16 %mask, 0') + '\n %out = zext i1 %test to i32'}
 ret i32 %out
}`
    })
}

const blood = process.env.BLOOD_NATIVE || path.resolve('../checks/current/bin/blood.exe')
const llvmBin = process.env.LLVM_WASM_BIN || path.resolve('../watt-lab/.build/bin')
mkdirSync('.native', { recursive: true })
const dir = mkdtempSync('.native/portable-')

try {
  execFileSync(blood, ['test', '--engine', 'vm'], { stdio: 'inherit' })
  execFileSync(
    blood,
    ['build', 'wattmeter.bw_call', '--target', 'wasm32-unknown-unknown', '--emit', 'cdylib', '--emit-ir', '-o', path.resolve(dir)],
    { stdio: 'inherit' },
  )
  const files = readdirSync(dir)
    .filter((f) => f.endsWith('.ll'))
    .map((f) => path.join(dir, f))
  for (const f of files) writeFileSync(f, lower(readFileSync(f, 'utf8')))
  const r = spawnSync(
    path.join(llvmBin, 'clang.exe'),
    [
      '--target=wasm32-unknown-unknown',
      '--no-wasm-opt',
      '-Oz',
      '-flto',
      '-mbulk-memory',
      '-mno-simd128',
      '-nostdlib',
      '-Wl,--no-entry,--export=bw_call,--export=blood_alloc,--export=blood_free,--export=__blood_last_trap_ptr,--export=__wasm_call_ctors,--export-memory,-z,stack-size=1048576',
      '-o',
      path.join(dir, 'wattmeter.wasm'),
      ...files,
    ],
    { encoding: 'utf8' },
  )
  if (r.error) throw r.error
  if (r.status !== 0) throw new Error(r.stderr)
  renameSync(path.join(dir, 'wattmeter.wasm'), 'wattmeter.wasm')
  console.log('Built wattmeter.wasm')
} finally {
  rmSync(dir, { recursive: true, force: true })
}
