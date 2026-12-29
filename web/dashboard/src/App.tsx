import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Away } from './Away'
import type { Col, Common, YearData } from './data'
import { filtered, loadCommon, loadYear } from './data'
import type { Choice, Citation, Lens, Measure, Mode, Step } from './model'
import {
  retrieved, today, breakdown, children, cityTotal, display, effectiveMeasure, fileSlug, factor, filterName, filterOverlapNote, filterSlug, filterValue, fullPath, groupingsAsOf, internalCharges, keepDrill,
  baseOf, codeCol, CHOICE_NAMES, CHOICES, FLOW_NAMES, groupingsOf, isFlow, isTypeLens, LENS_INFO, LENSES, LEVEL_NAMES, LEVELS, listWords, lookupLensNames, MEASURE_NAMES, MIN_BASE, money, NET_NOTE, PARTS_OF_ITS_OWN,
  carried, noteHolds, pathName, pathNames, placedBy, placementNotes, plainMeasure, registerLenses, resolvePath, rowCodes, rowPath, scaleWords, select, sharesShown, stepsIn, trailLevels, unitFor, wholeProgramPath,
} from './model'
import { allMoneyFor, corporateAccounts, flowNotes, flowSelection, listRows, noteFor, PART_FROM, PARTS, programSums } from './allmoney'
import type { Side, State } from './url'
import { fromQuery, LENS_FILTERS, linkProblems, toQuery } from './url'
import type { HeadProps } from './Head'
import { nothingChanged, trailChanged, yearChanged } from './Head'
import { Outliner } from './Outliner'
import { Panel } from './Panel'
import type { KidRow, MoneyList } from './Money'
import { ALL_ROWS, BarsSeg, FlowGap, MoneyPanel, WORKED_OUT } from './Money'
import { Metrics } from './Metrics'
import { BreakDown, Grouping, YearsSeg } from './BreakDown'
import { Trend } from './Trend'
import { Seg } from './Seg'
import { StaffGap, StaffPanel } from './Staff'
import { STAFF_AVERAGES, STAFF_BY_FUNCTIONS, STAFF_BY_INPUTS, STAFF_CHARTED, STAFF_DEEPEST, STAFF_NAMES, STAFF_NO_PARTS, STAFF_WHERE, staffApplies, staffList, staffNoteFor, staffOf, staffPathOk } from './staffing'
import { movesCited, movesOf, moveNotes, unitsShown } from './moves'
import type { StaffChoice, StaffMeasure } from './staffing'
import { Splitter } from './Splitter'
import { CiteDialog, RowsDialog } from './Dialogs'
import { About } from './About'
import { PhoneView } from './PhoneView'
import type { PhoneApi } from './PhoneView'
import { PHONE } from './phone'
import { Header, PhoneHeader, ViewButtons } from './Header'
import { VERSION_LINE, VERSION_WORDS } from './version'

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

