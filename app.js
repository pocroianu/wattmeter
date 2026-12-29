import { calculator } from '@pocroianu/blood-ui/components'
import * as engine from './meter.js'
import '@pocroianu/blood-ui/styles.css'
import './style.css'

const byId = (id) => document.getElementById(id)
const prices = new Intl.NumberFormat('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const money = (bani) => prices.format(bani / 100)
const units = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 3 })
const kwh = (wh) => units.format(wh / 1000) + ' kWh'
const modes = document.querySelectorAll('[data-mode]')
function theme(mode) {
  byId('root').dataset.theme = mode
  for (const button of modes) button.setAttribute('aria-pressed', button.dataset.mode === mode)
}
for (const button of modes)
  button.onclick = () => {
    theme(button.dataset.mode)
    try {
      localStorage.setItem('wattmeter-theme', button.dataset.mode)
    } catch {}
  }
theme('system')
try {
  theme(localStorage.getItem('wattmeter-theme') || 'system')
} catch {}

calculator(byId('root'), engine, {
  fields: ['load', 'hours', 'idle', 'rate', 'off'],
  outputs: [
    'profile',
    'rest',
    'standby',
    'watts',
    'series',
    'active',
    'other',
    'daily',
    'monthly',
    'annual',
    'savings',
    'message',
  ],
  formats: { money, kwh },
})
