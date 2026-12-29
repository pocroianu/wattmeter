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
