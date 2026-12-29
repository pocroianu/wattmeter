import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync,mkdtempSync,readdirSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

const dir = mkdtempSync(join(tmpdir(),'wattmeter-'))
const run = (tool,...args)=>execFileSync(tool,args,{stdio:'inherit'})
const blood = process.env.BLOOD || 'blood'
run(blood,'check')
run(blood,'test','--engine','vm')
run(blood,'build','--target','wasm32-unknown-unknown','--emit','ir','-o',dir)

// Export only the two pure functions. The CLI's I/O and string runtime stay native.
const parts = ['declare void @llvm.trap()',
  'declare { i64, i1 } @llvm.umul.with.overflow.i64(i64,i64)',
  'declare { i64, i1 } @llvm.uadd.with.overflow.i64(i64,i64)']
for (const file of readdirSync(dir).filter(f=>f.endsWith('.ll'))) {
  const ir = readFileSync(join(dir,file),'utf8')
  for (const [body] of ir.matchAll(/^define internal fastcc noundef i64 @blood\$wattmeter_wattmeter\.(energy|cost)\$[^\n]*\n[\s\S]*?^}/gm)) {
    parts.push(body.replace(/internal fastcc noundef i64 @[^.]+\.(\w+)\$\w+/, 'i64 @$1')
      .replace(/ #\d+/g,'').replace(/, !prof !\d+/g,'')
      .replace(/call void @__blood_trap_integer_overflow_id\([^)]+\)/g,'call void @llvm.trap()'))
  }
}
if(parts.length !== 5) throw Error('Expected Blood 0.0.26 energy and cost IR')
const source = join(dir,'meter.ll')
writeFileSync(source,parts.join('\n'))
run('uvx','--from','ziglang==0.15.2','python','-m','ziglang','cc','-target','wasm32-freestanding',
  '-nostdlib','-Oz','-Wl,--no-entry','-Wl,--export=energy','-Wl,--export=cost','-Wl,--strip-all',source,'-o','meter.wasm')

// Narrow the browser ABI only. All products still use Blood's checked u64 math.
// At 2 kW, 24 hours, 10 RON/kWh and 365 days the largest result is 17,520,000 bani.
const numeric = parts.map(part=>part.replace(/define i64 @(energy|cost)/,'define internal i64 @wide_$1'))
for (const [name,args] of [['energy',['a','b']],['cost',['a','b','c']]]) {
  numeric.push('define i32 @'+name+'('+args.map(a=>'i32 %'+a).join(',')+') {',
    ...args.map(a=>'%wide'+a+' = zext i32 %'+a+' to i64'),
    '%result = call i64 @wide_'+name+'('+args.map(a=>'i64 %wide'+a).join(',')+')',
    '%out = trunc i64 %result to i32','ret i32 %out','}')
}
writeFileSync(source,numeric.join('\n'))
const target = join(dir,'browser.wasm')
run('uvx','--from','ziglang==0.15.2','python','-m','ziglang','cc','-target','wasm32-freestanding',
  '-nostdlib','-Oz','-Wl,-z,stack-size=65536','-Wl,--no-entry','-Wl,--export=energy','-Wl,--export=cost','-Wl,--strip-all',source,'-o',target)
run(process.execPath,'node_modules/binaryen/bin/wasm2js',target,'-O3','-o','meter.js')
