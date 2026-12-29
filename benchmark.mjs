import {readFileSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import * as generated from './meter.js'
const wasm = (await WebAssembly.instantiate(readFileSync('meter.wasm'))).instance.exports
const plain = {
  energy: (w,h)=>w*h,
  cost: (wh,rate,days)=>Math.floor((wh*rate*days+5000)/10000)
}
const implementations = [plain,generated,wasm]
const inputs = Array.from({length:4096},(_,i)=>[i%2001,i%25,i*31%10001,i%2?30:365])
function run(engine,rows) {
  const {energy,cost}=engine
  let sum = 0
  const start = performance.now()
  for(let n=0;n<100;n++) for(let i=0;i<rows.length;i++){
    const row=rows[i]
    sum+=Number(cost(energy(row[0],row[1]),row[2],row[3]))
  }
  return {sum,ms:performance.now()-start}
}
const big = inputs.map(row=>row.map(BigInt))
const results=[[],[],[]]
const expected=run(plain,inputs).sum
for(let round=0;round<18;round++) for(let j=0;j<3;j++){
  const i=(round+j)%3
  const r=run(implementations[i],i===2?big:inputs)
  assert.equal(r.sum,expected)
  if(round>=3) results[i].push(r.ms)
}
console.log(process.version,'409600 energy + cost pairs, median ms, JS / Blood JS / Blood Wasm',results.map(times=>times.sort((a,b)=>a-b)[7]))
