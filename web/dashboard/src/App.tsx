import { useEffect, useState } from 'react'
import type { Common, YearData } from './data'
import { loadCommon, loadYear } from './data'
import type { Lens, Measure, Mode, Step } from './model'
import {
  breakdown, cityTotal, display, effectiveMeasure, factor, keepDrill, LENS_SHORT, LEVEL_NAMES,
  MEASURE_NAMES, money, pathName, scaleWords, unitFor,
} from './model'
import type { Side, State } from './url'
import { fromQuery, toQuery } from './url'
import { Outliner } from './Outliner'
import { Panel } from './Panel'
import { Metrics } from './Metrics'
import { Trend } from './Trend'
import { Splitter } from './Splitter'
import { CiteDialog, RowsDialog } from './Dialogs'

const LAYOUT_KEY = 'budgetpedia-dashboard-layout'
const LAYOUT_DEFAULT = { left: 340, split: 0.5 }

function useLayout() {
  const [layout, set] = useState(() => {
    try { return { ...LAYOUT_DEFAULT, ...JSON.parse(localStorage.getItem(LAYOUT_KEY) ?? '{}') } } catch { return LAYOUT_DEFAULT }
  })
  const update = (patch: Partial<typeof LAYOUT_DEFAULT>) => {
    const next = { ...layout, ...patch }
    set(next)
    try { localStorage.setItem(LAYOUT_KEY, JSON.stringify(next)) } catch { /* private browsing */ }
  }
  return [layout, update] as const
}

type Which = 'a' | 'b'

