import { useCallback, useEffect, useRef, useState } from 'react'
import { Away } from './Away'
import type { Common, YearData } from './data'
import { filtered, loadCommon, loadYear } from './data'
import type { Choice, Citation, Lens, Measure, Mode, Step } from './model'
import {
  retrieved, today, breakdown, children, cityTotal, display, effectiveMeasure, factor, filterName, filterOverlapNote, filterSlug, filterValue, fullPath, groupingsAsOf, internalCharges, keepDrill,
  baseOf, codeCol, CHOICE_NAMES, CHOICES, FLOW_NAMES, groupingsOf, isFlow, isTypeLens, LENS_INFO, LENSES, LEVEL_NAMES, LEVELS, listWords, lookupLensNames, MEASURE_NAMES, MIN_BASE, money, NET_NOTE,
  noteHolds, otherLens, pathName, placementNotes, plainMeasure, registerLenses, resolvePath, rowCodes, scaleWords, select, sharesShown, unitFor,
} from './model'
import { allMoneyFor, corporateAccounts, flowNotes, flowSelection, listRows, noteFor, PART_FROM, PARTS, programSums } from './allmoney'
import type { Side, State } from './url'
import { fromQuery, LENS_FILTERS, linkProblems, toQuery } from './url'
import { Outliner } from './Outliner'
import { Panel } from './Panel'
import type { KidRow, MoneyList } from './Money'
import { ALL_ROWS, BarsSeg, MoneyPanel, WORKED_OUT } from './Money'
import { Metrics } from './Metrics'
import { Trend } from './Trend'
import { Seg } from './Seg'
import { StaffPanel } from './Staff'
import { STAFF_AVERAGES, STAFF_WHERE, staffApplies, staffCodes, staffFor } from './staffing'
import type { StaffChoice } from './staffing'
import { Splitter } from './Splitter'
import { CiteDialog, RowsDialog } from './Dialogs'
import { About } from './About'
import { PhoneView } from './PhoneView'
import type { PhoneApi } from './PhoneView'
import { PHONE } from './phone'
import { BUILT_WORDS, VERSION, VERSION_LINE, VERSION_WORDS } from './version'

const LAYOUT_KEY = 'budgetpedia-dashboard-layout'
/** left: the selection's width; split: panel A's share of the width; pairH: the compare panels' height, above the measurements. */
const LAYOUT_DEFAULT = { left: 340, split: 0.5, pairH: 480 }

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

/** The years a state shows. */
const sidesOf = (st: State) => [st.a.year, ...(st.mode === 'compare' ? [st.b.year] : [])]

/**
 * A state from an address, with each side's selection and drill steps as they exist in its year, and what changed.
 * A selection that is in the year's budget, but that the filter leaves out, is told apart from one that isn't there.
 */
function checkLink(c: Common, st: State, data: Record<number, YearData>): { next: State; said: string } {
  const L = lensIn(st), said: string[] = []
  const fname = filterName(c, st.filter), group = fname.charAt(0).toLowerCase() + fname.slice(1)   // "tax-supported programs"
  const fix = (side: Side): Side => {
    const d = filtered(data[side.year], st.filter)
    const r = resolvePath(d, L, side.path)
    if (r.missing !== null) {
      const leftOut = !!fname && resolvePath(data[side.year], L, side.path).missing !== r.missing
      const program = r.missingCol !== null && codeCol(r.missingCol) === 'program_code'
      const why = !leftOut ? `isn't in the ${side.year} budget` : program ? `isn't one of the ${group}` : `has nothing in the ${side.year} budget of the ${group}`
      const shown = r.path.length ? `the nearest level above it, ${pathName(L, r.path, fname)}`
        : !fname ? 'the whole City' : leftOut ? 'all of those programs' : `all of the ${group}`
      said.push(`This link asked for “${r.missing}”, which ${why}, so this shows ${shown}.`)
    }
    const drill = keepDrill(d, L, r.path, effectiveMeasure(L, r.path, plainMeasure(st.measure)), side.drill)
    if (drill.length < side.drill.length && r.missing === null) {
      said.push(`This link asked for a breakdown that isn't in the ${side.year} budget under “${pathName(L, r.path, fname)}”, so this shows it without one.`)
    }
    return { ...side, path: r.path, drill }
  }
  const a = fix(st.a)
  const next: State = { ...st, a, b: st.mode === 'compare' ? fix(st.b) : { ...st.b, path: a.path, drill: [] } }
  return { next, said: [...new Set(said)].join(' ') }
}

/** The left lens in use: in trends, a lens that places programs by code can be restated in its last year's structure. */
const lensIn = (st: State): Lens => (st.mode === 'trend' && st.restate && LENS_INFO[st.lens]?.restated) || st.lens

