// The dashboard's state lives in its address, so that Back, bookmarks and shared links all work.
// Layout (the dividers) is kept in the browser instead, not in links.

import type { Col } from './data'
import type { Choice, Lens, Mode, Step } from './model'
import { baseOf, CHOICES, isFlow, LENS_INFO, LENSES, LEVELS, otherLens, placedBy, publishedLens } from './model'
import type { StaffChoice, StaffMeasure } from './staffing'
import RENAMES from './link-renames.json'

/**
 * The link format: v=1 in every address made from cbrief-040 on. It is not the dashboard's version (version.ts), which
 * stays out of the address. A link without v was made before; it reads the same. A later format that reads links
 * differently raises the number and keeps reading the old ones.
 */
export const LINK_FORMAT = '1'

/**
 * Names that a link may still use for something renamed since: { level, old, new }, where level is a lens's column
 * (such as "service"), or "" for any level. Read for the path, the drill steps and the ticked rows. Empty so far.
 */
const renames = RENAMES as { level: string; old: string; new: string }[]
const renamed = (level: string | null, v: string) =>
  renames.find(r => r.old === v && (!r.level || level === null || r.level === level.replace(/@.*$/, '')))?.new ?? v

export interface Side { year: number; path: string[]; drill: Step[] }

export interface State {
  lens: Lens            // the left side's lens, with its grouping: "functions.city" (model.ts, Lens)
  rlens: Lens           // the right side's lens, shared by both panels
  filter: string        // "funding:rate-supported", or '' for all rows
  restate: boolean      // trends: a lens's lookup in its last year's structure, not as each year published it, on either side
  mode: Mode
  measure: Choice       // a measure of rows, or one of the two that count all the money: "from" and "to" (cbrief-055)
  percent: boolean      // those two: each bar as percents of its own total, not in dollars
  real: boolean
  per100k: boolean
  chart: boolean
  ticked: string[] | null   // trends with many rows: the rows charted, by colour (a freed colour is ''); null for the five largest
  staff: boolean        // the staffing figures in place of the amounts, where the selection has them (cbrief-045)
  staffLine: StaffChoice   // trends: the staffing measure charted, or all three
  staffBars: StaffMeasure  // One panel's chart: the staffing measure drawn (cbrief-061)
  by: Lens | null       // trends: the lens that gives the lines, or null for the one the selection was made by (cbrief-065)
  active: 'a' | 'b'     // which panel the outliner selects for, when comparing
  a: Side
  b: Side
}

export const BASE_YEAR = 2026

/** The filters and their values, for checking addresses: set when the data loads. */
export const LENS_FILTERS: { id: string; values: string[] }[] = []

export function defaultState(): State {
  return {
    lens: 'structure', rlens: otherLens('structure'), filter: '', restate: false, mode: 'single', measure: 'expenses', percent: false,
    real: false, per100k: false, chart: false, ticked: null, staff: false, staffLine: 'positions', staffBars: 'positions', by: null, active: 'a',
    a: { year: BASE_YEAR, path: [], drill: [] },
    b: { year: BASE_YEAR - 1, path: [], drill: [] },
  }
}

const SEP = '|'
const allCols = () => new Set<string>(Object.values(LEVELS).flat())

const encPath = (p: string[]) => p.join(SEP)
const decPath = (s: string | null) => (s ? s.split(SEP) : [])
const encDrill = (d: Step[]) => d.map(s => `${s.col}:${s.value}`).join(SEP)
const steps = (s: string | null): Step[] =>
  !s ? [] : s.split(SEP).map(x => {
    const i = x.indexOf(':')
    return { col: x.slice(0, i) as Col, value: x.slice(i + 1) }
  })
/** The steps up to the first with a level that the dashboard doesn't have: the ones after it were steps inside it. */
const decDrill = (s: string | null): Step[] => {
  const all = steps(s), cols = allCols(), at = all.findIndex(x => !cols.has(x.col))
  return at < 0 ? all : all.slice(0, at)
}

/** The restated structure that a state's lenses offer: the left one's, or in a trend, the one that gives its lines or that a step is a group of. */
const restatable = (s: Pick<State, 'lens' | 'by' | 'mode'>, drill: Step[]) =>
  [s.lens, ...(s.mode === 'trend' ? [s.by, ...drill.map(placedBy)].flatMap(l => (l ? [publishedLens(l)] : [])) : [])].map(l => LENS_INFO[l]).find(i => i?.restated)?.def.restated

/** The address's name for the steps of the breakdown. */
const stepsName = (mode: string | null) => (mode === 'trend' ? 'inside' : 'drill')

