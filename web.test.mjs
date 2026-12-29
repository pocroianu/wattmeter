import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const {instance} = await WebAssembly.instantiate(readFileSync('meter.wasm'))
const {energy,cost} = instance.exports
test('gaming PC at 1.30 RON/kWh',()=>{
  const wh = energy(350n,4n)+energy(45n,20n)
  assert.equal(wh,2300n)
  assert.equal(cost(wh,1300n,30n),8970n)
  assert.equal(cost(wh,1300n,365n),109135n)
})
test('round to bani once per period',()=>{
  assert.equal(cost(1n,500n,30n),2n)
  assert.equal(cost(1n,500n,365n),18n)
})
test('zero usage, free tariff and maximum values',()=>{
  assert.equal(energy(2000n,0n),0n)
  assert.equal(cost(48000n,0n,365n),0n)
  assert.equal(cost(energy(2000n,24n),10000n,365n),17520000n)
})