export default function App() {
  const [c, setC] = useState<Common | null>(null)
  const [state, setState] = useState<State | null>(null)
  const [data, setData] = useState<Record<number, YearData>>({})
  const [error, setError] = useState('')
  const [dialog, setDialog] = useState<{ kind: 'rows'; side: Which } | { kind: 'cite'; c: Citation; title?: string } | null>(null)
  const [layout, setLayout] = useLayout()
  const [about, setAbout] = useState(false)
  const phone = useRef<PhoneApi>(null)
  // The line saying that a link's selection no longer exists (cbrief-040, item 4)
  const [notice, setNotice] = useState('')
  // The header and the settings bar stay in view while the page scrolls: their height places what sticks below them
  const [stickH, setStickH] = useState(0)
  const stick = useCallback((el: HTMLDivElement | null) => {
    if (!el) return
    const ro = new ResizeObserver(() => {
      const h = Math.ceil(el.getBoundingClientRect().height)
      setStickH(h)
      // so that what is scrolled into view (a focused checkbox, a link to a place in the page) isn't left under the bars
      document.documentElement.style.setProperty('--page-stick-h', `${h}px`)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  /**
   * A state read from the address is shown once its years have loaded, checked: a selection that no longer exists
   * opens the nearest level above it, and the address is corrected in place, with one line saying so.
   */
  const arrive = (common: Common, st: State, problems: string[]) => Promise.all(sidesOf(st).map(loadYear)).then(ds => {
    const { next, said } = checkLink(common, st, Object.fromEntries(ds.map(d => [d.year, d])))
    if (problems.length || JSON.stringify(next) !== JSON.stringify(st)) history.replaceState(null, '', location.pathname + toQuery(next))
    setData(p => ({ ...p, ...Object.fromEntries(ds.map(d => [d.year, d])) }))
    setState(next)
    setNotice([...problems, said].filter(Boolean).join(' '))
  })

  useEffect(() => {
    loadCommon().then(common => {
      registerLenses(common.lensFile)
      if (!LENS_FILTERS.length) LENS_FILTERS.push(...common.lensFile.filters.map(f => ({ id: f.id, values: f.values.map(v => v.value) })))
      setC(common)
      return arrive(common, fromQuery(location.search, common.years), linkProblems(location.search))
    }).catch(e => setError(e.message))
  }, [])
  useEffect(() => {
    if (!c) return
    const back = () => { arrive(c, fromQuery(location.search, c.years), linkProblems(location.search)).catch(e => setError(e.message)) }
    window.addEventListener('popstate', back)
    return () => window.removeEventListener('popstate', back)
  }, [c])
  // A trend needs every year, to say whether its selection has staffing; the whole City always has
  const needed = state && c ? (state.mode === 'trend' && state.a.path.length ? c.years : sidesOf(state)) : []
  useEffect(() => {
    for (const y of needed) {
      if (!data[y]) loadYear(y).then(d => setData(p => ({ ...p, [y]: d }))).catch(e => setError(e.message))
    }
  }, [needed.join()])
  const header = PHONE ? <PhoneHeader /> : <Header onAbout={() => setAbout(true)} />
  const drawer = about && <About onClose={() => setAbout(false)} />
  if (error) return <div className="app">{header}<p className="loading">{error}. Try reloading the page.</p>{drawer}</div>
  if (!c || !state) return <div className="app">{header}<p className="loading">Loading…</p>{drawer}</div>

  const go = (next: State) => {
    history.pushState(null, '', location.pathname + toQuery(next))
    setState(next)
    setNotice('')
  }
  const s = state
  const scale = { real: s.real, per100k: s.per100k }
  const L = lensIn(s)
  /** A year's rows, after the filter. */
  const rowsOf = (y: number, filter = s.filter) => (data[y] ? filtered(data[y], filter) : undefined)
  const fname = filterName(c, s.filter)
  // The two measures of all the money (cbrief-055) show for whole programs only. Everywhere else, and for the outliner's
  // amounts, the measure of rows beside each one stands in: Revenues for "comes from", Expenses for "goes"
  const flow = isFlow(s.measure) ? s.measure : null
  const plain = plainMeasure(s.measure)
  const measureOf = (side: Side): Measure => effectiveMeasure(L, side.path, plain)
  const sideOf = (w: Which) => (w === 'a' ? s.a : s.b)
  /** A side with only the drill steps that exist for its selection. */
  const fit = (side: Side): Side => {
    const d = rowsOf(side.year)
    return d ? { ...side, drill: keepDrill(d, L, side.path, measureOf(side), side.drill) } : side
  }
  /** After the lens, the filter or the structure changes: a side keeps its selection if it still has rows, and starts over if not. */
  const refit = (next: State, side: Side): Side => {
    const d = rowsOf(side.year, next.filter), lens = lensIn(next)
    if (!d) return { ...side, path: [], drill: [] }
    const m = effectiveMeasure(lens, side.path, plainMeasure(next.measure))
    if (side.path.length && select(d, lens, side.path, m).idx.length === 0) return { ...side, path: [], drill: [] }
    return { ...side, drill: keepDrill(d, lens, side.path, m, side.drill) }
  }
  const goRefit = (next: State) => go({ ...next, a: refit(next, next.a), b: refit(next, next.b) })
  const setSide = (w: Which, side: Side, extra: Partial<State> = {}) => go({ ...s, ...extra, [w]: side })
  const active: Which = s.mode === 'compare' ? s.active : 'a'

  const actions = {
    select: (path: string[]) => {
      const side = sideOf(active)
      const d = rowsOf(side.year)
      const drill = d ? keepDrill(d, L, path, effectiveMeasure(L, path, plain), side.drill) : side.drill
      setSide(active, { ...side, path, drill }, { ticked: null })
    },
    lens: (lens: Lens) => {
      if (lens === s.lens) return
      go({ ...s, lens, rlens: s.rlens === lens ? otherLens(lens) : s.rlens, restate: false, ticked: null, a: { ...s.a, path: [], drill: [] }, b: { ...s.b, path: [], drill: [] } })
    },
    rlens: (rlens: Lens) => go({ ...s, rlens, a: fit(s.a), b: fit(s.b) }),
    filter: (filter: string) => goRefit({ ...s, filter, ticked: null }),
    restate: (restate: boolean) => goRefit({ ...s, restate, ticked: null }),
    mode: (mode: Mode) => {
      if (mode === 'compare' && s.mode !== 'compare') {
        const prev = c.years.includes(s.a.year - 1) ? s.a.year - 1 : s.a.year + 1
        goRefit({ ...s, mode, ticked: null, active: 'a', b: { year: prev, path: s.a.path, drill: s.a.drill } })
      } else if (lensIn({ ...s, mode }) !== L) goRefit({ ...s, mode, ticked: null })
      else go({ ...s, mode, ticked: null })
    },
    /** Trends with many rows: the rows charted (cbrief-039) */
    tick: (ticked: string[]) => go({ ...s, ticked }),
    /** Amounts or staffing (cbrief-045) */
    staff: (staff: boolean) => go({ ...s, staff, ticked: null }),
    /** Trends: the staffing measure charted, or all three */
    staffLine: (staffLine: StaffChoice) => go({ ...s, staffLine, ticked: null }),
    /** Trends: the selection's parts, or the statement's lines */
    byInputs: (byInputs: boolean) => go({ ...s, byInputs, ticked: null }),
    year: (w: Which, year: number) => setSide(w, { ...sideOf(w), year }),
    drill: (w: Which, step: Step) => { const f = fit(sideOf(w)); setSide(w, { ...f, drill: [...f.drill, step] }, s.mode === 'compare' ? { active: w } : {}) },
    trail: (w: Which, n: number) => { const f = fit(sideOf(w)); setSide(w, { ...f, drill: f.drill.slice(0, n) }, s.mode === 'compare' ? { active: w } : {}) },
    /** A row of a panel's list of programs or groups: select it for that panel, as the outliner would */
    pick: (w: Which, path: string[]) => setSide(w, { ...sideOf(w), path, drill: [] }, s.mode === 'compare' ? { active: w, ticked: null } : { ticked: null }),
    /** The two measures of all the money: bars in dollars, or each as percents of its own total */
    percent: (percent: boolean) => go({ ...s, percent }),
  }

  // Under the type lens, trends follow the statement's lines, and the type selected sets the measure. Under the other
  // lenses a trend shows the measure chosen.
  const trendFixed = s.mode === 'trend' && isTypeLens(L)
  const leftData = rowsOf(sideOf(active).year)
  const leftMeasure = isTypeLens(L) && sideOf(active).path.length > 0
  const shown: Which[] = s.mode === 'compare' ? ['a', 'b'] : ['a']
  const figures = shown.map(w => {
    const side = fit(sideOf(w)), d = rowsOf(side.year)
    if (!d) return null
    const m = measureOf(side)
    const bd = breakdown(d, L, side.path, m, s.rlens, side.drill)
    // Each other lens is offered only if it has something to split here
    const others = Object.fromEntries(LENSES.filter(l => l.base !== baseOf(s.rlens)).map(l => [l.id, breakdown(d, L, side.path, m, l.id, side.drill)]))
    // Staffing measures, only for whole programs, groups of programs and the whole City (cbrief-042)
    const codes = staffCodes(d, L, side.path, side.drill)
    const staff = codes ? staffFor(c, side.year, codes) : null
    // The two measures of all the money: the selection's programs, or why it can't show them
    const fsel = flow ? flowSelection(d, L, side.path, side.drill) : null
    const whole = !side.path.length && !side.drill.length && !s.filter
    const all = fsel?.codes ? allMoneyFor(c, d, fsel.codes, whole) : null
    // Its list: one bar for each program or group in the selection, where every one of them is whole programs
    let list: MoneyList | null = null
    if (all && !side.drill.length) {
      const nodes = children(d, L, side.path, 'all')
      const kids = nodes.flatMap((n): KidRow[] => { const k = flowSelection(d, L, n.path).codes; return k ? [{ name: n.label, codes: k, path: n.path }] : [] })
      if (kids.length === nodes.length && kids.length > 1) {
        const lr = listRows(c, d, kids), own = lr.rows.filter(r => r.ownUse)
        list = {
          ...lr, levelName: LEVEL_NAMES[LEVELS[L][fullPath(d, L, side.path, 'all').length]] ?? 'part',
          corporateGroup: own.length === 1 && own[0].kid.codes.length === corporateAccounts(c, d.year).size,
        }
      }
    }
    return {
      w, side, d, m, bd, others, notes: placementNotes(d, L, side.path, m), f: factor(c, side.year, scale), staff, charges: internalCharges(d, bd.rows, m),
      fsel, all, list, allRows: flow ? select(d, L, side.path, 'all', side.drill) : null,
      book: fsel?.codes?.length === 1 ? c.book_net[String(side.year)]?.[fsel.codes[0]] : undefined,
    }
  })
  // Figures: Staffing shows only where the selection is whole programs (both of them, when comparing). Elsewhere the choice
  // is greyed out and the view shows amounts; the choice is kept, so staffing comes back with a selection that has it
  const canStaff = s.mode === 'trend'
    ? staffApplies(c, c.years.map(y => rowsOf(y)), s.a.year, L, s.a.path)
    : figures.every(x => !x || x.staff !== null)
  const staffOn = s.staff && canStaff
  const staffWhy = `${STAFF_WHERE}${s.mode === 'compare' ? ' Both A and B have to be one of these.' : ''}`
  // The settings with no effect on the staffing figures shown, each with its reason
  const single = staffOn && s.mode === 'single', trending = staffOn && s.mode === 'trend'
  const offMeasure = single || trending ? "Staffing has its own measures, so this has no effect on them" : ''
  const offDollars = trending && s.staffLine === 'positions' ? "Operating positions aren't in dollars" : ''
  const offPer = trending && (s.staffLine === 'pay' || s.staffLine === 'support') ? STAFF_AVERAGES : ''
  const ready = figures.every(Boolean) && s.mode !== 'trend'
  const figs = figures.filter(Boolean) as NonNullable<(typeof figures)[number]>[]

  // The two measures of all the money show where every panel's selection is whole programs, and a trend's is in the year
  // shown. Elsewhere the choice is kept, the measure of rows beside it shows, and a line above the figures says why
  const flowOn = !!flow && !staffOn
  const trendSel = flowOn && s.mode === 'trend' && leftData ? flowSelection(leftData, L, s.a.path) : null
  const flowPanels = flowOn && s.mode !== 'trend' && figs.length > 0 && figs.every(x => x.all)
  const flowTrend = !!trendSel?.codes
  const flowShown = flowPanels || flowTrend
  const lc = (m: Measure) => MEASURE_NAMES[m].replace(/ \(.*\)$/, '').toLowerCase()
  const flowWhys = [...new Set((s.mode === 'trend' ? [trendSel?.why] : figs.map(x => x.fsel?.why)).filter(Boolean))] as string[]
  const flowWhy = !flowOn || !flow || flowShown || !flowWhys.length ? '' : (
    `“${FLOW_NAMES[flow]}” isn't available here, so this shows ` +
    (trendFixed && s.a.path.length < 2 ? "the statement's lines" : listWords([...new Set((s.mode === 'trend' ? [measureOf(s.a)] : figs.map(x => x.m)).map(lc))])) +
    `. ${flowWhys.join(' ')}${s.mode === 'compare' && figs.some(x => x.all) ? ' Both A and B have to be whole programs or groups of them.' : ''}`)
  const offShow = single ? 'Staffing shows as a table in One panel. Trend has charts of it' : flowShown ? 'This measure shows its bars and its tables together' : ''
  const offBreak = single ? 'Staffing shows for the selection as a whole. Trend splits it by program' : flowPanels ? 'This measure has parts of its own, so there is nothing else to break it down by' : ''

  // One unit and one scale for both panels, so that bars can be compared by eye
  const amounts = flowPanels ? figs.map(x => x.all!.total * x.f) : figs.flatMap(x => [x.bd.total * x.f, ...x.bd.groups.map(g => g.amount * x.f)])
  const unit = unitFor(Math.max(0, ...amounts.map(Math.abs)))
  const gv = figs.flatMap(x => x.bd.groups.map(g => (g.amount * x.f) / unit.div))
  const lo = Math.min(0, ...gv), hi = Math.max(0, ...gv)
  // The range of the bars; the chart adds room for the amounts, in pixels, once it knows its width
  const domain: [number, number] = [lo, hi]

  // A lens on the right is turned off when it splits nothing in any panel shown
  const offLenses = LENSES.filter(l => l.base !== baseOf(s.rlens) && figs.length > 0 && figs.every(x => x.others[l.id]?.level === null)).map(l => l.id)
  const offReasons = Object.fromEntries(offLenses.map(id => [id, figs.find(x => x.others[id])?.others[id].reason ?? '']))

  const selectionName = (side: Side) => pathName(L, side.path, fname)
  // Lenses that look programs up, and filters, are our groupings: the citation and downloads say which version
  // A trend has no breakdown, so the lens on the right doesn't count there (038-6)
  const usesGroupings = !!s.filter || !!LENS_INFO[L]?.lookups || (s.mode !== 'trend' && !!LENS_INFO[s.rlens]?.lookups)
  const groupings = usesGroupings ? groupingsAsOf(c) : ''
  const cityGroupings = [L, ...(s.mode !== 'trend' ? [s.rlens] : [])].some(l => LENS_INFO[l]?.def.grouping === 'city')
  const fileBase = (side: Side, extra: string[] = [], years = String(side.year)) => {
    const slug = [pathName(L, side.path), ...extra].join(' ').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60)
    return `budgetpedia-toronto-${years}${filterSlug(s.filter)}${side.path.length || extra.length ? '-' + slug : ''}`
  }
  const citation = (w: Which): Citation | null => {
    const x = figs.find(f => f.w === w)
    if (!x || !(flowPanels ? x.all!.rows : x.bd.rows.idx.length)) return null
    const trail = x.side.drill.map(st => display(st.col, st.value)).join(' › ')
    const rev = c.revision[String(x.side.year)]
    // The measure that is really shown, with its total
    const total = (flowPanels ? x.all!.total : x.bd.total) * x.f
    return {
      text: `Budgetpedia Toronto, Henrik Bechmann, pro forma normalized statement of the City of Toronto's ${x.side.year} approved operating budget, revision ${rev}. ` +
        `${flowPanels && flow ? FLOW_NAMES[flow] : MEASURE_NAMES[x.m]}, ${selectionName(x.side)}${trail ? ' › ' + trail : ''}: ${money(total, unitFor(total))}, ${scaleWords(c, scale)}. ` +
        (flowPanels ? `${WORKED_OUT} ` : '') +
        `Statement base: ${c.statement_base}.${groupings ? ` ${groupings}.` : ''} ${VERSION_WORDS}.`,
      url: location.href,
      after: retrieved(),
      revision: true,
    }
  }
  document.title = `${selectionName(s.a)} · Dashboard · Budgetpedia Toronto`

  const year = s.a.year
  // Compare, in dollars: A and B on one scale, in the bars and in the lists
  const flowMax = Math.max(0, ...figs.map(x => (x.all?.total ?? 0) * x.f))
  const listMax = Math.max(0, ...figs.flatMap(x => (x.list?.rows ?? []).map(r => r.total * x.f)))
  const panelFor = (x: (typeof figs)[number]) => flowPanels && flow && x.all ? (
    <MoneyPanel
      key={x.w} flow={flow}
      tag={s.mode === 'compare' ? x.w.toUpperCase() : undefined}
      active={s.mode === 'compare' && s.active === x.w}
      onActivate={s.mode === 'compare' && s.active !== x.w ? () => go({ ...s, active: x.w }) : undefined}
      tint={s.mode === 'compare' ? x.w : undefined}
      year={x.side.year} years={c.years} onYear={y => actions.year(x.w, y)}
      selection={selectionName(x.side)} scaleText={scaleWords(c, scale)}
      trail={x.side.drill} onTrail={n => actions.trail(x.w, n)}
      a={x.all} factor={x.f} unit={unit} percent={s.percent}
      scaleTo={s.mode === 'compare' ? flowMax : undefined} listTo={s.mode === 'compare' ? listMax : undefined}
      book={x.book} list={x.list} notes={x.notes} groupings={groupings}
      filterNote={s.filter && !x.side.path.length && !x.side.drill.length ? filterOverlapNote(c, s.filter) || undefined : undefined}
      fileName={fileBase(x.side, x.side.drill.map(st => st.value))}
      citation={citation(x.w)}
      onPick={path => actions.pick(x.w, path)}
      onRows={() => setDialog({ kind: 'rows', side: x.w })}
      onCite={() => { const ct = citation(x.w); if (ct) setDialog({ kind: 'cite', c: ct }) }}
    />
  ) : (
    <Panel
      key={x.w}
      tag={s.mode === 'compare' ? x.w.toUpperCase() : undefined}
      active={s.mode === 'compare' && s.active === x.w}
      onActivate={s.mode === 'compare' && s.active !== x.w ? () => go({ ...s, active: x.w }) : undefined}
      year={x.side.year} years={c.years} onYear={y => actions.year(x.w, y)}
      selection={selectionName(x.side)} measureName={MEASURE_NAMES[x.m]} scaleText={scaleWords(c, scale)}
      trail={x.side.drill} onTrail={n => actions.trail(x.w, n)}
      bd={x.bd} factor={x.f} unit={unit} chart={s.chart} domain={domain} shares={sharesShown(x.m)}
      notes={x.notes} groupings={groupings}
      fileName={fileBase(x.side, x.side.drill.map(st => st.value))}
      citation={citation(x.w)}
      tint={s.mode === 'compare' ? x.w : undefined}
      charges={s.mode === 'single' && x.charges !== null ? x.charges * x.f : null}
      note={s.mode === 'single' && x.m === 'net' ? NET_NOTE : undefined}
      onDrill={st => actions.drill(x.w, st)}
      onRows={() => setDialog({ kind: 'rows', side: x.w })}
      onCite={() => { const ct = citation(x.w); if (ct) setDialog({ kind: 'cite', c: ct }) }}
    />
  )

  let metrics = null
  if (s.mode === 'compare' && figs.length === 2) {
    const [A, B] = figs
    const fl = flowPanels ? flow : null
    // Under the two measures of all the money, a share is of the whole City's bar in the same year (or the filter's programs')
    const cityBar = (x: typeof A) => allMoneyFor(c, x.d, [...programSums(c, x.d).keys()], !s.filter).total
    const side = (x: typeof A) => fl && x.all ? {
      tag: x.w.toUpperCase(),
      title: `${x.side.year}, ${selectionName(x.side)}`,
      amount: x.all.total * x.f,
      charges: null,
      share: (() => { const t = cityBar(x); return t ? x.all.total / t : null })(),
      per100k: x.all.total * factor(c, x.side.year, { real: s.real, per100k: true }),
      groups: null,
    } : {
      tag: x.w.toUpperCase(),
      title: `${x.side.year}, ${selectionName(x.side)}`,
      amount: x.bd.total * x.f,
      charges: x.charges === null ? null : x.charges * x.f,
      share: sharesShown(x.m) ? (() => { const t = cityTotal(x.d, x.m); return t ? x.bd.total / t : null })() : null,
      per100k: x.bd.total * factor(c, x.side.year, { real: s.real, per100k: true }),
      groups: x.bd.level && A.bd.level === B.bd.level ? x.bd.groups.map(g => ({ ...g, amount: g.amount * x.f })) : null,
    }
    // A row for each part of the measure chosen that either side has
    const parts = fl ? PARTS[fl].map((p, i) => ({ name: p.name, a: A.all![fl][i] * A.f, b: B.all![fl][i] * B.f, any: A.all![fl][i] >= PART_FROM || B.all![fl][i] >= PART_FROM })).filter(p => p.any) : undefined
    // The notes on years that can't be compared simply (mappings/trend-notes.csv). A break applies when the two years
    // fall on either side of it, a period when either year falls within it (037-1)
    const [y0, y1] = [A.side.year, B.side.year].sort()
    const applies = (n: (typeof c.trend_notes)[number]) => {
      const first = Math.min(...n.years), last = Math.max(...n.years)
      return n.kind === 'break' ? y0 <= first && y1 >= last : [y0, y1].some(y => first <= y && y <= last)
    }
    // A note on codes only (no statement line) shows when the selection or its breakdown, in A or B, has one of its codes.
    // A note on codes that repeats a statement note shown (its id ends "-codes") is left out.
    const codes = new Set([A, B].flatMap(x => rowCodes(x.d, x.bd.rows, [...LEVELS[L].slice(0, x.side.path.length), ...x.side.drill.map(st => st.col), x.bd.level])))
    const holds = (n: (typeof c.trend_notes)[number]) => noteHolds(n, [A, B].map(x => ({ d: x.d, s: x.bd.rows })))
    const onCodes = (n: (typeof c.trend_notes)[number]) => (n.lines.length > 0 && holds(n)) || n.below.length > 0 || (n.codes ?? []).some(k => codes.has(k))
    // A note for certain measures shows only under them (cbrief-055)
    const picked = y0 === y1 ? [] : fl ? flowNotes(c, fl, [A, B].map(x => ({ d: x.d, s: x.allRows! }))).filter(applies)
      : c.trend_notes.filter(n => noteFor(n, A.m) && applies(n) && onCodes(n))
    const ids = new Set(picked.map(n => n.id))
    const yearNotes = picked.filter(n => !(n.id.endsWith('-codes') && ids.has(n.id.replace(/-codes$/, ''))))
      .map(n => {
        const ly = /(\d{4})-budget-restated/.exec(n.source)?.[1]
        return { kind: n.kind, years: n.years, text: n.text, link: ly ? c.links[ly]?.explanation : undefined, linkYear: ly }
      })
    const hint = A.side.year !== B.side.year && !s.real
      ? `The two years are in dollars of each year, so the difference includes inflation. Choose ${c.base_year} dollars to take it out.`
      : A.m !== B.m ? 'A and B measure different things, so the difference has no meaning by itself.' : undefined
    metrics = (
      <Metrics
        a={side(A)} b={side(B)} unit={unit} hint={hint} shares={!!fl || (sharesShown(A.m) && sharesShown(B.m))}
        parts={parts} percent={!!fl && s.percent}
        extra={[
          ...(fl && [A, B].some(x => x.all!.scope !== 'city') ? ["Money that moves between programs is in each program's bar, but not in the whole City's. So the programs' shares add up to more than 100%."] : []),
          ...(!fl && (A.m === 'net' || B.m === 'net') ? [`Net cost: ${NET_NOTE}`] : []),
        ]}
        changeFrom={(scaled: number) => scaled / B.f >= MIN_BASE}
        yearNotes={yearNotes}
        shareName={fname ? `Share of all ${fname.charAt(0).toLowerCase()}${fname.slice(1)}` : undefined}
        level={!fl && A.bd.level && A.bd.level === B.bd.level ? A.bd.level : null}
        levelName={!fl && A.bd.level && A.bd.level === B.bd.level ? LEVEL_NAMES[A.bd.level] ?? null : null}
        measureName={fl ? FLOW_NAMES[fl] : MEASURE_NAMES[A.m]}
        staff={{ c, scale, a: A.staff, b: B.staff, first: staffOn }}
        fileName={fileBase(A.side, [], `${A.side.year}-and-${B.side.year}`)}
        csvHead={`Measurements, A: ${A.side.year}, ${selectionName(A.side)}; B: ${B.side.year}, ${selectionName(B.side)}. ${fl ? `${FLOW_NAMES[fl]}, ${scaleWords(c, scale)}. ${WORKED_OUT}` : `${MEASURE_NAMES[A.m]}, ${scaleWords(c, scale)}.`} ` +
          `Source: Budgetpedia Toronto, from City of Toronto budgets.${groupings ? ` ${groupings}.` : ''} ${VERSION_WORDS}. ${location.href}`}
      />
    )
  }

  const dlg = dialog?.kind === 'rows' ? figs.find(f => f.w === dialog.side) : undefined
  const fv = filterValue(c, s.filter)
  const span = `${c.years[0]} to ${c.years[c.years.length - 1]}`

  // Printed (Save as PDF) in place of the settings bar and the selection, which aren't printed
  const by = (l: Lens) => LENS_INFO[l]?.sentence ?? l
  const printed = [
    trending || single ? `${s.mode === 'trend' ? `Trend, ${span}. ` : ''}Staffing, averages ${s.real ? `in ${c.base_year} dollars` : 'in dollars of each year'}${s.per100k ? ', positions per 100,000 population' : ''}.`
      : s.mode === 'trend' ? `Trend, ${span}, ${scaleWords(c, scale)}.` : `${flowShown ? CHOICE_NAMES[s.measure] : MEASURE_NAMES[plain]}, ${scaleWords(c, scale)}.`,
    `Programs: ${fname || 'all'}.`,
    s.mode === 'compare'
      ? `Selected by ${by(L)}: A, ${s.a.year}, ${selectionName(s.a)}; B, ${s.b.year}, ${selectionName(s.b)}.${flowShown ? '' : ` Broken down by ${by(s.rlens)}.`}`
      : s.mode === 'trend' || single || flowShown ? `Selected by ${by(L)}: ${selectionName(s.a)}.${s.mode === 'trend' && s.byInputs && !staffOn && !flowShown && !isTypeLens(L) ? ' Broken down by statement line.' : ''}` : `Selected by ${by(L)}: ${selectionName(s.a)}. Broken down by ${by(s.rlens)}.`,
  ].join(' ')
  const tintLeft = s.mode === 'compare' ? ` tinted tint-${active}` : ''

  const controls = (
    <div className="controls" role="toolbar" aria-label="Settings">
      <Seg label="View" value={s.mode} onChange={actions.mode} options={[['single', 'One panel'], ['compare', 'Compare A and B'], ['trend', 'Trend']]} />
      <Seg label="Figures" value={staffOn ? 'staffing' : 'amounts'} onChange={v => actions.staff(v === 'staffing')} options={[['amounts', 'Amounts'], ['staffing', 'Staffing']]}
        disabled={canStaff ? [] : ['staffing']} reasons={{ staffing: staffWhy }} />
      <label className="ctl">
        <span>Measure</span>
        <select value={s.measure} disabled={!!offMeasure || leftMeasure || trendFixed} title={offMeasure ? offMeasure : trendFixed ? `Under “${LENS_INFO[L]?.label ?? L}”, a trend shows the statement's lines, and the type selected sets the measure` : leftMeasure ? 'Set by the type selected on the left' : undefined}
          onChange={e => go({ ...s, measure: e.target.value as Choice })}>
          {CHOICES.map(m => <option key={m} value={m}>{CHOICE_NAMES[m]}</option>)}
        </select>
      </label>
      <Seg label="Dollars" value={s.real ? 'real' : 'nominal'} onChange={v => go({ ...s, real: v === 'real' })} off={offDollars || undefined}
        options={[['nominal', 'Of each year'], ['real', `${c.base_year} dollars`]]} />
      <label className="ctl check" title={offPer || undefined}>
        <input type="checkbox" checked={s.per100k} disabled={!!offPer} onChange={e => go({ ...s, per100k: e.target.checked })} />
        <span>Per 100,000 population</span>
      </label>
      <label className="ctl">
        <span>Programs</span>
        <select value={s.filter} onChange={e => actions.filter(e.target.value)}>
          <option value="">All</option>
          {c.lensFile.filters.map(f => (
            <optgroup key={f.id} label={f.name}>
              {f.values.map(v => <option key={v.value} value={`${f.id}:${v.value}`}>{v.label}</option>)}
            </optgroup>
          ))}
        </select>
      </label>
      <Seg label="Show" off={offShow || undefined} value={s.chart && !offShow ? 'chart' : 'table'} onChange={v => go({ ...s, chart: v === 'chart' })} options={[['table', <><TableGlyph />Table</>], ['chart', <><ChartGlyph />Chart</>]]} />
    </div>
  )
  const list = (
    <aside className={'left' + tintLeft}>
      {PHONE && <div className="lside" aria-hidden="true"><span className="grip" /></div>}
      <div className="lhead">
        <Seg label="Select" value={baseOf(s.lens)} onChange={v => v !== baseOf(s.lens) && actions.lens(v)} options={LENSES.map(l => [l.id, l.label])} />
        <Grouping lens={s.lens} onChange={actions.lens} />
        {s.mode === 'trend' && LENS_INFO[s.lens]?.restated && (
          <Seg label="Years" value={s.restate ? 'restated' : 'published'} onChange={v => actions.restate(v === 'restated')}
            options={[['published', 'As published'], ['restated', `In the ${LENS_INFO[s.lens].def.restated!.year} structure`]]} />
        )}
        {s.mode === 'compare' && <p className="for">Selecting for panel <strong>{active.toUpperCase()}</strong>. Click a panel to select for it.</p>}
      </div>
      {leftData
        ? <Outliner key={`${L}|${s.filter}`} d={leftData} lens={L} measure={plain} selected={sideOf(active).path} factor={factor(c, leftData.year, scale)}
            rootName={fname || 'City of Toronto'} onSelect={PHONE ? path => { actions.select(path); phone.current?.slide(active) } : actions.select} arrowOnly={PHONE} />
        : <p className="loading">Loading {sideOf(active).year}…</p>}
    </aside>
  )
  const results = (
    <main className="right">
      {notice && <p className="linknote" role="status">{notice}</p>}
      {fv && (
        <div className="fnote">
          <p><strong>{fname}.</strong> {fv.value.note}</p>
          <details><summary>Sources</summary><p className="small">{fv.value.source}</p></details>
        </div>
      )}
      {!canStaff && <p className="staffwhy soft small">Staffing isn't available here. {staffWhy}</p>}
      {flowWhy && <p className="staffwhy soft small">{flowWhy}</p>}
      {s.mode === 'trend' && (
        <Trend c={c} year={s.a.year} lens={L} path={s.a.path} measure={plain} filter={s.filter} rootName={fname} scale={scale} chart={s.chart}
          flow={flowTrend ? flow : null} percent={s.percent} onPercent={actions.percent}
          ticked={s.ticked} onTick={actions.tick} staff={staffOn ? s.staffLine : null} onStaff={actions.staffLine} byInputs={s.byInputs} onByInputs={actions.byInputs}
          groupings={groupings} fileName={`${fileBase(s.a, [], `${c.years[0]}-${c.years[c.years.length - 1]}`)}-trend`}
          onCite={ct => setDialog({ kind: 'cite', c: ct, title: 'Cite this trend' })} />
      )}
      {s.mode !== 'trend' && (
        <>
          <div className="rhead">
            <Seg label="Break down" value={baseOf(s.rlens)} onChange={v => v !== baseOf(s.rlens) && actions.rlens(v)}
              options={LENSES.map(l => [l.id, l.label])}
              disabled={offLenses} reasons={offReasons} off={offBreak || undefined} />
            <Grouping lens={s.rlens} onChange={actions.rlens} off={offBreak || undefined} />
            {flowPanels && <BarsSeg percent={s.percent} onChange={actions.percent} />}
            {offBreak && <span className="soft small">{offBreak}.</span>}
            {!offBreak && offLenses.map(id => <span key={id} className="soft small">{LENS_INFO[id].label}: {offReasons[id]}</span>)}
          </div>
          {!ready && <p className="loading">Loading…</p>}
          {ready && s.mode === 'single' && !staffOn && panelFor(figs[0])}
          {ready && single && figs[0].staff && (
            <StaffPanel c={c} f={figs[0].staff} scale={scale} groupings={groupings}
              years={c.years} onYear={y => actions.year('a', y)}
              selection={selectionName(figs[0].side)} trail={figs[0].side.drill} onTrail={n => actions.trail('a', n)}
              onCite={ct => setDialog({ kind: 'cite', c: ct, title: 'Cite the staffing measures' })} />
          )}
          {ready && s.mode === 'compare' && (
            <div className="cmp">
              <div className="pair" style={PHONE ? undefined : { gridTemplateColumns: `minmax(0, ${layout.split}fr) 8px minmax(0, ${1 - layout.split}fr)`, height: layout.pairH }}>
                {panelFor(figs[0])}
                {!PHONE && <Splitter label="Resize the panels" value={layout.split} min={0.25} max={0.75} dflt={LAYOUT_DEFAULT.split}
                  onChange={v => setLayout({ split: v })} measure={(x, r) => (x - r.left) / r.width} />}
                {panelFor(figs[1])}
              </div>
              {!PHONE && <Splitter axis="y" label="Resize the panels and the measurements" value={layout.pairH} min={PAIR_MIN} max={PAIR_MAX} dflt={LAYOUT_DEFAULT.pairH}
                onChange={v => setLayout({ pairH: v })} measure={(y, r) => y - r.top} />}
              {metrics}
            </div>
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
              {y}: <Away href={l.explanation}>how the figures were made, on GitHub</Away> · <Away href={l.sheet}>the statement as a Google Sheet</Away> · <Away href={l.ods}>as an .ods file, on Google Drive</Away> (revision {c.revision[String(y)]})
            </p>
          )
        })}
        {(s.real || s.per100k) && <ul>{c.estimates.map(e => <li key={e}>{e}</li>)}</ul>}
        {groupings && <p className="soft">{cityGroupings ? CITY_GROUPINGS : `${groupingWords()}, from the mapping files, and can change.`} {groupings}.</p>}
        <p className="soft">
          <strong>It's a draft, made with an AI assistant.</strong> Separate AI sessions have checked it, but no separate person has.
          Made by <Away href="https://bsky.app/profile/henrikbechmann.bsky.social">Henrik Bechmann, on Bluesky</Away>. Budgetpedia isn't part of the City of Toronto.
        </p>
        <p className="soft small">{VERSION_LINE}</p>
      </footer>
    </main>
  )

  return (
    <div className="app" style={{ '--stick-h': `${stickH}px` } as React.CSSProperties}>
      <div className="printonly printhead">
        <p className="ptop"><strong>Budgetpedia Toronto</strong> · Dashboard · {today()}</p>
        <p>{printed}</p>
        <p className="small">This view: <a href={location.href}>{location.href}</a></p>
      </div>
      {PHONE ? (
        <>
          {header}
          <PhoneView api={phone} compare={s.mode === 'compare'} active={active} mode={s.mode} list={list} results={results}
            settings={<>{controls}<div className="hbtns"><ViewButtons onAbout={() => setAbout(true)} /></div><p className="soft small ver">{VERSION_LINE}</p></>} />
        </>
      ) : (
        <>
          <div className="stick" ref={stick}>
            {header}
            {controls}
          </div>
          <div className="work" style={{ gridTemplateColumns: `${layout.left}px 8px minmax(0, 1fr)` }}>
            {list}
            <Splitter label="Resize the selection" value={layout.left} min={240} max={640} dflt={LAYOUT_DEFAULT.left}
              onChange={v => setLayout({ left: v })} measure={(x, r) => x - r.left} />
            {results}
          </div>
        </>
      )}

      {dlg && dialog?.kind === 'rows' && (
        <RowsDialog d={dlg.d} s={flowPanels && dlg.allRows ? dlg.allRows : dlg.bd.rows} onClose={() => setDialog(null)}
          note={flowPanels ? ALL_ROWS : undefined}
          name={[selectionName(dlg.side), ...dlg.side.drill.map(st => display(st.col, st.value))].join(' › ') + (flowPanels ? ', all rows' : `, ${MEASURE_NAMES[dlg.m].toLowerCase()}`)}
          fileName={`${fileBase(dlg.side, dlg.side.drill.map(st => st.value))}-rows.csv`} />
      )}
      {dialog?.kind === 'cite' && <CiteDialog c={dialog.c} title={dialog.title} onClose={() => setDialog(null)} />}
      {drawer}
    </div>
  )
}

/** The credit when the City service groupings are in use (approved by Henrik, 2026-12-23; cbrief-048, item 7). */
const CITY_GROUPINGS = "The groupings follow the main menu of toronto.ca, the City's site. Placing the services in them for earlier years, and the filters, are ours."

/** "Groupings by org units and the filters are ours", with the lens names from lenses.json (in_sentence). */
function groupingWords(): string {
  const names = lookupLensNames()
  if (!names.length) return 'The filters are ours'
  return `Groupings by ${listWords(names)} and the filters are ours`
}

/** The compare panels' height, in pixels, within which the divider below them moves. */
const PAIR_MIN = 240, PAIR_MAX = 1200

const HOME = import.meta.env.DEV ? 'http://127.0.0.1:5183/' : '/'

function Header({ onAbout }: { onAbout: () => void }) {
  return (
    <header className="top">
      <div className="brand"><a href={HOME}>Budgetpedia Toronto</a></div>
      <nav className="tabs" aria-label="Pages">
        <a href={HOME}>Overview</a>
        <a href="./" aria-current="page">Dashboard</a>
      </nav>
      <span className="ver" title={VERSION_LINE}>Version {VERSION}<br />{BUILT_WORDS}</span>
      <div className="hbtns"><ViewButtons onAbout={onAbout} /></div>
    </header>
  )
}

/** On a phone: one thin row. The rest of the header is in the Settings panel. */
function PhoneHeader() {
  return (
    <header className="top">
      <div className="brand"><a href={HOME}>Budgetpedia Toronto</a></div>
      <a className="over" href={HOME}>Overview</a>
    </header>
  )
}

/** Copy link to this view, Save as PDF and About. */
function ViewButtons({ onAbout }: { onAbout: () => void }) {
  const [copied, setCopied] = useState<'' | 'yes' | 'failed'>('')
  useEffect(() => {
    if (copied !== 'yes') return
    const t = setTimeout(() => setCopied(''), 2000)
    return () => clearTimeout(t)
  }, [copied])
  const [address, setAddress] = useState('')
  const copy = () => {
    // Copying failed: the address is shown selected, to copy by hand (038-7)
    const failed = () => { setAddress(location.href); setCopied('failed') }
    // Over plain http (not localhost) the browser has no clipboard API: the older way of copying still works there
    // (cbrief-039 review, follow-up 6)
    if (!navigator.clipboard?.writeText) {
      const t = document.createElement('textarea')
      t.value = location.href
      t.setAttribute('readonly', '')
      t.style.position = 'fixed'; t.style.opacity = '0'
      // While a dialog is open (Settings, on a phone) only what is inside it can take the focus
      ;(document.querySelector('dialog[open]') ?? document.body).appendChild(t)
      t.select()
      let ok = false
      try { ok = document.execCommand('copy') } catch { ok = false }
      t.remove()
      if (ok) setCopied('yes')
      else failed()
      return
    }
    navigator.clipboard.writeText(location.href).then(() => setCopied('yes'), failed)
  }
  return (
    <>
      {copied === 'failed' && (
        <input className="addr" readOnly value={address} aria-label="This view's address" size={28}
          ref={el => { if (el && document.activeElement !== el) { el.focus(); el.select() } }}
          onBlur={() => setCopied('')} />
      )}
      <button onClick={copy} title="Copies this page's address, which opens the dashboard on this same view">
        <span aria-live="polite">{copied === 'yes' ? 'Copied' : copied === 'failed' ? "Couldn't copy" : 'Copy link to this view'}</span>
      </button>
      <button onClick={() => window.print()} title="Opens the print dialog: choose Save as PDF there">Save as PDF</button>
      <button onClick={onAbout} aria-haspopup="dialog">About</button>
    </>
  )
}

// Small glyphs for the Show buttons; they take the button's text colour
const glyph = { width: 14, height: 14, viewBox: '0 0 14 14', fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, 'aria-hidden': true, className: 'glyph' } as const
function TableGlyph() {
  return <svg {...glyph}><rect x="1.5" y="2" width="11" height="10" rx="1" /><path d="M1.5 5.5h11M1.5 8.8h11M5.5 2v10" /></svg>
}
function ChartGlyph() {
  return <svg {...glyph}><path d="M1.5 12.5h11" /><rect x="2.5" y="7" width="2" height="5.5" /><rect x="6" y="3" width="2" height="9.5" /><rect x="9.5" y="5.5" width="2" height="7" /></svg>
}

/** The choice of grouping, beside a lens that has two or more (mappings/lens-groupings.csv), or nothing. */
function Grouping({ lens, onChange, off }: { lens: Lens; onChange: (lens: Lens) => void; off?: string }) {
  const options = groupingsOf(lens)
  if (!options.length) return null
  return (
    <label className="ctl">
      <span>Grouping</span>
      <select value={lens} disabled={!!off} title={off} onChange={e => onChange(e.target.value)}>
        {options.map(g => <option key={g.id} value={g.id}>{g.label}</option>)}
      </select>
    </label>
  )
}