export function toQuery(s: State): string {
  const q = new URLSearchParams()
  const d = defaultState()
  q.set('v', LINK_FORMAT)
  // A lens with groupings is named by the lens, and the grouping, unless it is the default: left=functions&grouping=city
  if (baseOf(s.lens) !== d.lens) q.set('left', baseOf(s.lens))
  if (groupingOf(s.lens)) q.set('grouping', groupingOf(s.lens))
  if (s.rlens !== otherLens(s.lens)) {
    q.set('right', baseOf(s.rlens))
    if (groupingOf(s.rlens)) q.set('right_grouping', groupingOf(s.rlens))
  }
  if (s.filter) q.set('filter', s.filter)
  const R = restatable(s, s.a.drill)
  if (s.restate && R) q.set('structure', String(R.year))
  if (s.mode !== d.mode) q.set('mode', s.mode)
  if (s.staff) q.set('figures', 'staffing')
  if (s.measure !== d.measure) q.set('measure', s.measure)
  if (s.percent && isFlow(s.measure)) q.set('bars', 'percent')
  if (s.real) q.set('dollars', String(BASE_YEAR))
  if (s.per100k) q.set('per', '100000')
  if (s.chart) q.set('show', 'chart')
  if (s.a.year !== d.a.year) q.set('year', String(s.a.year))
  if (s.a.path.length) q.set('select', encPath(s.a.path))
  // A trend's steps have a name of their own: older trend links carry One panel's, which did nothing there (cbrief-069)
  if (s.a.drill.length) q.set(stepsName(s.mode), encDrill(s.a.drill))
  if (s.mode === 'trend' && s.ticked) q.set('lines', encPath(s.ticked))
  if (s.mode === 'trend' && s.staff && s.staffLine !== d.staffLine) q.set('staff', s.staffLine)
  if (s.mode === 'single' && s.staff && s.chart && s.staffBars !== d.staffBars) q.set('staff', s.staffBars)
  // Not "right", which older trend links carry, and which has never meant anything there
  if (s.mode === 'trend' && s.by && s.by !== s.lens) {
    q.set('by', baseOf(s.by))
    if (groupingOf(s.by)) q.set('by_grouping', groupingOf(s.by))
  }
  if (s.mode === 'compare') {
    if (s.active === 'b') q.set('selecting', 'b')
    q.set('year2', String(s.b.year))
    if (s.b.path.length) q.set('select2', encPath(s.b.path))
    if (s.b.drill.length) q.set('drill2', encDrill(s.b.drill))
  }
  const t = q.toString()
  return t ? '?' + t.replace(/%7C/g, '|').replace(/%3A/g, ':').replace(/%40/g, '@') : ''
}

const pick = <T extends string>(v: string | null, ok: readonly T[], dflt: T): T =>
  (ok as readonly string[]).includes(v ?? '') ? (v as T) : dflt

/** A lens's grouping for the address, or '' for the default grouping and for a lens without groupings. */
const groupingOf = (lens: Lens) => {
  const def = LENS_INFO[lens]?.def
  return def?.grouping && !def.grouping_default ? def.grouping : ''
}

/** The lens id for a lens offered and a grouping named in an address: an unknown grouping gives the default. */
const withGrouping = (base: Lens, grouping: string | null) =>
  LENSES.find(l => l.id === base)?.groupings?.find(g => LENS_INFO[g.id].def.grouping === grouping)?.id ?? base

/**
 * What a link asks for that the dashboard doesn't have, in a sentence each: a grouping, a staffing measure
 * (cbrief-048, item 8), a measure (cbrief-055), or a breakdown by a level that is gone, such as the services that the
 * Budgetpedia groupings had before 1.4.0 (cbrief-058). fromQuery() opens the default instead.
 */
