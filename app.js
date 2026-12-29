const byId = id => document.getElementById(id)
const profiles = [[45,5,8],[110,25,8],[350,45,4]]
const buttons = [...document.querySelectorAll('#profiles button')]
const units = ['W','W','h']
const fields = ['Active power','Idle power','Active hours per day'].map((name,i)=>{
  const div = document.createElement('div')
  div.className = 'field'
  div.innerHTML = '<label for="r'+i+'">'+name+'</label><span><input type="number" required> '+units[i]+'</span><input type="range" id="r'+i+'">'
  byId('controls').append(div)
  const [num,slider] = div.querySelectorAll('input')
  num.setAttribute('aria-label', name+' in '+units[i])
  for (const input of [num,slider]) {
    input.min = 0
    input.max = i===2 ? 24 : 2000
    input.step = 1
    input.oninput = () => {
      if (input.validity.valid) set(input.valueAsNumber)
      update()
    }
  }
  function set(value) {
    slider.value = num.value = value
    slider.setAttribute('aria-valuetext',value+' '+units[i])
    slider.style.setProperty('--fill',100*value/slider.max+'%')
  }
  return {num,set}
})
const bars = Array.from({length:24},()=>byId('chart').appendChild(document.createElement('b')))
const fmt = new Intl.NumberFormat('en-GB',{minimumFractionDigits:2,maximumFractionDigits:2})
const kwh = wh => (wh/1000).toLocaleString('en-GB',{maximumFractionDigits:3})+' kWh'
let meter
function update() {
  const [load,idle,hours] = fields.map(f=>f.num.valueAsNumber)
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',profiles[i].join() === [load,idle,hours].join()))
  const price = byId('price')
  if (!price.validity.valid || fields.some(f=>!f.num.validity.valid)) {
    return clear('Enter valid values in each field.')
  }
  if (!meter) return
  const rate = BigInt(Math.round(price.valueAsNumber*1000))
  const active = meter.energy(BigInt(load),BigInt(hours))
  const rest = meter.energy(BigInt(idle),BigInt(24-hours))
  const data = {
    active: Number(active), rest: Number(rest),
    month: Number(meter.cost(active+rest,rate,30n)),
    year: Number(meter.cost(active+rest,rate,365n))
  }
  byId('month').textContent = fmt.format(data.month/100)
  byId('annual').textContent = fmt.format(data.year/100)+' RON per year (365 days)'
  byId('busy').textContent = hours+' h / '+kwh(data.active)
  byId('rest').textContent = (24-hours)+' h / '+kwh(data.rest)
  byId('energy').textContent = kwh(data.active+data.rest)
  const peak = Math.max(hours ? load : 0,hours<24 ? idle : 0,1)
  bars.forEach((bar,i)=>{
    bar.className = i<hours ? 'on' : ''
    bar.style.height = 100*(i<hours ? load : idle)/peak+'%'
  })
}
function clear(message) {
  for (const id of ['month','busy','rest','energy']) byId(id).textContent = '—'
  byId('annual').textContent = message
  bars.forEach(b=>b.style.height='0')
}
function select(i) {
  fields.forEach((f,j)=>f.set(profiles[i][j]))
  update()
}
buttons.forEach((b,i)=>b.onclick=()=>select(i))
byId('price').oninput=update
byId('reset').onclick=()=>{byId('price').value='1.30';select(2)}
select(2)
fetch('./meter.wasm')
  .then(response => response.arrayBuffer())
  .then(bytes => WebAssembly.instantiate(bytes))
  .then(({instance}) => {
    meter = instance.exports
    update()
  })
  .catch(() => clear('Could not load the calculator. Reload the page to retry.'))
