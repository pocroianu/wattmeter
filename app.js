import {slider, switchControl, barChart} from '@pocroianu/blood-ui'
import {energy, cost} from './meter.js'
import '@pocroianu/blood-ui/styles.css'
import './style.css'

const byId = id => document.getElementById(id)
const profiles = {
  Laptop: {load:45, idle:5, hours:8},
  'Office PC': {load:110, idle:25, hours:8},
  'Gaming PC': {load:350, idle:45, hours:4},
}
const defaults = {...profiles['Gaming PC'], rate:1300, off:false}
const state = {...defaults}
const prices = new Intl.NumberFormat('en-GB',{minimumFractionDigits:2,maximumFractionDigits:2})
const money = bani => prices.format(bani/100)
const units = new Intl.NumberFormat('en-GB',{maximumFractionDigits:3})
const kwh = wh => units.format(wh/1000)+' kWh'
const modes = document.querySelectorAll('[data-mode]')
function theme(mode) {
  byId('root').dataset.theme = mode
  for (const button of modes) button.setAttribute('aria-pressed',button.dataset.mode===mode)
}
for (const button of modes) button.onclick = () => {
  theme(button.dataset.mode)
  try { localStorage.setItem('wattmeter-theme',button.dataset.mode) } catch {}
}
theme('system')
try { theme(localStorage.getItem('wattmeter-theme') || 'system') } catch {}

function text(id,value) {
  const el = byId(id)
  if (el.textContent !== value) el.textContent = value
}
const fields = {}
for (const root of document.querySelectorAll('[data-key]')) {
  const key = root.dataset.key
  fields[key] = slider(root,value=>update({[key]:value}))
}
const setOff = switchControl(byId('off'),off=>update({off}))
const chart = barChart(byId('chart'),24)
const radios = document.querySelectorAll('[name=profile]')
for (const radio of radios) radio.onchange = () => update(profiles[radio.value])
byId('reset').onclick = () => update(defaults)

function update(patch) {
  Object.assign(state,patch)
  for (const key of Object.keys(patch)) fields[key]?.(state[key])
  if (patch === defaults) setOff(false)
  const {hours,load,idle,off,rate} = state
  for (const radio of radios) {
    radio.checked = Object.entries(profiles[radio.value]).every(([k,v])=>state[k]===v)
  }
  document.querySelector('.computer').classList.toggle('portable',radios[0].checked)
  const active = energy(load,hours)
  const potential = energy(idle,24-hours)
  const rest = off ? 0 : potential
  const saving = cost(active+potential,rate,30)-cost(active,rate,30)
  text('hint',off ? 'Uses 0 W outside active hours.' : 'The PC stays idle for the remaining hours.')
  text('amount',money(cost(active+rest,rate,30)))
  text('annual',money(cost(active+rest,rate,365)))
  text('daily',kwh(active+rest))
  text('active-label','Active for '+hours+' h')
  text('idle-label',(off?'Off':'Idle')+' for '+(24-hours)+' h')
  text('active-energy',kwh(active))
  text('idle-energy',kwh(rest))
  const watts = Array.from({length:24},(_,i)=>i<hours ? load : off ? 0 : idle)
  chart(watts,i=>i<hours?'active':'idle',hours+' hours at '+load+' watts, '+(24-hours)+' hours at '+(off?0:idle)+' watts')
  if (byId('saving').dataset.key === saving+'-'+off) return
  byId('saving').dataset.key = saving+'-'+off
  const amount = document.createElement('b')
  amount.textContent = money(saving)+' RON'
  byId('saving').replaceChildren(...(saving>0
    ? [off?'Shutting down saves ':'Shutting down could save ',amount,' per month.']
    : ['There is no idle cost at these settings.']))
}
update(defaults)