export function linkProblems(search: string): string[] {
  const q = new URLSearchParams(search), out: string[] = []
  const ids = LENSES.map(l => l.id)
  const left = pick(q.get('left'), ids, defaultState().lens), trend = q.get('mode') === 'trend'
  const unknown = (base: Lens, grouping: string | null) => {
    const g = LENSES.find(l => l.id === base)?.groupings
    return grouping !== null && !!g && !g.some(x => LENS_INFO[x.id].def.grouping === grouping)
  }
  // A trend's breakdown is "by", and "right" is passed over
  if (unknown(left, q.get('grouping')) || (trend && ids.includes(q.get('by') ?? '') && unknown(q.get('by')!, q.get('by_grouping'))) || (!trend && q.has('right') && unknown(pick(q.get('right'), ids, otherLens(left)), q.get('right_grouping')))) {
    out.push("This link asks for a grouping that the dashboard doesn't have, so it shows the usual one.")
  }
  if (trend && q.has('by') && !ids.includes(q.get('by')!)) {
    out.push("This link asks for a breakdown that the dashboard doesn't have, so it shows the usual one.")
  }
  const single = !trend && q.get('mode') !== 'compare' && q.get('show') === 'chart'
  if ((trend || single) && q.get('figures') === 'staffing' && q.has('staff') && !((trend ? STAFF_CHOICES : STAFF_BARS) as readonly string[]).includes(q.get('staff')!)) {
    out.push("This link asks for a staffing measure that the dashboard doesn't have, so it shows operating positions.")
  }
  if (q.has('measure') && !(CHOICES as string[]).includes(q.get('measure')!)) {
    out.push("This link asks for a measure that the dashboard doesn't have, so it shows expenses.")
  }
  const cols = allCols(), gone = [q.get(stepsName(q.get('mode'))), ...(q.get('mode') === 'compare' ? [q.get('drill2')] : [])].flatMap(d => steps(d).find(x => !cols.has(x.col)) ?? [])
  if (gone.some(x => x.col === 'service@functions')) {
    out.push(`This link asks for a breakdown by service in the Budgetpedia groupings, which show whole programs only, so it stops above “${gone.find(x => x.col === 'service@functions')!.value.trim()}”.`)
  } else if (gone.length) out.push("This link asks for a breakdown that the dashboard doesn't have, so it stops above it.")
  return out
}

const STAFF_BARS = ['positions', 'pay', 'support', 'total'] as const
const STAFF_CHOICES = [...STAFF_BARS, 'all'] as const

export function fromQuery(search: string, years: number[]): State {
  const q = new URLSearchParams(search)
  const d = defaultState()
  const year = (v: string | null, dflt: number) => {
    const n = Number(v)
    return years.includes(n) ? n : dflt
  }
  const ids = LENSES.map(l => l.id)
  const lens = withGrouping(pick(q.get('left'), ids, d.lens), q.get('grouping'))
  const filter = q.get('filter') ?? ''
  const fi = filter.indexOf(':')
  const knownFilter = fi > 0 && LENS_FILTERS.some(f => f.id === filter.slice(0, fi) && f.values.includes(filter.slice(fi + 1)))
  const mode = pick(q.get('mode'), ['single', 'compare', 'trend'] as const, d.mode)
  const asked = mode === 'trend' && ids.includes(q.get('by') ?? '') ? withGrouping(q.get('by')!, q.get('by_grouping')) : null
  const by = asked === lens ? null : asked, drill = decDrill(q.get(stepsName(mode)))
  const s: State = {
    lens,
    rlens: q.has('right') ? withGrouping(pick(q.get('right'), ids, otherLens(lens)), q.get('right_grouping')) : otherLens(lens),
    filter: knownFilter ? filter : '',
    restate: q.has('structure') && q.get('structure') === String(restatable({ lens, by, mode }, drill)?.year),
    mode,
    measure: pick(q.get('measure'), CHOICES, d.measure),
    percent: q.get('bars') === 'percent',
    real: q.has('dollars'),
    per100k: q.get('per') === '100000',
    chart: q.get('show') === 'chart',
    // "lines=" with nothing after it means that no row is ticked
    ticked: mode === 'trend' && q.has('lines') ? decPath(q.get('lines')) : null,
    staff: q.get('figures') === 'staffing',
    staffLine: mode === 'trend' ? pick(q.get('staff'), STAFF_CHOICES, d.staffLine) : d.staffLine,
    staffBars: mode === 'single' ? pick(q.get('staff'), STAFF_BARS, d.staffBars) : d.staffBars,
    by,
    active: q.get('selecting') === 'b' ? 'b' : 'a',
    a: { year: year(q.get('year'), d.a.year), path: decPath(q.get('select')), drill },
    b: { year: year(q.get('year2'), d.b.year), path: decPath(q.get('select2')), drill: decDrill(q.get('drill2')) },
  }
  if (s.mode === 'compare' && !q.has('year2')) {
    // A link that asks for a comparison without saying what B is: the same selection, the year before
    s.b = { year: years.includes(s.a.year - 1) ? s.a.year - 1 : s.a.year + 1, path: s.a.path, drill: s.a.drill }
  }
  if (s.mode !== 'compare') s.b = { ...s.b, path: s.a.path, drill: [] }
  if (renames.length) {
    const levels = LEVELS[(s.restate && LENS_INFO[s.lens]?.restated) || s.lens] ?? []
    for (const side of [s.a, s.b]) {
      side.path = side.path.map((v, i) => renamed(levels[i] ?? '', v))
      side.drill = side.drill.map(x => ({ ...x, value: renamed(x.col, x.value) }))
    }
    s.ticked = s.ticked?.map(v => renamed(null, v)) ?? null
  }
  return s
}