/** What the Measure menu holds while the selection sets the measure: the reader's choice is kept in the state. */
const SET = 'set'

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
    // The Budgetpedia groupings held services before 1.4.0, and split some programs (cbrief-058)
    if (LENS_INFO[L]?.def.grouping && LENS_INFO[L].def.key_level === 'program') {
      const w = wholeProgramPath(data[side.year], L, side.path), program = w.path[w.path.length - 1]
      if (w.below) said.push(`This link asked for “${w.below}”, inside a program. The ${LENS_INFO[L].def.grouping_label} now show whole programs only, so this shows ${program}.`)
      if (w.moved) said.push(`${w.below ? 'It' : program} is now whole in one group, ${pathName(L, w.path.slice(0, -1))}.`)
      side = { ...side, path: w.path }
    }
    const r = resolvePath(d, L, side.path)
    if (r.missing !== null) {
      const leftOut = !!fname && resolvePath(data[side.year], L, side.path).missing !== r.missing
      const program = r.missingCol !== null && codeCol(r.missingCol) === 'program_code'
      const why = !leftOut ? `isn't in the ${side.year} budget` : program ? `isn't one of the ${group}` : `has nothing in the ${side.year} budget of the ${group}`
      const shown = r.path.length ? `the nearest level above it, ${pathName(L, r.path, fname)}`
        : !fname ? 'the whole City' : leftOut ? 'all of those programs' : `all of the ${group}`
      said.push(`This link asked for “${r.missing}”, which ${why}, so this shows ${shown}.`)
    }
    // The staffing list and trend open every program, whatever the measure of amounts
    const m = st.staff && st.mode !== 'compare' ? 'all' : effectiveMeasure(L, r.path, plainMeasure(st.measure))
    const drill = keepDrill(d, L, r.path, m, side.drill)
    if (drill.length < side.drill.length && r.missing === null && drill.length) {
      // Followed partway: the breakdown shows down to the last step that is there
      const gone = side.drill[drill.length], last = drill[drill.length - 1], at = display(last.col, last.value)
      said.push(`This link asked for “${display(gone.col, gone.value)}”, which isn't in the ${side.year} budget under “${at}”, so this shows the nearest level above it, ${at}.`)
    } else if (drill.length < side.drill.length && r.missing === null) {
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

/**
 * Keeps the address to what the page shows (cbrief-063, part 3): a step of the breakdown that the measure or the year
 * chosen doesn't have isn't shown, so a link, a citation or a download doesn't ask for it either. The state keeps it, so
 * that going back to the measure shows it again. q: the query of what is shown, or null where it is the state's own.
 */
function Address({ q, onFixed }: { q: string | null; onFixed: () => void }) {
  useLayoutEffect(() => {
    if (q === null) return
    const to = new URL(location.pathname + q, location.origin)
    if (to.search === location.search) return
    history.replaceState(null, '', to)
    onFixed()
  })
  return null
}

export default function App() {
  const [c, setC] = useState<Common | null>(null)
  const [state, setState] = useState<State | null>(null)
  const [data, setData] = useState<Record<number, YearData>>({})
  const [error, setError] = useState('')
  const [dialog, setDialog] = useState<{ kind: 'rows'; side: Which } | { kind: 'cite'; c: Citation; title?: string } | null>(null)
  const [layout, setLayout] = useLayout()
  const [about, setAbout] = useState(false)
  const phone = useRef<PhoneApi>(null)
  // The grouping last chosen for each lens, on each side: coming back to a lens finds it as it was left (cbrief-061)
  const kept = useRef<{ left: Record<string, Lens>; right: Record<string, Lens>; by: Record<string, Lens> }>({ left: {}, right: {}, by: {} })
  // The line saying that a link's selection no longer exists (cbrief-040, item 4)
  const [notice, setNotice] = useState('')
  // Counts the clicks on the right that change the selection: the Select panel then shows it (cbrief-058)
  const [follow, setFollow] = useState(0)
  // Drawn again after the address is corrected, because citations give it (Address)
  const [, redraw] = useState(0)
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
    const back = () => { nothingChanged(); arrive(c, fromQuery(location.search, c.years), linkProblems(location.search)).catch(e => setError(e.message)) }
    window.addEventListener('popstate', back)
    return () => window.removeEventListener('popstate', back)
  }, [c])
  // A trend needs every year, to say whether its selection has staffing; the whole City always has
  const needed = state && c ? (state.mode === 'trend' && (state.a.path.length || state.a.drill.length) ? c.years : sidesOf(state)) : []
  useEffect(() => {
    for (const y of needed) {
      if (!data[y]) loadYear(y).then(d => setData(p => ({ ...p, [y]: d }))).catch(e => setError(e.message))
    }
  }, [needed.join()])
  const header = PHONE ? <PhoneHeader /> : <Header onAbout={() => setAbout(true)} />
  const drawer = about && <About onClose={() => setAbout(false)} />
  if (error) return <div className="app">{header}<p className="loading">{error}. Try reloading the page.</p>{drawer}</div>
  if (!c || !state) return <div className="app">{header}<p className="loading">Loading…</p>{drawer}</div>

  // changed: the panel whose breadcrumb a click changed, or whose year (Head.tsx)
  const go = (next: State, changed?: () => void) => {
    nothingChanged()
    changed?.()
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
  // Under the type lens, the type selected sets the measure (in Compare, where A and B both have one), and trends follow
  // the statement's lines. Measure then says that the selection sets it, and keeps the reader's choice (cbrief-061)
  // A trend's lines are by the lens the selection was made by, or by another (cbrief-065). T: that lens, as each year
  // published it or restated
  const byLens = s.by ?? s.lens
  const T = s.by ? (s.restate && LENS_INFO[s.by]?.restated) || s.by : L
  const plain = plainMeasure(s.measure)
  const measureOf = (side: Side): Measure => effectiveMeasure(L, side.path, plain)
  const sideOf = (w: Which) => (w === 'a' ? s.a : s.b)
  /** A side with only the drill steps that exist for its selection. */
  const fit = (side: Side): Side => {
    const d = rowsOf(side.year)
    return d ? { ...side, drill: keepDrill(d, L, side.path, measureOf(side), side.drill) } : side
  }
  // Inside a step with nothing selected, the lines aren't the whole statement's, so the measure is the reader's (cbrief-069)
  const trendFixed = s.mode === 'trend' && isTypeLens(L) && T === L && (s.a.path.length > 0 || !fit(s.a).drill.length)
  const typeSet = isTypeLens(L) && (s.mode === 'compare' ? [s.a, s.b] : [s.a]).every(x => x.path.length > 0)
  const measureSet = trendFixed || typeSet
  // The two measures of all the money (cbrief-055) show for whole programs only. Everywhere else the page says why.
  // The outliner's amounts are of the measure of rows beside each one: Revenues for "comes from", Expenses for "goes"
  const flow = isFlow(s.measure) && !measureSet ? s.measure : null
  /** A side with the drill steps shown: the staffing list's can hold programs that the measure of amounts has nothing in. */
  const shownSide = (w: Which): Side => figures.find(x => x?.w === w)?.side ?? fit(sideOf(w))
  /** After the lens, the filter or the structure changes: a side keeps its selection if it still has rows, and starts over if not. */
  const refit = (next: State, side: Side): Side => {
    const d = rowsOf(side.year, next.filter), lens = lensIn(next)
    if (!d) return { ...side, path: [], drill: [] }
    // The other structure: a unit is still selected, under the names it has there
    const was = s.mode === 'trend' && s.restate, is = next.mode === 'trend' && next.restate
    const same = was !== is ? carried(d, L, lens, side.path, stepsIn(side.drill, was), is) : null
    if (same) return { ...side, ...same }
    const m = effectiveMeasure(lens, side.path, plainMeasure(next.measure))
    if (side.path.length && select(d, lens, side.path, m).idx.length === 0) return { ...side, path: [], drill: [] }
    return { ...side, drill: keepDrill(d, lens, side.path, m, side.drill) }
  }
  const goRefit = (next: State) => go({ ...next, a: refit(next, next.a), b: refit(next, next.b) })
  const setSide = (w: Which, side: Side, extra: Partial<State> = {}, changed?: () => void) => go({ ...s, ...extra, [w]: side }, changed)
  const active: Which = s.mode === 'compare' ? s.active : 'a'
  /** What a step in or out changes besides: the panel selected for, or a trend's charted rows. */
  const stepExtra = (w: Which): Partial<State> => (s.mode === 'compare' ? { active: w } : s.mode === 'trend' ? { ticked: null } : {})

  // Only the reader changes a setting or a lens. Where a choice has nothing to show, it stays on, and the page says why:
  // nothing else is shown in its place. Choices that aren't on can be greyed out (Henrik, 2026-12-26)
  const actions = {
    select: (path: string[]) => {
      const side = sideOf(active)
      const d = rowsOf(side.year)
      const drill = d ? keepDrill(d, L, path, single || trending ? 'all' : effectiveMeasure(L, path, plain), side.drill) : side.drill
      setSide(active, { ...side, path, drill }, { ticked: null })
    },
    lens: (lens: Lens) => {
      if (lens === s.lens) return
      kept.current.left[baseOf(s.lens)] = s.lens
      go({ ...s, lens, by: s.by === lens ? null : s.by, ticked: null, a: { ...s.a, path: [], drill: [] }, b: { ...s.b, path: [], drill: [] } })
    },
    rlens: (rlens: Lens) => { kept.current.right[baseOf(s.rlens)] = s.rlens; go({ ...s, rlens, a: shownSide('a'), b: fit(s.b) }) },
    filter: (filter: string) => goRefit({ ...s, filter, ticked: null }),
    restate: (restate: boolean) => { goRefit({ ...s, restate, ticked: null, a: { ...s.a, drill: stepsIn(s.a.drill, restate) } }); setFollow(follow + 1) },
    mode: (mode: Mode) => {
      if (mode === 'compare' && s.mode !== 'compare') {
        const prev = c.years.includes(s.a.year - 1) ? s.a.year - 1 : s.a.year + 1
        goRefit({ ...s, mode, ticked: null, active: 'a', b: { year: prev, path: s.a.path, drill: stepsIn(s.a.drill, false) }, a: { ...s.a, drill: stepsIn(s.a.drill, false) } })
        return
      }
      // Only a trend has a lens's groups in its last year's structure
      const next = { ...s, mode, ticked: null, a: { ...s.a, drill: stepsIn(s.a.drill, mode === 'trend' && s.restate) } }
      if (lensIn(next) !== L) goRefit(next)
      else go(next)
    },
    /** Trends with many rows: the rows charted (cbrief-039) */
    tick: (ticked: string[]) => go({ ...s, ticked }),
    /** Amounts or staffing (cbrief-045) */
    staff: (staff: boolean) => go({ ...s, staff, ticked: null }),
    /** Trends: the staffing measure charted, or all three */
    staffLine: (staffLine: StaffChoice) => go({ ...s, staffLine, ticked: null }),
    /** One panel's chart: the staffing measure drawn (cbrief-061) */
    staffBars: (staffBars: StaffMeasure) => go({ ...s, staffBars }),
    /** Trends: the lens that gives the lines */
    by: (by: Lens) => { kept.current.by[baseOf(byLens)] = byLens; go({ ...s, by: by === s.lens ? null : by, ticked: null, a: shownSide('a') }) },
    year: (w: Which, year: number) => setSide(w, { ...sideOf(w), year }, {}, () => yearChanged(w)),
    drill: (w: Which, step: Step) => { const f = shownSide(w); setSide(w, { ...f, drill: [...f.drill, step] }, stepExtra(w), () => trailChanged(w)) },
    /** The breadcrumb: back to a step of the breakdown */
    trail: (w: Which, n: number) => { const f = shownSide(w); setSide(w, { ...f, drill: f.drill.slice(0, n) }, stepExtra(w), () => trailChanged(w)) },
    /**
     * A level of the breadcrumb, or a row of a panel's list of programs or groups: select it for that panel, as the
     * outliner would, in the outliner's own form (a level that it passes over is the row above), and show it there.
     */
    pick: (w: Which, to: string[]) => {
      const side = sideOf(w), d = rowsOf(side.year)
      const path = d ? rowPath(d, L, to, plain) : to
      setSide(w, { ...side, path, drill: [] }, s.mode === 'compare' ? { active: w, ticked: null } : { ticked: null }, () => trailChanged(w))
      setFollow(follow + 1)
    },
    /** The two measures of all the money: bars in dollars, or each as percents of its own total */
    percent: (percent: boolean) => go({ ...s, percent }),
  }

  const leftData = rowsOf(sideOf(active).year)
  // A trend's steps for staffing: every program, whatever the measure of amounts, as in One panel's staffing list
  const trendSteps = s.mode === 'trend' && leftData ? keepDrill(leftData, L, s.a.path, 'all', s.a.drill) : s.a.drill
  const trendStaff = s.mode === 'trend' && staffApplies(c, c.years.map(y => rowsOf(y)), s.a.year, L, s.a.path, trendSteps)
  const shown: Which[] = s.mode === 'compare' ? ['a', 'b'] : ['a']
  const figures = shown.map(w => {
    let side = fit(sideOf(w))
    const d = rowsOf(side.year)
    if (!d) return null
    // Staffing measures, only for whole programs, groups of them and the whole City (cbrief-042), and for a group of the
    // City groupings, the programs it holds whole (cbrief-058). The staffing list opens every program, whatever the measure
    let staffing = staffOf(c, d, L, side.path, side.drill)
    if (s.staff && s.mode === 'single') {
      const every = { ...sideOf(w), drill: keepDrill(d, L, side.path, 'all', sideOf(w).drill) }
      const st = staffOf(c, d, L, every.path, every.drill)
      if (st.f) { side = every; staffing = st }
    }
    if (s.staff && trendStaff) side = { ...side, drill: trendSteps }
    const m = measureOf(side)
    const bd = breakdown(d, L, side.path, m, s.rlens, side.drill)
    // Each other lens is offered only if it has something to split here, in any of its groupings: at a program, only the
    // City service groupings do, and they are reached through By functions (cbrief-058)
    const others = Object.fromEntries(LENSES.filter(l => l.base !== baseOf(s.rlens)).map(l => {
      const splits = (id: Lens) => breakdown(d, L, side.path, m, id, side.drill)
      const own = splits(l.id)
      return [l.id, { reason: own.reason, some: own.level !== null || groupingsOf(l.id).some(g => g.id !== l.id && splits(g.id).level !== null) }]
    }))
    // The two measures of all the money: the selection's programs, or why it can't show them
    const fsel = flow ? flowSelection(d, L, side.path, side.drill) : null
    const whole = !side.path.length && !side.drill.length && !s.filter
    const all = fsel?.codes ? allMoneyFor(c, d, fsel.codes, whole) : null
    // Its list: one bar for each program or group in the selection, where every one of them is whole programs
    let list: MoneyList | null = null, listLevel: Col | null = null
    if (all && !side.drill.length) {
      const nodes = children(d, L, side.path, 'all')
      const kids = nodes.flatMap((n): KidRow[] => { const k = flowSelection(d, L, n.path).codes; return k ? [{ name: n.label, codes: k, path: n.path }] : [] })
      if (kids.length === nodes.length && kids.length > 1) {
        const lr = listRows(c, d, kids), own = lr.rows.filter(r => r.ownUse)
        listLevel = LEVELS[L][fullPath(d, L, side.path, 'all').length] ?? null
        list = {
          ...lr, levelName: listLevel ? LEVEL_NAMES[listLevel] ?? 'part' : 'part',
          corporateGroup: own.length === 1 && own[0].kid.codes.length === corporateAccounts(c, d.year).size,
        }
      }
    }
    // The programs and services shown, for the notes on services that moved between programs (cbrief-058, part 8)
    const units = (rows: number[], level: Col | null) => unitsShown([{ d, idx: rows }], L, side.path, side.drill, level)
    return {
      w, side, d, m, bd, others, units, listLevel, notes: placementNotes(d, L, side.path, m), f: factor(c, side.year, scale), staff: staffing.f, staffWhy: staffing.why, charges: internalCharges(d, bd.rows, m),
      fsel, all, list, allRows: flow ? select(d, L, side.path, 'all', side.drill) : null,
      book: fsel?.codes?.length === 1 ? c.book_net[String(side.year)]?.[fsel.codes[0]] : undefined,
    }
  })
  // Figures: Staffing shows only where the selection is whole programs (both of them, when comparing). Elsewhere it is
  // greyed out, or if it is on, it stays on, and One panel and Trend say why there is no figure (cbrief-061)
  const canStaff = s.mode === 'trend'
    ? trendStaff
    : figures.every(x => !x || x.staff !== null)
  const staffOn = s.staff && canStaff
  const whys = figures.flatMap(x => (x && !x.staff ? [{ w: x.w, why: x.staffWhy }] : []))
  const staffWhy = s.mode === 'trend' ? ([L, ...trendSteps.map(placedBy)].some(l => l && LENS_INFO[l]?.def.grouping === 'city') && staffPathOk(L, s.a.path, trendSteps) ? STAFF_BY_FUNCTIONS : STAFF_WHERE)
    : s.mode === 'single' ? whys[0]?.why ?? STAFF_WHERE
    : whys.every(x => x.why === STAFF_WHERE) ? `${STAFF_WHERE} Both A and B have to be one of these.`
    : `${whys.map(x => `${x.w.toUpperCase()}: ${x.why}`).join(' ')} Both A and B need to have staffing.`
  // The settings with no effect on the staffing figures shown, each with its reason
  const single = staffOn && s.mode === 'single', trending = staffOn && s.mode === 'trend'
  const gap = s.staff && !canStaff && s.mode !== 'compare'
  const offMeasure = single || trending || gap ? "Staffing has its own measures, so this has no effect on them" : ''
  const offDollars = trending && s.staffLine === 'positions' ? "Operating positions aren't in dollars" : ''
  const offPer = trending && s.staffLine !== 'positions' && s.staffLine !== 'all' ? STAFF_AVERAGES : ''
  const ready = figures.every(Boolean) && s.mode !== 'trend'
  const figs = figures.filter(Boolean) as NonNullable<(typeof figures)[number]>[]

  /** The trend's selection, with the steps that it shows. */
  const trendSide = figs[0]?.side ?? s.a, trendSaid = s.mode === 'trend' ? trendSide.drill.map(st => display(st.col, st.value)) : []

  // The two measures of all the money: each panel, or the trend, shows its bars, or why it can't have them (cbrief-061).
  // In One panel and Trend, staffing comes first. In Compare it's in the measurements, below the panels
  const flowOn = !!flow && !gap && !(staffOn && s.mode !== 'compare')
  const flowPanels = flowOn && s.mode !== 'trend'
  const flowGap = (flowOn && s.mode === 'trend' && leftData && flowSelection(leftData, L, s.a.path, trendSide.drill).why) || ''
  // The list under the staffing figures (cbrief-058, part 5): by the lens chosen. By inputs has none, and the list's place says so
  const right = s.rlens
  const listBy = (by: Lens) => staffList(c, figs[0].d, L, figs[0].side.path, figs[0].side.drill, by)
  const slist = single && figs[0]?.staff ? listBy(right) : null
  const deepest = slist?.why === STAFF_DEEPEST
  const listed = !!slist?.level && figs[0].staff!.n !== null
  const offShow = s.staff && s.mode === 'single' ? (ready && !listed ? 'There is no list of staffing figures here to chart' : '') : flowOn ? 'This measure shows its bars and its tables together' : ''
  const offBreak = flowPanels ? PARTS_OF_ITS_OWN
    : (gap || (single && figs[0]?.staff?.n === null)) && s.mode === 'single' ? STAFF_NO_PARTS : ''

  // One unit and one scale for both panels, so that bars can be compared by eye
  const amounts = flowPanels ? figs.map(x => (x.all?.total ?? 0) * x.f) : figs.flatMap(x => [x.bd.total * x.f, ...x.bd.groups.map(g => g.amount * x.f)])
  const unit = unitFor(Math.max(0, ...amounts.map(Math.abs)))
  const gv = figs.flatMap(x => x.bd.groups.map(g => (g.amount * x.f) / unit.div))
  const lo = Math.min(0, ...gv), hi = Math.max(0, ...gv)
  // The range of the bars; the chart adds room for the amounts, in pixels, once it knows its width
  const domain: [number, number] = [lo, hi]

  // A lens on the right is turned off when it splits nothing in any panel shown
  const staffOff: [Lens, string][] = !slist || deepest ? [] : LENSES.filter(l => l.base !== baseOf(right)).flatMap((l): [Lens, string][] => {
    if (isTypeLens(l.id)) return [[l.id, `${STAFF_BY_INPUTS}.`]]
    const x = listBy(l.id)
    return x.level || groupingsOf(l.id).some(g => listBy(g.id).level) ? [] : [[l.id, x.why]]
  })
  const offLenses = slist ? staffOff.map(([id]) => id)
    : LENSES.filter(l => l.base !== baseOf(s.rlens) && figs.length > 0 && figs.every(x => x.others[l.id]?.some === false)).map(l => l.id)
  const offReasons = slist ? Object.fromEntries(staffOff) : Object.fromEntries(offLenses.map(id => [id, figs.find(x => x.others[id])?.others[id].reason ?? '']))

  const selectionName = (side: Side) => pathName(L, side.path, fname)
  // Lenses that look programs up, and filters, are our groupings: the citation and downloads say which version
  // A trend of amounts counts the lens that gives its lines (cbrief-065). The other trends have only the selection's
  const partsBy = s.mode !== 'trend' ? right : s.staff || flowOn ? L : T
  // So do a trend's steps, where one is a lens's group (cbrief-069)
  const placers = [L, partsBy, ...(s.mode === 'trend' ? trendSide.drill.flatMap(st => placedBy(st) ?? []) : [])]
  const usesGroupings = !!s.filter || placers.some(l => !!LENS_INFO[l]?.lookups)
  const groupings = usesGroupings ? groupingsAsOf(c) : ''
  const cityGroupings = placers.some(l => LENS_INFO[l]?.def.grouping === 'city')
  const fileBase = (side: Side, extra: string[] = [], years = String(side.year)) => {
    return `budgetpedia-toronto-${years}${filterSlug(s.filter)}${side.path.length || extra.length ? '-' + fileSlug(side.path.length ? pathName(L, side.path) : '', extra) : ''}`
  }
  // A trend's two structures have different figures, so their files have different names (a lens under -by- says it itself)
  const restatedAs = s.mode === 'trend' && [L, ...trendSide.drill.flatMap(st => placedBy(st) ?? [])].map(l => LENS_INFO[l]?.restatedOf).find(Boolean)
  const structure = restatedAs ? `-${LENS_INFO[restatedAs].def.restated!.year}-structure` : ''
  // Services that moved between programs: in One panel, in the year of the move; in Compare, between the two years
  const years = figs.map(x => x.side.year), from = Math.min(...years), to = Math.max(...years)
  const moved = (units: Set<string>) => movesOf(c, units, m => (s.mode === 'compare' ? from < m.year && m.year <= to : m.year === from))
  /** The notes for a panel: its selection and its rows, or for a citation, its selection alone. */
  const movesFor = (x: (typeof figs)[number], alone = false) => {
    const rows = single || flowPanels ? select(x.d, L, x.side.path, 'all', x.side.drill).idx : x.bd.rows.idx
    const level = alone ? null : single ? slist?.level ?? null : flowPanels ? x.listLevel : x.bd.level
    const moves = moved(x.units(rows, level)), view = single ? 'staffing' : 'amounts'
    return alone ? movesCited(c, moves, view) : moveNotes(c, moves, view).map(n => n.text)
  }
  const citation = (w: Which): Citation | null => {
    const x = figs.find(f => f.w === w)
    if (!x || !(flowPanels ? x.all?.rows : x.bd.rows.idx.length)) return null
    const trail = x.side.drill.map(st => display(st.col, st.value)).join(' › ')
    const rev = c.revision[String(x.side.year)]
    // The measure that is really shown, with its total
    const total = (flowPanels ? x.all!.total : x.bd.total) * x.f
    return {
      text: `Budgetpedia Toronto, Henrik Bechmann, pro forma normalized statement of the City of Toronto's ${x.side.year} approved operating budget, revision ${rev}. ` +
        `${flowPanels && flow ? FLOW_NAMES[flow] : MEASURE_NAMES[x.m]}, ${selectionName(x.side)}${trail ? ' › ' + trail : ''}: ${money(total, unitFor(total))}, ${scaleWords(c, scale)}. ` +
        (flowPanels ? `${WORKED_OUT} ` : '') + movesFor(x, true).map(n => `${n} `).join('') +
        `Statement base: ${c.statement_base}.${groupings ? ` ${groupings}.` : ''} ${VERSION_WORDS}.`,
      url: location.href,
      after: retrieved(),
      revision: true,
    }
  }
  // The address of what is shown, where a side has steps of the breakdown that aren't
  const trimmed = (ready || s.mode === 'trend') && figs.some(x => x.side.drill.length < sideOf(x.w).drill.length)
    ? toQuery({ ...s, ...Object.fromEntries(figs.map(x => [x.w, x.side])) }) : null
  document.title = `${[selectionName(s.a), ...trendSaid].join(' › ')} · Dashboard · Budgetpedia Toronto`

  const year = s.a.year
  // Compare, in dollars: A and B on one scale, in the bars and in the lists
  const flowMax = Math.max(0, ...figs.map(x => (x.all?.total ?? 0) * x.f))
  const listMax = Math.max(0, ...figs.flatMap(x => (x.list?.rows ?? []).map(r => r.total * x.f)))
  const headOf = (x: (typeof figs)[number]): HeadProps => ({
    side: x.w,
    tag: s.mode === 'compare' ? x.w.toUpperCase() : undefined,
    active: s.mode === 'compare' && s.active === x.w,
    year: x.side.year, years: c.years, onYear: y => actions.year(x.w, y),
    levels: trailLevels(L, x.side.path, fname), onLevel: path => actions.pick(x.w, path),
    steps: x.side.drill, onStep: n => actions.trail(x.w, n),
  })
  const panelFor = (x: (typeof figs)[number]) => flowPanels && flow && !x.all ? (
    // A selection with nothing in the year has the breakdown's reason, which says so
    <FlowGap
      key={x.w} flow={flow} why={x.fsel?.why || x.bd.reason || ''} empty={!x.fsel?.why} head={headOf(x)}
      tint={s.mode === 'compare' ? x.w : undefined}
      onActivate={s.mode === 'compare' && s.active !== x.w ? () => go({ ...s, active: x.w }) : undefined}
    />
  ) : flowPanels && flow && x.all ? (
    <MoneyPanel
      key={x.w} flow={flow}
      tag={s.mode === 'compare' ? x.w.toUpperCase() : undefined}
      active={s.mode === 'compare' && s.active === x.w}
      onActivate={s.mode === 'compare' && s.active !== x.w ? () => go({ ...s, active: x.w }) : undefined}
      tint={s.mode === 'compare' ? x.w : undefined}
      year={x.side.year} head={headOf(x)}
      selection={selectionName(x.side)} scaleText={scaleWords(c, scale)}
      trail={x.side.drill}
      a={x.all} factor={x.f} unit={unit} percent={s.percent}
      scaleTo={s.mode === 'compare' ? flowMax : undefined} listTo={s.mode === 'compare' ? listMax : undefined}
      book={x.book} list={x.list} notes={x.notes} moves={s.mode === 'single' ? movesFor(x) : []} groupings={groupings}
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
      year={x.side.year} head={headOf(x)}
      selection={pathNames(L, x.side.path, fname)} measureName={MEASURE_NAMES[x.m]} scaleText={scaleWords(c, scale)}
      trail={x.side.drill}
      bd={x.bd} factor={x.f} unit={unit} chart={s.chart} domain={domain} shares={sharesShown(x.m)}
      notes={x.notes} moves={s.mode === 'single' ? movesFor(x) : []} groupings={groupings}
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

  // Under By inputs, A and B can each have a type selected, which sets its measure: the measurements then name both
  const bothNames = (a: Measure, b: Measure) => (a === b ? MEASURE_NAMES[a] : `${MEASURE_NAMES[a]} (A), ${MEASURE_NAMES[b].charAt(0).toLowerCase()}${MEASURE_NAMES[b].slice(1)} (B)`)
  let metrics = null
  if (s.mode === 'compare' && figs.length === 2) {
    const [A, B] = figs
    const fl = flowPanels ? flow : null
    // A side that can't have the measure: there are no amounts to compare, and only the staffing rows are left, if both have them
    const noAmounts = !!fl && !(A.all && B.all), bothStaff = !!A.staff && !!B.staff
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
    const parts = fl && !noAmounts ? PARTS[fl].map((p, i) => ({ name: p.name, a: A.all![fl][i] * A.f, b: B.all![fl][i] * B.f, any: A.all![fl][i] >= PART_FROM || B.all![fl][i] >= PART_FROM })).filter(p => p.any) : undefined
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
    const amountNotes = y0 === y1 || noAmounts ? [] : fl ? flowNotes(c, fl, [A, B].map(x => ({ d: x.d, s: x.allRows! }))).filter(applies)
      : c.trend_notes.filter(n => noteFor(n, A.m) && applies(n) && onCodes(n))
    // A note for staffing alone shows with the staffing rows (cbrief-061)
    const staffed = y0 !== y1 && A.staff && B.staff ? c.trend_notes.filter(n => staffNoteFor(n, [A.staff, B.staff]) && applies(n)) : []
    const picked = c.trend_notes.filter(n => amountNotes.includes(n) || staffed.includes(n))
    const ids = new Set(picked.map(n => n.id))
    const told = picked.filter(n => !(n.id.endsWith('-codes') && ids.has(n.id.replace(/-codes$/, ''))))
    // The services that moved between programs between the two years, for either side's selection or rows
    const units = new Set([A, B].flatMap(x => [...x.units(fl ? x.allRows!.idx : x.bd.rows.idx, fl ? x.listLevel : x.bd.level)]))
    const movedNotes = moveNotes(c, moved(units), noAmounts ? 'staffing' : bothStaff ? 'both' : 'amounts', told)
      .map(n => ({ kind: n.kind, years: n.years, text: n.text, moved: true }))
    const yearNotes = [...told.map(n => {
        const ly = /(\d{4})-budget-restated/.exec(n.source)?.[1]
        return { kind: n.kind, years: n.years, text: n.text, link: ly ? c.links[ly]?.explanation : undefined, linkYear: ly }
      }), ...movedNotes]
    const hint = A.side.year !== B.side.year && !s.real
      ? `The two years are in dollars of each year, so the difference includes inflation. Choose ${c.base_year} dollars to take it out.`
      : !fl && A.m !== B.m ? 'A and B measure different things, so the difference has no meaning by itself.' : undefined
    metrics = noAmounts && !bothStaff ? null : (
      <Metrics
        a={side(A)} b={side(B)} unit={unit} hint={hint} shares={!!fl || (sharesShown(A.m) && sharesShown(B.m))}
        noAmounts={noAmounts} parts={parts} percent={!!fl && s.percent}
        extra={[
          ...(fl && !noAmounts && [A, B].some(x => x.all!.scope !== 'city') ? ["Money that moves between programs is in each program's bar, but not in the whole City's. So the programs' shares add up to more than 100%."] : []),
          ...(!fl && (A.m === 'net' || B.m === 'net') ? [`Net operating: ${NET_NOTE}`] : []),
        ]}
        changeFrom={(scaled: number) => scaled / B.f >= MIN_BASE}
        yearNotes={yearNotes}
        shareName={fname ? `Share of all ${fname.charAt(0).toLowerCase()}${fname.slice(1)}` : undefined}
        level={!fl && A.bd.level && A.bd.level === B.bd.level ? A.bd.level : null}
        levelName={!fl && A.bd.level && A.bd.level === B.bd.level ? LEVEL_NAMES[A.bd.level] ?? null : null}
        measureName={fl ? FLOW_NAMES[fl] : bothNames(A.m, B.m)}
        staff={{ c, scale, a: A.staff, b: B.staff, first: staffOn }}
        fileName={fileBase(A.side, [], `${A.side.year}-and-${B.side.year}`)}
        csvHead={`Measurements, A: ${A.side.year}, ${selectionName(A.side)}; B: ${B.side.year}, ${selectionName(B.side)}. ${noAmounts ? 'Staffing.' : fl ? `${FLOW_NAMES[fl]}, ${scaleWords(c, scale)}. ${WORKED_OUT}` : `${bothNames(A.m, B.m)}, ${scaleWords(c, scale)}.`} ` +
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
    trending || single || gap ? `${s.mode === 'trend' ? `Trend, ${span}. ` : ''}Staffing, averages ${s.real ? `in ${c.base_year} dollars` : 'in dollars of each year'}${s.per100k ? ', positions per 100,000 population' : ''}.`
      : s.mode === 'trend' ? `Trend, ${span}, ${scaleWords(c, scale)}.` : `${flowPanels && flow ? FLOW_NAMES[flow] : listWords([...new Set(figs.map(x => MEASURE_NAMES[x.m]))]) || MEASURE_NAMES[plain]}, ${scaleWords(c, scale)}.`,
    `Programs: ${fname || 'all'}.`,
    s.mode === 'compare'
      ? `Selected by ${by(L)}: A, ${s.a.year}, ${selectionName(s.a)}; B, ${s.b.year}, ${selectionName(s.b)}.${flowOn ? '' : ` Broken down by ${by(s.rlens)}.`}`
      : s.mode === 'trend' || gap || (slist && !slist.level) || flowOn ? `Selected by ${by(L)}: ${[selectionName(s.a), ...trendSaid].join(' › ')}.${s.mode === 'trend' && partsBy !== L ? ` Broken down by ${by(partsBy)}.` : ''}` : `Selected by ${by(L)}: ${selectionName(s.a)}. Broken down by ${by(right)}.`,
  ].join(' ')
  const tintLeft = s.mode === 'compare' ? ` tinted tint-${active}` : ''

  const controls = (
    <div className="controls" role="toolbar" aria-label="Settings">
      {!PHONE && <span className="ctitle" aria-hidden="true">Settings</span>}
      <Seg label="View" value={s.mode} onChange={actions.mode} options={[['single', 'One panel'], ['compare', 'Compare A and B'], ['trend', 'Trend']]} />
      <Seg label="Figures" value={s.staff ? 'staffing' : 'amounts'} onChange={v => actions.staff(v === 'staffing')} options={[['amounts', 'Amounts'], ['staffing', 'Staffing']]}
        disabled={canStaff || s.staff ? [] : ['staffing']} reasons={{ staffing: staffWhy }} />
      <label className="ctl">
        <span>Measure</span>
        <select value={measureSet && !offMeasure ? SET : s.measure} disabled={!!offMeasure || measureSet} title={offMeasure ? offMeasure : trendFixed ? `Under “${LENS_INFO[L]?.label ?? L}”, a trend shows the statement's lines, and the type selected sets the measure` : typeSet ? 'Set by the type selected on the left' : undefined}
          onChange={e => go({ ...s, measure: e.target.value as Choice })}>
          {measureSet && !offMeasure && <option value={SET}>Set by your selection</option>}
          {CHOICES.map(m => <option key={m} value={m}>{CHOICE_NAMES[m]}</option>)}
        </select>
      </label>
      {/* How the figures are shown: on a pale band, in the second row */}
      <div className="second">
        <div className="refine">
          <Seg label="Dollars" value={s.real ? 'real' : 'nominal'} onChange={v => go({ ...s, real: v === 'real' })} off={offDollars || undefined}
            options={[['nominal', 'Of each year'], ['real', `${c.base_year} dollars`]]} />
          <label className="ctl check" title={offPer || undefined}>
            <input type="checkbox" checked={s.per100k} disabled={!!offPer} onChange={e => go({ ...s, per100k: e.target.checked })} />
            <span>Per 100,000 population</span>
          </label>
          <Seg label="Show" off={offShow || undefined} value={s.chart ? 'chart' : 'table'} onChange={v => go({ ...s, chart: v === 'chart' })} options={[['table', <><TableGlyph />Table</>], ['chart', <><ChartGlyph />Chart</>]]} />
        </div>
        {/* Not how the figures are shown but which programs they count: last, on white (Henrik, 2026-12-28) */}
        <label className="ctl apart">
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
      </div>
    </div>
  )
  const list = (
    <aside className={'left' + tintLeft}>
      {PHONE && <div className="lside" aria-hidden="true"><span className="grip" /></div>}
      <div className="lhead">
        <Seg label="Select, by lens" name="select" value={baseOf(s.lens)} onChange={v => v !== baseOf(s.lens) && actions.lens(kept.current.left[v] ?? v)} options={LENSES.map(l => [l.id, l.label])} />
        <Grouping lens={s.lens} onChange={actions.lens} />
        {s.mode === 'trend' && <YearsSeg lens={s.lens} restate={s.restate} onRestate={actions.restate} />}
        {s.mode === 'compare' && <p className="for">Selecting for panel <strong>{active.toUpperCase()}</strong>. Click a panel to select for it.</p>}
      </div>
      {leftData
        ? <Outliner key={`${L}|${s.filter}`} d={leftData} lens={L} measure={plain} selected={sideOf(active).path} factor={factor(c, leftData.year, scale)}
            rootName={fname || 'City of Toronto'} onSelect={PHONE ? path => { actions.select(path); phone.current?.slide(active) } : actions.select} arrowOnly={PHONE} follow={follow} />
        : <p className="loading">Loading {sideOf(active).year}…</p>}
    </aside>
  )
  // On a phone, Trend is wider than the screen: a step inside, or back out, shows the new chart from its left edge (cbrief-070)
  const stepped = () => { if (PHONE) phone.current?.slide('a') }
  const results = (
    <main className="right">
      {notice && <p className="linknote" role="status">{notice}</p>}
      {fv && (
        <div className="fnote">
          <p><strong>{fname}.</strong> {fv.value.note}</p>
          <details><summary>Sources</summary><p className="small">{fv.value.source}</p></details>
        </div>
      )}
      {!canStaff && !gap && <p className="staffwhy soft small">Staffing isn't available here. {staffWhy}</p>}
      {s.mode === 'trend' && (
        <Trend c={c} year={s.a.year} lens={L} path={s.a.path} drill={trendSide.drill} measure={plain} filter={s.filter} rootName={fname} scale={scale} chart={s.chart}
          flow={flowOn ? flow : null} flowGap={flowGap} percent={s.percent} onPercent={actions.percent}
          ticked={s.ticked} onTick={actions.tick} staff={s.staff ? s.staffLine : null} staffGap={gap ? staffWhy : ''} onStaff={actions.staffLine} by={T} onBy={actions.by} keptBy={v => (v === baseOf(s.lens) ? s.lens : kept.current.by[v] ?? v)}
          restate={s.restate} onRestate={actions.restate} onOpen={open => { if (Array.isArray(open)) actions.pick('a', open); else actions.drill('a', open); stepped() }}
          trail={{ side: 'a', levels: trailLevels(L, s.a.path, fname), onLevel: path => { actions.pick('a', path); stepped() }, steps: trendSide.drill, onStep: n => { actions.trail('a', n); stepped() } }}
          groupings={groupings} fileName={`${fileBase(s.a, trendSide.drill.map(st => st.value), `${c.years[0]}-${c.years[c.years.length - 1]}`)}${structure}${s.by && !s.staff && !flowOn ? `-by-${T.replace(/[^a-z0-9]+/gi, '-')}` : ''}-trend`}
          onCite={ct => setDialog({ kind: 'cite', c: ct, title: 'Cite this trend' })} />
      )}
      {s.mode !== 'trend' && (
        <>
          <BreakDown lens={right} onLens={actions.rlens} kept={v => kept.current.right[v] ?? v} reasons={offReasons}
            off={offBreak || (deepest ? STAFF_DEEPEST : undefined)} unsaid={!offBreak}>
            {flowPanels && figs.some(x => x.all) && <BarsSeg percent={s.percent} onChange={actions.percent} />}
            {single && listed && s.chart && <Seg label="Staffing" value={s.staffBars} onChange={actions.staffBars} options={STAFF_CHARTED.map((m): [StaffMeasure, string] => [m, STAFF_NAMES[m]])} />}
          </BreakDown>
          {!ready && <p className="loading">Loading…</p>}
          {ready && s.mode === 'single' && !s.staff && panelFor(figs[0])}
          {ready && gap && <StaffGap head={headOf(figs[0])} why={staffWhy} />}
          {ready && single && figs[0].staff && slist && (
            <StaffPanel c={c} f={figs[0].staff} scale={scale} groupings={groupings}
              head={headOf(figs[0])} selection={pathNames(L, figs[0].side.path, fname)} trail={figs[0].side.drill}
              list={slist} moves={movesFor(figs[0])} citeMoves={movesFor(figs[0], true)}
              fileName={`${fileBase(figs[0].side, figs[0].side.drill.map(st => st.value))}-staffing`} bars={s.chart ? s.staffBars : null}
              onDrill={st => actions.drill('a', st)}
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
          Statement base: {c.statement_base}. Revenues and expenses are shown as positive amounts, except in net operating, which is revenues less expenses, so expenses count there as negative.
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
      <Address q={trimmed} onFixed={() => redraw(n => n + 1)} />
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

// Small glyphs for the Show buttons; they take the button's text colour
const glyph = { width: 14, height: 14, viewBox: '0 0 14 14', fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, 'aria-hidden': true, className: 'glyph' } as const
function TableGlyph() {
  return <svg {...glyph}><rect x="1.5" y="2" width="11" height="10" rx="1" /><path d="M1.5 5.5h11M1.5 8.8h11M5.5 2v10" /></svg>
}
function ChartGlyph() {
  return <svg {...glyph}><path d="M1.5 12.5h11" /><rect x="2.5" y="7" width="2" height="5.5" /><rect x="6" y="3" width="2" height="9.5" /><rect x="9.5" y="5.5" width="2" height="7" /></svg>
}
