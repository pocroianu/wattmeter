import test from 'node:test'
import assert from 'node:assert/strict'
import {server} from './server.mjs'
test('web bridge and native calculation', async t=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  t.after(()=>server.close())
  const get = path=>fetch('http://127.0.0.1:'+server.address().port+path)
  for(const path of ['/','/app.js','/style.css']) assert.equal((await get(path)).status,200)
  const estimate = '/estimate?load=350&idle=45&hours=4&rate='
  assert.deepEqual(await (await get(estimate+'1300')).json(),{active:1400,rest:900,month:8970,year:109135})
  for(const invalid of ['-2','1.2','10001','3&rate=2','']) assert.equal((await get(estimate+invalid)).status,400)
  assert.equal((await get('/main.blood')).status,404)
})