export default function App() {
  const [c, setC] = useState<Common | null>(null)
  const [state, setState] = useState<State | null>(null)
  const [data, setData] = useState<Record<number, YearData>>({})
  const [error, setError] = useState('')
  const [dialog, setDialog] = useState<{ kind: 'rows' | 'cite'; side: Which } | null>(null)
  const [layout, setLayout] = useLayout()

  useEffect(() => {
    loadCommon().then(common => { setC(common); setState(fromQuery(location.search, common.years)) }).catch(e => setError(e.message))
  }, [])
  useEffect(() => {
    if (!c) return
    const back = () => setState(fromQuery(location.search, c.years))
    window.addEventListener('popstate', back)
    return () => window.removeEventListener('popstate', back)
  }, [c])
  const needed = state ? [state.a.year, ...(state.mode === 'compare' ? [state.b.year] : [])] : []
  useEffect(() => {
    for (const y of needed) {
      if (!data[y]) loadYear(y).then(d => setData(p => ({ ...p, [y]: d }))).catch(e => setError(e.message))
    }
  }, [needed.join()])

  if (error) return <div className="app"><Header /><p className="loading">{error}. Try reloading the page.</p></div>
  if (!c || !state) return <div className="app"><Header /><p className="loading">Loading…</p></div>

  const go = (next: State) => {
    history.pushState(null, '', location.pathname + toQuery(next))
    setState(next)
  }
  const s = state
  const scale = { real: s.real, per100k: s.per100k }
  const measureOf = (side: Side): Measure => effectiveMeasure(s.lens, side.path, s.measure)
  const sideOf = (w: Which) => (w === 'a' ? s.a : s.b)
  /** A side with only the drill steps that exist for its selection. */
  const fit = (side: Side): Side => {
    const d = data[side.year]
    return d ? { ...side, drill: keepDrill(d, s.lens, side.path, measureOf(side), side.drill) } : side
  }
  const setSide = (w: Which, side: Side, extra: Partial<State> = {}) => go({ ...s, ...extra, [w]: side })
  const active: Which = s.mode === 'compare' ? s.active : 'a'

  const actions = {
    select: (path: string[]) => {
      const side = sideOf(active)
      const d = data[side.year]
      const drill = d ? keepDrill(d, s.lens, path, effectiveMeasure(s.lens, path, s.measure), side.drill) : side.drill
      setSide(active, { ...side, path, drill })
    },
    lens: (lens: Lens) => {
      if (lens === s.lens) return
      go({ ...s, lens, rlens: lens === 'inputs' ? 'structure' : 'inputs', a: { ...s.a, path: [], drill: [] }, b: { ...s.b, path: [], drill: [] } })
    },
    rlens: (rlens: Lens) => go({ ...s, rlens, a: fit(s.a), b: fit(s.b) }),
    mode: (mode: Mode) => {
      if (mode === 'compare' && s.mode !== 'compare') {
        const prev = c.years.includes(s.a.year - 1) ? s.a.year - 1 : s.a.year + 1
        go({ ...s, mode, active: 'a', b: { year: prev, path: s.a.path, drill: s.a.drill } })
      } else go({ ...s, mode })
    },
    year: (w: Which, year: number) => setSide(w, { ...sideOf(w), year }),
    drill: (w: Which, step: Step) => { const f = fit(sideOf(w)); setSide(w, { ...f, drill: [...f.drill, step] }, s.mode === 'compare' ? { active: w } : {}) },
    trail: (w: Which, n: number) => { const f = fit(sideOf(w)); setSide(w, { ...f, drill: f.drill.slice(0, n) }, s.mode === 'compare' ? { active: w } : {}) },
  }

  const leftData = data[sideOf(active).year]
  const leftMeasure = s.lens === 'inputs' && sideOf(active).path.length > 0
  const shown: Which[] = s.mode === 'compare' ? ['a', 'b'] : ['a']
  const figures = shown.map(w => {
    const side = fit(sideOf(w)), d = data[side.year]
    if (!d) return null
    const m = measureOf(side)
    const bd = breakdown(d, s.lens, side.path, m, s.rlens, side.drill)
    const other = breakdown(d, s.lens, side.path, m, s.rlens === 'inputs' ? 'structure' : 'inputs', side.drill)
    return { w, side, d, m, bd, other, f: factor(c, side.year, scale) }
  })
  const ready = figures.every(Boolean) && s.mode !== 'trend'
  const figs = figures.filter(Boolean) as NonNullable<(typeof figures)[number]>[]

  // One unit and one scale for both panels, so that bars can be compared by eye
  const amounts = figs.flatMap(x => [x.bd.total * x.f, ...x.bd.groups.map(g => g.amount * x.f)])
  const unit = unitFor(Math.max(0, ...amounts.map(Math.abs)))
  const gv = figs.flatMap(x => x.bd.groups.map(g => (g.amount * x.f) / unit.div))
  const lo = Math.min(0, ...gv), hi = Math.max(0, ...gv)
  // The range of the bars; the chart adds room for the amounts, in pixels, once it knows its width
  const domain: [number, number] = [lo, hi]

  const otherLens: Lens = s.rlens === 'inputs' ? 'structure' : 'inputs'
  const otherOk = figs.some(x => x.other.level !== null)
  const otherReason = figs.find(x => x.other.level === null)?.other.reason

  const selectionName = (side: Side) => pathName(s.lens, side.path)
  const citeText = (w: Which) => {
    const x = figs.find(f => f.w === w)
    if (!x) return ''
    const trail = x.side.drill.map(st => display(st.col, st.value)).join(' › ')
    const rev = c.revision[String(x.side.year)]
    const when = new Date().toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })
    return `Budgetpedia Toronto, pro forma normalized statement of the City of Toronto's ${x.side.year} approved operating budget, revision ${rev}. ` +
      `${MEASURE_NAMES[x.m]}, ${selectionName(x.side)}${trail ? ' › ' + trail : ''}: ${money(x.bd.total * x.f, unitFor(x.bd.total * x.f))}, ${scaleWords(c, scale)}. ` +
      `Statement base: ${c.statement_base}. ${location.href} (retrieved ${when}).`
  }
  document.title = `${selectionName(s.a)} · Dashboard · Budgetpedia Toronto`

  const year = s.a.year
  const panelFor = (x: (typeof figs)[number]) => (
    <Panel
      key={x.w}
      tag={s.mode === 'compare' ? x.w.toUpperCase() : undefined}
      active={s.mode === 'compare' && s.active === x.w}
      onActivate={s.mode === 'compare' && s.active !== x.w ? () => go({ ...s, active: x.w }) : undefined}
      year={x.side.year} years={c.years} onYear={y => actions.year(x.w, y)}
      selection={selectionName(x.side)} measureName={MEASURE_NAMES[x.m]} scaleText={scaleWords(c, scale)}
      trail={x.side.drill} onTrail={n => actions.trail(x.w, n)}
      bd={x.bd} factor={x.f} unit={unit} chart={s.chart} domain={domain}
      onDrill={st => actions.drill(x.w, st)}
      onRows={() => setDialog({ kind: 'rows', side: x.w })}
      onCite={() => setDialog({ kind: 'cite', side: x.w })}
    />
  )

  let metrics = null
  if (s.mode === 'compare' && figs.length === 2) {
    const [A, B] = figs
    const side = (x: typeof A) => ({
      tag: x.w.toUpperCase(),
      title: `${x.side.year}, ${selectionName(x.side)}`,
      amount: x.bd.total * x.f,
      share: (() => { const t = cityTotal(x.d, x.m); return t ? x.bd.total / t : null })(),
      per100k: x.bd.total * factor(c, x.side.year, { real: s.real, per100k: true }),
      groups: x.bd.level && A.bd.level === B.bd.level ? x.bd.groups.map(g => ({ ...g, amount: g.amount * x.f })) : null,
    })
    const hint = A.side.year !== B.side.year && !s.real
      ? `The two years are in dollars of each year, so the difference includes inflation. Choose ${c.base_year} dollars to take it out.`
      : A.m !== B.m ? 'A and B measure different things, so the difference has no meaning by itself.' : undefined
    metrics = (
      <Metrics
        a={side(A)} b={side(B)} unit={unit} hint={hint}
        level={A.bd.level && A.bd.level === B.bd.level ? A.bd.level : null}
        levelName={A.bd.level && A.bd.level === B.bd.level ? LEVEL_NAMES[A.bd.level] ?? null : null}
        measureName={MEASURE_NAMES[A.m]}
      />
    )
  }

  const dlg = dialog && figs.find(f => f.w === dialog.side)

  return (
    <div className="app">
      <Header />
      <div className="controls" role="toolbar" aria-label="Settings">
        <Seg label="View" value={s.mode} onChange={actions.mode} options={[['single', 'One panel'], ['compare', 'Compare A and B'], ['trend', 'Trend']]} />
        <label className="ctl">
          <span>Measure</span>
          <select value={s.measure} disabled={leftMeasure || s.mode === 'trend'} title={s.mode === 'trend' ? 'Trends show the lines of the statement' : leftMeasure ? 'Set by the type selected on the left' : undefined}
            onChange={e => go({ ...s, measure: e.target.value as Measure })}>
            {(Object.keys(MEASURE_NAMES) as Measure[]).map(m => <option key={m} value={m}>{MEASURE_NAMES[m]}</option>)}
          </select>
        </label>
        <Seg label="Dollars" value={s.real ? 'real' : 'nominal'} onChange={v => go({ ...s, real: v === 'real' })}
          options={[['nominal', 'Of each year'], ['real', `${c.base_year} dollars`]]} />
        <label className="ctl check">
          <input type="checkbox" checked={s.per100k} onChange={e => go({ ...s, per100k: e.target.checked })} />
          <span>Per 100,000 people</span>
        </label>
        <Seg label="Show" value={s.chart ? 'chart' : 'table'} onChange={v => go({ ...s, chart: v === 'chart' })} options={[['table', 'Table'], ['chart', 'Chart']]} />
      </div>

      <div className="work" style={{ gridTemplateColumns: `${layout.left}px 8px minmax(0, 1fr)` }}>
        <aside className="left">
          <div className="lhead">
            <Seg label="Select by" value={s.lens} onChange={actions.lens} options={[['structure', 'Program'], ['inputs', 'Inputs']]} />
            {s.mode === 'compare' && <p className="for">Selecting for panel <strong>{active.toUpperCase()}</strong>. Click a panel to select for it.</p>}
          </div>
          {leftData
            ? <Outliner key={s.lens} d={leftData} lens={s.lens} measure={s.measure} selected={sideOf(active).path} factor={factor(c, leftData.year, scale)} onSelect={actions.select} />
            : <p className="loading">Loading {sideOf(active).year}…</p>}
        </aside>
        <Splitter label="Resize the selection" value={layout.left} min={240} max={640} dflt={LAYOUT_DEFAULT.left}
          onChange={v => setLayout({ left: v })} measure={(x, r) => x - r.left} />
        <main className="right">
          {s.mode === 'trend' && (
            <Trend c={c} path={s.lens === 'inputs' ? s.a.path : []} scale={scale} chart={s.chart}
              onInputs={s.lens === 'structure' && s.a.path.length > 0 ? () => actions.lens('inputs') : undefined} />
          )}
          {s.mode !== 'trend' && (
            <>
              <div className="rhead">
                <Seg label="Break down by" value={s.rlens} onChange={actions.rlens}
                  options={[['structure', 'Program'], ['inputs', 'Inputs']]}
                  disabled={otherOk ? [] : [otherLens]} reasons={{ [otherLens]: otherReason ?? '' }} />
                {!otherOk && <span className="soft small">{cap(LENS_SHORT[otherLens])}: {otherReason}</span>}
              </div>
              {!ready && <p className="loading">Loading…</p>}
              {ready && s.mode === 'single' && panelFor(figs[0])}
              {ready && s.mode === 'compare' && (
                <>
                  <div className="pair" style={{ gridTemplateColumns: `minmax(0, ${layout.split}fr) 8px minmax(0, ${1 - layout.split}fr)` }}>
                    {panelFor(figs[0])}
                    <Splitter label="Resize the panels" value={layout.split} min={0.25} max={0.75} dflt={LAYOUT_DEFAULT.split}
                      onChange={v => setLayout({ split: v })} measure={(x, r) => (x - r.left) / r.width} />
                    {panelFor(figs[1])}
                  </div>
                  {metrics}
                </>
              )}
            </>
          )}
          <footer className="notes">
            <p>
              <strong>These are approved budgets, not what was actually spent.</strong> The figures are pro forma normalized statements:
              our rearrangement of the City of Toronto's approved operating budgets into ordinary income statements, partly estimated.
              Statement base: {c.statement_base}. Revenues are shown as positive amounts, except in net cost, which is expenses less revenues, so revenues count there as negative.
            </p>
            {[...new Set([year, ...(s.mode === 'compare' ? [s.b.year] : [])])].sort().map(y => {
              const l = c.links[String(y)]
              return l && (
                <p key={y}>
                  {y}: <a href={l.explanation}>how the figures were made</a> · <a href={l.sheet}>the statement as a Google Sheet</a> · <a href={l.ods}>as an .ods file</a> (revision {c.revision[String(y)]})
                </p>
              )
            })}
            {(s.real || s.per100k) && <ul>{c.estimates.map(e => <li key={e}>{e}</li>)}</ul>}
          </footer>
        </main>
      </div>

      {dlg && dialog?.kind === 'rows' && (
        <RowsDialog d={dlg.d} s={dlg.bd.rows} onClose={() => setDialog(null)}
          name={[selectionName(dlg.side), ...dlg.side.drill.map(st => display(st.col, st.value))].join(' › ') + `, ${MEASURE_NAMES[dlg.m].toLowerCase()}`} />
      )}
      {dlg && dialog?.kind === 'cite' && <CiteDialog text={citeText(dialog.side)} onClose={() => setDialog(null)} />}
    </div>
  )
}

const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)

function Header() {
  const home = import.meta.env.DEV ? 'http://127.0.0.1:5183/' : '/'
  return (
    <header className="top">
      <div className="brand"><a href={home}>Budgetpedia Toronto</a></div>
      <nav className="tabs" aria-label="Pages">
        <a href={home}>Overview</a>
        <a href="./" aria-current="page">Dashboard</a>
      </nav>
    </header>
  )
}

interface SegProps<T extends string> {
  label: string
  value: T
  options: [T, string][]
  onChange: (v: T) => void
  disabled?: T[]
  reasons?: Partial<Record<T, string>>
}

function Seg<T extends string>({ label, value, options, onChange, disabled = [], reasons = {} }: SegProps<T>) {
  return (
    <div className="ctl seg" role="radiogroup" aria-label={label}>
      <span>{label}</span>
      <div>
        {options.map(([v, text]) => (
          <button key={v} role="radio" aria-checked={v === value} className={v === value ? 'on' : ''}
            disabled={disabled.includes(v)} title={disabled.includes(v) ? reasons[v] : undefined}
            onClick={() => onChange(v)}>{text}</button>
        ))}
      </div>
    </div>
  )
}

