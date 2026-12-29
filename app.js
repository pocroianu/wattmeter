import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  AppShell, Header, Footer, ThemeProvider, ThemeToggle, Card, Button, Switch,
  NumberSliderInput, SegmentedControl, BreakdownList, BreakdownRow, EmptyState,
} from '@pocroianu/ui'
import '@pocroianu/ui/styles.css'
import './style.css'

const profiles = {
  Laptop: { load: 45, idle: 5, hours: 8 },
  'Office PC': { load: 110, idle: 25, hours: 8 },
  'Gaming PC': { load: 350, idle: 45, hours: 4 },
}
const defaults = profiles['Gaming PC']
const money = bani => (Number(bani)/100).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const kwh = wh => (Number(wh)/1000).toLocaleString('en-GB', { maximumFractionDigits: 3 }) + ' kWh'

function Computer({ laptop }) {
  return <svg className="computer" viewBox="0 0 170 150" fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <g transform="translate(10 4)">
      <path opacity=".3" strokeDasharray="3 5" d="M1 106 75 66 155 108 81 148Z"/>
      <g transform="matrix(1 .5 0 1 20 9)">
        {!laptop && <path d="M38 66v15l-15 8h43l13-7-21-2V66" fill="var(--screen)"/>}
        <rect x="4" y="-2" width="100" height="70" rx="5" fill="var(--screen)"/>
        <rect width="100" height="70" rx="5" fill="var(--screen)"/>
        <path opacity=".45" d="M7 7h86v50H7z"/>
        <path strokeWidth="3" d="M15 34h18l7-12 9 22 9-30 6 20h20"/>
        <path d="M47 64h6"/>
        {laptop && <path d="M0 70h100l-20 23H-19Z" fill="var(--screen)"/>}
      </g>
      {!laptop && <path d="m22 103 58 29 15-8-58-29z" fill="var(--screen)"/>}
    </g>
  </svg>
}

function Results({ meter, setup, rate, off, profile }) {
  const {load, idle, hours} = setup
  const active = meter.energy(BigInt(load), BigInt(hours))
  const potential = meter.energy(BigInt(idle), BigInt(24-hours))
  const rest = off ? 0n : potential
  const price = BigInt(Math.round(rate*1000))
  const cost = (wh,days) => meter.cost(wh, price, days)
  const month = cost(active+rest,30n)
  const saving = cost(active+potential,30n)-cost(active,30n)
  const peak = Math.max(hours ? load : 0, hours < 24 && !off ? idle : 0, 1)
  return <>
    <section className="bill pui-nums" aria-label="Electricity cost">
      <Computer laptop={profile === 'Laptop'}/>
      <div>Estimated monthly cost</div>
      <output id="month">{money(month)} <small>RON</small></output>
      <div className="annual">{money(cost(active+rest,365n))} RON per year</div>
    </section>
    <Card className="usage" title="Daily energy" action={<strong className="pui-nums">{kwh(active+rest)}</strong>}>
      <div className="bars" aria-hidden="true">
        {Array.from({length:24},(_,i) => {
          const watts = i<hours ? load : off ? 0 : idle
          return <span key={i} className={i<hours ? 'active' : 'idle'}
            style={{height: (watts/peak*100)+'%'}}/>
        })}
      </div>
      <p className="caption">One bar per hour, grouped by power state.</p>
      <BreakdownList>
        <BreakdownRow label={<><i className="active"/>Active for {hours} h</>} value={kwh(active)}/>
        <BreakdownRow label={<><i className="idle"/>{off ? 'Off' : 'Idle'} for {24-hours} h</>} value={kwh(rest)}/>
      </BreakdownList>
      <p className="saving">{saving > 0n
        ? <>Shutting down {off ? 'saves' : 'could save'} <b>{money(saving)} RON</b> per month.</>
        : 'There is no idle cost at these settings.'}</p>
    </Card>
  </>
}

function Calculator({meter}) {
  const [setup,setSetup] = useState(defaults)
  const [rate,setRate] = useState(1.3)
  const [off,setOff] = useState(false)
  const profile = Object.keys(profiles).find(key=>Object.keys(setup).every(k=>profiles[key][k]===setup[k]))
  function reset() { setSetup(defaults); setRate(1.3); setOff(false) }
  function field(key,label,max,suffix) {
    return <NumberSliderInput label={label} value={setup[key]} min={0} max={max} suffix={suffix}
      locale="en-GB" onChange={value=>setSetup(prev=>prev[key]===value ? prev : {...prev,[key]:value})}/>
  }
  return <div className="layout">
    <Card className="settings" title="Your setup" action={<Button variant="ghost" size="sm" onClick={reset}>Reset</Button>}>
      <SegmentedControl label="Example profiles" value={profile || ''}
        options={Object.keys(profiles).map(value=>({value,label:value}))}
        onChange={key=>setSetup(profiles[key])}/>
      {field('load','Active power',2000,'W')}
      {field('hours','Active hours per day',24,'h')}
      {field('idle','Idle power',2000,'W')}
      <Switch label="Shut down after use" checked={off} onCheckedChange={setOff}
        description={off ? 'Uses 0 W outside active hours.' : 'The PC stays idle for the remaining hours.'}/>
      <NumberSliderInput label="Electricity price" locale="en-GB" suffix="RON/kWh"
        min={0} max={10} step={0.001} value={rate} onChange={setRate}/>
      <p className="caption">Use the all-in rate from your bill. The default is an example.</p>
    </Card>
    <Results {...{meter,setup,rate,off,profile}}/>
  </div>
}

function App({meter}) {
  const brand = <><svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
    <rect width="32" height="32" rx="9" fill="var(--pui-accent)"/>
    <path fill="var(--pui-on-accent)" d="M18 4 7 18h8l-1 10 11-15h-9z"/></svg>Wattmeter</>
  return <ThemeProvider storageKey="wattmeter-theme">
    <AppShell header={<Header brand={brand} actions={<ThemeToggle/>}/>}
      footer={<Footer><span>Calculated on your device with Blood and WebAssembly.</span>
        <a href="https://github.com/pocroianu/wattmeter">Source on GitHub</a></Footer>}>
      <div className="pui-wrap">
        <h1>What does your PC cost to run?</h1>
        <p className="intro">Pick a starting profile or enter the power you measure at the wall.</p>
        {meter ? <Calculator meter={meter}/> : <EmptyState title="Calculator unavailable"
          action={<Button onClick={()=>location.reload()}>Retry</Button>}>The calculation module could not load.</EmptyState>}
        <p className="notes">Estimates assume the same routine for 30 days per month and 365 days per year. Fixed fees are excluded.</p>
      </div>
    </AppShell>
  </ThemeProvider>
}

async function start() {
  const response = await fetch('./meter.wasm')
  if (!response.ok) throw Error('Could not load meter.wasm')
  return (await WebAssembly.instantiate(await response.arrayBuffer())).instance.exports
}
const root = createRoot(document.getElementById('root'))
start().catch(()=>null).then(meter=>root.render(<App meter={meter}/>))
