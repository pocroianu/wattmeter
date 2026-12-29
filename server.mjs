import http from 'node:http'
import { execFile } from 'node:child_process'
import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const exe = fileURLToPath(new URL('wattmeter.exe', import.meta.url))
const pages = new Map(['index.html','app.js','style.css','meter.wasm'].map((name,i) => [
  i ? '/'+name : '/', [readFileSync(new URL('dist/'+name, import.meta.url)), ['text/html','text/javascript','text/css','application/wasm'][i]]
]))
const dist = new URL('dist/', import.meta.url)
for (const name of readdirSync(dist).filter(name => name.endsWith('.woff2'))) {
  pages.set('/'+name, [readFileSync(new URL(name, dist)), 'font/woff2'])
}
let running = 0
export const server = http.createServer((req,res) => {
  function send(status,body,type='text/plain') {
    res.writeHead(status, {'Content-Type': type+'; charset=utf-8','Cache-Control':'no-store',
      'Content-Security-Policy':"default-src 'self'; img-src 'self' data:; font-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'wasm-unsafe-eval'; frame-ancestors 'none'; base-uri 'none'",
      'X-Content-Type-Options':'nosniff'})
    res.end(body)
  }
  if (req.headers.host !== '127.0.0.1:'+req.socket.localPort) return send(403,'Local access only')
  if (req.method !== 'GET') return send(405,'GET only')
  const [path,query] = req.url.split('?')
  if (pages.has(path)) return send(200,...pages.get(path))
  if (path !== '/estimate') return send(404,'Not found')
  const params = new URLSearchParams(query)
  const args = ['load','idle','hours','rate'].map(k=>params.get(k))
  if (params.size !== 4 || args.some((v,i)=>!/^\d{1,5}$/.test(v) || +v > [2000,2000,24,10000][i]))
    return send(400,'Invalid inputs')
  if (running >= 8) return send(503,'Busy')
  running++
  execFile(exe,args,{timeout:3000,windowsHide:true},(err,out)=>{
    running--
    if (err || !/^\d+ \d+ \d+ \d+$/.test(out.trim())) return send(500,'Check the Blood build')
    const [active,rest,month,year] = out.trim().split(' ').map(Number)
    send(200,JSON.stringify({active,rest,month,year}),'application/json')
  })
})
if (import.meta.main) server.listen(4187,'127.0.0.1',()=>console.log('Wattmeter at http://127.0.0.1:4187/'))
