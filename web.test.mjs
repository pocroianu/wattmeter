import * as generated from './meter.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const { instance } = await WebAssembly.instantiate(readFileSync('meter.wasm'))
const { energy, cost } = instance.exports
test('gaming PC at 1.30 RON/kWh', () => {
  const wh = energy(350, 4) + energy(45, 20)
  assert.equal(wh, 2300)
  assert.equal(cost(wh, 1300, 30), 8970)
  assert.equal(cost(wh, 1300, 365), 109135)
})
test('round to bani once per period', () => {
  assert.equal(cost(1, 500, 30), 2)
  assert.equal(cost(1, 500, 365), 18)
})
test('zero usage, free tariff and maximum values', () => {
  assert.equal(energy(2000, 0), 0)
  assert.equal(cost(48000, 0, 365), 0)
  assert.equal(cost(energy(2000, 24), 10000, 365), 17520000)
})

test('static JS matches Blood across the full daily hour range', () => {
  for (let h = 0; h <= 24; h++) {
    for (const watts of [0, 1, 45, 350, 2000]) {
      const wh = energy(watts, h)
      assert.equal(generated.energy(watts, h), wh)
      for (const rate of [0, 1, 500, 1300, 10000]) {
        for (const days of [30, 365]) {
          assert.equal(generated.cost(wh, rate, days), Number(cost(wh, rate, days)))
        }
      }
    }
  }
})

test('chart and billing selectors agree with the original formula', () => {
  for (const engine of [generated, instance.exports]) {
    for (let h = 0; h <= 24; h++)
      for (const off of [0, 1]) {
        for (const [load, idle, rate] of [
          [350, 45, 1300],
          [2000, 2000, 10000],
          [1, 1, 500],
          [45, 5, 0],
        ]) {
          const read = (key, index = 0) => engine.view_value(key, index, load, h, idle, rate, off)
          const busy = load * h
          const potential = idle * (24 - h)
          const wh = busy + (off ? 0 : potential)
          const bill = (energy, days) => Math.floor((energy * rate * days + 5000) / 10000)
          assert.equal(read(8), wh)
          assert.equal(read(9), bill(wh, 30))
          assert.equal(read(10), bill(wh, 365))
          assert.equal(read(11), bill(busy + potential, 30) - bill(busy, 30))
          for (let i = 0; i < 24; i++) {
            assert.equal(read(4, i), i < h ? load : off ? 0 : idle)
            assert.equal(read(5, i), Number(i >= h))
          }
        }
      }
  }
})
