import { calculator } from '@pocroianu/blood-ui/components'
import * as engine from './meter.js'
import { bindTheme } from '@pocroianu/ui/dom'
import '@pocroianu/ui/styles.css'
import '@pocroianu/blood-ui/controls.css'
import './style.css'

const byId = (id) => document.getElementById(id)
const prices = new Intl.NumberFormat('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const money = (bani) => prices.format(bani / 100)
const units = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 3 })
const kwh = (wh) => units.format(wh / 1000) + ' kWh'

bindTheme(byId('root'), { storageKey: 'wattmeter-theme' })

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
