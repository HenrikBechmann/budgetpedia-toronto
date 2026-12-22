// The dashboard's arithmetic. Components never add things up themselves:
// they ask here, and charts get finished figures.

import type { Col, Common, LensDef, LensFile, YearData } from './data'
import { label } from './data'

/** A lens's id, from mappings/lenses.csv: "structure", "inputs", "organization", or a restated variant such as "organization@2026". */
export type Lens = string
export type Measure = 'expenses' | 'revenues' | 'transfers' | 'net'
export type Mode = 'single' | 'compare' | 'trend'
export interface Step { col: Col; value: string }

/**
 * The lenses, filled from lenses.json when the data loads (registerLenses). LENSES lists those offered,
 * in their order; LEVELS has the levels of each lens from the top, restated variants included. The outliner
 * goes down each branch as far as its rows split: its edges are ragged.
 */
export interface LensInfo { id: Lens; label: string; sentence: string; def: LensDef; lookups: number; restated?: Lens; restatedOf?: Lens }
export const LENSES: LensInfo[] = []
export const LENS_INFO: Record<Lens, LensInfo> = {}
export const LEVELS: Record<Lens, Col[]> = {}
export const LEVEL_NAMES: Record<Col, string> = {}

export function registerLenses(f: LensFile) {
  if (LENSES.length) return
  for (const def of f.lenses) {
    const cols = def.levels.map(v => v.column), lookups = def.levels.filter(v => v.lookup).length
    def.levels.forEach(v => { LEVEL_NAMES[v.column] ??= v.name })
    const info: LensInfo = { id: def.id, label: def.label, sentence: def.in_sentence, def, lookups }
    LEVELS[def.id] = cols
    LENS_INFO[def.id] = info
    LENSES.push(info)
    const R = def.restated
    if (R) {
      const sfx = `@${R.year}`
      const rcols = cols.map((c, i) => (i <= lookups ? c + sfx : c))   // the lookup levels and the program
      rcols.forEach((c, i) => { LEVEL_NAMES[c] = def.levels[i].name })
      LEVELS[R.id] = rcols
      LENS_INFO[R.id] = { id: R.id, label: `${def.label}, in the ${R.year} structure`, sentence: `${def.in_sentence}, in the ${R.year} structure`, def, lookups, restatedOf: def.id }
      info.restated = R.id
    }
  }
}

/** The lens that starts with our statement's types: picking a type there sets the measure. */
export const isTypeLens = (lens: Lens) => LEVELS[lens]?.[0] === 'type'

/** The first lens offered that isn't the given one: the right side's default. */
export const otherLens = (lens: Lens) => LENSES.find(l => l.id !== lens)?.id ?? lens

export const MEASURE_NAMES: Record<Measure, string> = {
  expenses: 'Expenses', revenues: 'Revenues', transfers: 'Internal transfers', net: 'Net cost (expenses less revenues)',
}

const TYPE_NAMES: Record<string, string> = { expense: 'Expenses', revenue: 'Revenues', transfer: 'Internal transfers' }
const TYPE_MEASURE: Record<string, Measure> = { expense: 'expenses', revenue: 'revenues', transfer: 'transfers' }
const TYPE_ORDER = ['revenue', 'expense', 'transfer']

/** A label for people. The City's own label stays in the data and in the rows view. */
export function display(col: Col, v: string): string {
  if (col === 'type') return TYPE_NAMES[v] ?? v
  // Labels with a stray prefix are already corrected on loading, from mappings/display-labels.csv
  return v.trim()
}

/** The measure that applies: an inputs selection below the top fixes it. */
export function effectiveMeasure(lens: Lens, path: string[], m: Measure): Measure {
  if (isTypeLens(lens) && path.length > 0) return TYPE_MEASURE[path[0]] ?? m
  return m
}

/** A row's value under a measure, or null if the measure leaves it out. Revenues are shown as positive amounts. */
export function rowValue(d: YearData, r: number, m: Measure): number | null {
  const t = label(d, 'type', r)
  const a = d.amount[r]
  switch (m) {
    case 'expenses': return t === 'expense' ? a : null
    case 'revenues': return t === 'revenue' ? -a : null
    case 'transfers': return t === 'transfer' ? a : null
    case 'net': return t === 'transfer' ? null : a
  }
}

export interface Selected { idx: number[]; val: number[] }

/** The rows of a selection: the left lens's path, the measure, and any drill steps. */
export function select(d: YearData, lens: Lens, path: string[], m: Measure, drill: Step[] = []): Selected {
  const conds: [Int32Array, number][] = []
  const levels = LEVELS[lens]
  for (let i = 0; i < path.length; i++) {
    const k = d.labels[levels[i]].indexOf(path[i])
    if (k < 0) return { idx: [], val: [] }
    conds.push([d.cols[levels[i]], k])
  }
  for (const s of drill) {
    const k = d.labels[s.col].indexOf(s.value)
    if (k < 0) return { idx: [], val: [] }
    conds.push([d.cols[s.col], k])
  }
  const idx: number[] = [], val: number[] = []
  outer: for (let r = 0; r < d.n; r++) {
    for (const [col, k] of conds) if (col[r] !== k) continue outer
    const v = rowValue(d, r, m)
    if (v === null) continue
    idx.push(r); val.push(v)
  }
  return { idx, val }
}

export interface Group { value: string; amount: number; count: number }

/** Adds up the selected rows by a column. */
export function groupBy(d: YearData, s: Selected, col: Col): Group[] {
  const sums = new Map<number, Group>()
  const c = d.cols[col]
  for (let i = 0; i < s.idx.length; i++) {
    const k = c[s.idx[i]]
    let g = sums.get(k)
    if (!g) { g = { value: d.labels[col][k], amount: 0, count: 0 }; sums.set(k, g) }
    g.amount += s.val[i]; g.count++
  }
  const out = [...sums.values()]
  if (col === 'type') out.sort((a, b) => TYPE_ORDER.indexOf(a.value) - TYPE_ORDER.indexOf(b.value))
  else out.sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount))
  return out
}

const distinct = (d: YearData, s: Selected, col: Col) => {
  const c = d.cols[col], seen = new Set<number>()
  for (const r of s.idx) { seen.add(c[r]); if (seen.size > 1) break }
  return seen.size
}

/**
 * A looked-up level that is blank takes the next level's value (data.ts, addLookup): under an area with no agencies,
 * the "agency" of each row is its program. Such a level adds nothing, and naming it would mislead, so it is passed over.
 */
function copiesNext(d: YearData, s: Selected, lens: Lens, i: number): boolean {
  const levels = LEVELS[lens]
  if (i >= (LENS_INFO[lens]?.lookups ?? 0) || i + 1 >= levels.length) return false
  const a = levels[i], b = levels[i + 1]
  for (const r of s.idx) if (label(d, a, r) !== label(d, b, r)) return false
  return true
}

export interface Breakdown {
  level: Col | null          // the column the panel breaks down by, or null if nothing splits
  groups: Group[]
  total: number
  rows: Selected
  reason?: string             // why there is nothing to break down
}

/**
 * The right side: the selection's rows broken down by the right lens, after the drill steps.
 * A level where everything has the same value is skipped.
 */
export function breakdown(d: YearData, leftLens: Lens, path: string[], m: Measure, rightLens: Lens, drill: Step[]): Breakdown {
  const rows = select(d, leftLens, path, m, drill)
  const total = rows.val.reduce((a, b) => a + b, 0)
  const levels = LEVELS[rightLens]
  let start = rightLens === leftLens ? path.length : 0
  for (const s of drill) start = Math.max(start, levels.indexOf(s.col) + 1)
  if (rows.idx.length === 0) {
    const lv = LEVELS[leftLens]
    const missing = path.findIndex((v, i) => !d.labels[lv[i]].includes(v))
    const reason = missing >= 0
      ? `${display(lv[missing], path[missing])} isn't in the ${d.year} budget under this name. Names change between years, and matching them is still to come.`
      : 'Nothing in this selection for this measure.'
    return { level: null, groups: [], total, rows, reason }
  }
  for (let i = start; i < levels.length; i++) {
    if (distinct(d, rows, levels[i]) > 1 && !copiesNext(d, rows, rightLens, i)) return { level: levels[i], groups: groupBy(d, rows, levels[i]), total, rows }
  }
  const last = levels[Math.min(Math.max(start, 0), levels.length - 1)]
  const reason = start >= levels.length
    ? 'This is already the lowest level of this lens.'
    : `Everything here is in one ${LEVEL_NAMES[last] ?? last}, so this lens has nothing to split.`
  return { level: null, groups: [], total, rows, reason }
}

/** Keeps the drill steps that still exist after the selection changes, and drops the rest. */
export function keepDrill(d: YearData, leftLens: Lens, path: string[], m: Measure, drill: Step[]): Step[] {
  const kept: Step[] = []
  for (const s of drill) {
    const next = [...kept, s]
    if (select(d, leftLens, path, m, next).idx.length === 0) break
    kept.push(s)
  }
  return kept
}

export interface Node { path: string[]; label: string; amount: number; hasChildren: boolean; code?: string }

/**
 * The outliner's children of a path, down to the commitment items. A level with a single item is skipped,
 * and a branch ends where its rows no longer split, so the outliner is ragged, as the City's structure is.
 */
export function children(d: YearData, lens: Lens, path: string[], m: Measure): Node[] {
  const levels = LEVELS[lens], depth = levels.length
  if (path.length >= depth) return []
  if (isTypeLens(lens) && path.length === 0) {
    // All three types are listed whatever the measure: picking one sets the measure
    return TYPE_ORDER.map(t => ({ t, sel: select(d, lens, [t], TYPE_MEASURE[t]) })).filter(x => x.sel.idx.length > 0).map(({ t, sel }) =>
      ({ path: [t], label: TYPE_NAMES[t], amount: sel.val.reduce((a, b) => a + b, 0), hasChildren: true }))
  }
  // Under a lens that looks up its top levels by program code, a node that has reached the program knows its code
  const lookups = LENS_INFO[lens]?.lookups ?? 0
  const sel = select(d, lens, path, effectiveMeasure(lens, path, m))
  const out: Node[] = []
  for (const g of groupBy(d, sel, levels[path.length])) {
    let p = [...path, g.value]
    let sub = select(d, lens, p, effectiveMeasure(lens, p, m))
    while (p.length < depth && distinct(d, sub, levels[p.length]) === 1) {
      p = [...p, label(d, levels[p.length], sub.idx[0])]
    }
    if (p.length > path.length + 1) sub = select(d, lens, p, effectiveMeasure(lens, p, m))
    const more = p.length < depth && distinct(d, sub, levels[p.length]) > 1
    const code = lookups && p.length > lookups && sub.idx.length ? label(d, 'program_code', sub.idx[0]) : undefined
    out.push({ path: p, label: display(levels[path.length], g.value), amount: g.amount, hasChildren: more, code })
  }
  return out
}

/** A readable name for a selection path. With a filter on, its name comes first: "Rate-supported programs › Toronto Water". */
export function pathName(lens: Lens, path: string[], filterName = ''): string {
  if (path.length === 0) return filterName || 'City of Toronto'
  const levels = LEVELS[lens]
  const shown = path.map((v, i) => display(levels[i], v)).filter(v => v !== 'Not assigned')
  // Repeated names, such as a program with one service of the same name, are shown once
  const name = shown.filter((v, i) => v !== shown[i - 1]).join(' › ')
  return filterName ? `${filterName} › ${name}` : name
}

// Filters: one at a time, as "filter:value", applied to the rows before anything else (data.ts, filtered)

export function filterValue(c: Common, filter: string) {
  if (!filter) return null
  const i = filter.indexOf(':')
  const f = c.lensFile.filters.find(x => x.id === filter.slice(0, i))
  const v = f?.values.find(x => x.value === filter.slice(i + 1))
  return f && v ? { filter: f, value: v } : null
}

/** "Rate-supported programs": filters give values to program codes, so what they keep is programs. */
export const filterName = (c: Common, filter: string) => {
  const fv = filterValue(c, filter)
  return fv ? `${fv.value.label} programs` : ''
}

export const filterSlug = (filter: string) => (filter ? '-' + filter.slice(filter.indexOf(':') + 1) : '')

/** "December 21, 2026", the date of the last change to the files that define the lenses and filters. */
export function groupingsAsOf(c: Common): string {
  const g = c.lensFile.groupings_as_of
  const d = g.date ? new Date(g.date + 'T12:00:00').toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' }) : ''
  if (!d) return 'Groupings from mapping files not yet committed'
  return `Groupings as of ${d}${g.complete ? '' : ', with changes not yet committed'}`
}

/** The notes for a selection under a lens that looks up by program code: the placement's note, and the lens's notes on that code. */
export function placementNotes(d: YearData, lens: Lens, path: string[], m: Measure): { mark: boolean; ours: boolean; text: string }[] {
  const info = LENS_INFO[lens]
  if (!info?.lookups || path.length <= info.lookups) return []
  const s = select(d, lens, path, effectiveMeasure(lens, path, m))
  if (!s.idx.length) return []
  const code = label(d, 'program_code', s.idx[0])
  const y = String(info.restatedOf ? info.def.restated!.year : d.year)
  const out = []
  const note = info.def.notes_by_code?.[y]?.[code], ours = !!info.def.ours?.[y]?.[code]
  if (note) out.push({ mark: true, ours, text: note })
  for (const n of info.def.notes) if (n.codes.includes(code)) out.push({ mark: false, ours: false, text: n.text })
  return out
}

// Scaling: nominal or base-year dollars, total or per 100,000 population

export interface Scale { real: boolean; per100k: boolean }

export function factor(c: Common, year: number, s: Scale): number {
  let f = 1
  if (s.real) f *= c.price_index[c.base_year] / c.price_index[year]
  if (s.per100k) f *= 100000 / c.population[year]
  return f
}

export function scaleWords(c: Common, s: Scale): string {
  const parts = []
  parts.push(s.real ? `in ${c.base_year} dollars` : 'in dollars of each year')
  if (s.per100k) parts.push('per 100,000 population')
  return parts.join(', ')
}

/** Money, in a unit suited to the largest figure shown with it. */
export function unitFor(max: number): { div: number; suffix: string; digits: number } {
  const a = Math.abs(max)
  if (a >= 1e8) return { div: 1e6, suffix: 'M', digits: 1 }
  if (a >= 1e6) return { div: 1e6, suffix: 'M', digits: 2 }
  if (a >= 1e4) return { div: 1e3, suffix: 'K', digits: 1 }
  return { div: 1, suffix: '', digits: 0 }
}

export function money(v: number, u = unitFor(v)): string {
  const n = v / u.div
  const s = Math.abs(n).toLocaleString('en-CA', { minimumFractionDigits: u.digits, maximumFractionDigits: u.digits })
  return `${n < 0 ? '−' : ''}$${s}${u.suffix}`
}

export function pct(v: number | null, digits = 1): string {
  if (v === null || !isFinite(v)) return '–'
  return `${v < 0 ? '−' : ''}${Math.abs(v * 100).toFixed(digits)}%`
}

/**
 * Shares mean nothing where amounts of both signs are added up, as in net cost and internal transfers,
 * and a percentage change means nothing from a negative or very small amount (Henrik, 2026-12-22).
 */
export const sharesShown = (m: Measure) => m === 'expenses' || m === 'revenues'
export const NO_SHARES = 'Not shown: amounts here can be negative, so shares would mislead.'
/** The smallest earlier amount, in dollars of its own year, that a percentage change is shown from. */
export const MIN_BASE = 1e6
export const NO_CHANGE = 'Not shown: the amount in B is negative or under $1 million.'

/** The lenses that place programs by their code, named as in a sentence: ["org units"] (mappings/lenses.csv, in_sentence). */
export const lookupLensNames = () => LENSES.filter(l => l.lookups).map(l => l.sentence)

/** "a", "a and b", "a, b and c" (or "or"). */
export function listWords(items: string[], word = 'and'): string {
  return items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ${word} ${items[items.length - 1]}`
}

/** The City's total for a measure, to give a selection's share. */
export function cityTotal(d: YearData, m: Measure): number {
  let t = 0
  for (let r = 0; r < d.n; r++) { const v = rowValue(d, r, m); if (v !== null) t += v }
  return t
}

// Trends: the statement's lines over the years, for the whole City

export interface Series { name: string; values: (number | null)[] }

export function trendSeries(c: Common, path: string[]): { series: Series[]; reason?: string } {
  const years = c.years
  const pick = (f: (y: number) => number | null) => years.map(f)
  const stmt = (y: number) => c.statements[String(y)]
  const find = (y: number, section: string, item: string, group: string) =>
    stmt(y).find(s => s.section === section && s.item === item && s.group === group)?.amount ?? null
  const neg = (v: number | null) => (v === null ? null : -v)
  if (path.length === 0) {
    return { series: [
      { name: 'Revenues', values: pick(y => neg(find(y, 'Operating', 'Revenues', ''))) },
      { name: 'Expenses', values: pick(y => find(y, 'Operating', 'Expenses', '')) },
      { name: 'Operating surplus', values: pick(y => neg(find(y, 'Operating', 'Operating surplus', ''))) },
    ] }
  }
  if (path.length > 2) return { series: [], reason: BY_NAME.inputs }
  const [type, line] = path
  const names = new Set<string>()
  for (const y of years) for (const s of stmt(y)) {
    if (type === 'revenue' && s.item === 'Revenues' && s.group) names.add(s.group)
    if (type === 'expense' && s.item === 'Expenses' && s.group) names.add(s.group)
    if (type === 'transfer' && s.section === 'Internal transfers' && !s.item.startsWith('Net ')) names.add(s.item)
  }
  const value = (y: number, n: string) => {
    if (type === 'revenue') return neg(find(y, 'Operating', 'Revenues', n))
    if (type === 'expense') return find(y, 'Operating', 'Expenses', n)
    return find(y, 'Internal transfers', n, '')
  }
  const list = line ? [line] : [...names]
  return { series: list.map(n => ({ name: n, values: pick(y => value(y, n)) })) }
}

/**
 * Why a trend is a table and not a chart: its rows are matched across years by name only, and names change.
 * The levels named here are the ones the About text says are still to be matched.
 */
export const BY_NAME = {
  inputs: "The City's categories and sub-categories aren't matched across years yet, so this trend is a table, not a chart. It shows what each year's budget has under the same name.",
  programs: "Services and activities aren't matched across years yet, so this trend is a table, not a chart. It shows what each year's budget has under the same name.",
}

// Trends with many rows: which ones are charted

/** A chart has room for this many lines with names; with more rows, it shows this many of the largest, and adds up the rest. */
export const MAX_LINES = 6, TOP_LINES = 5

/** The largest rows by the latest year's amount, as names. Rows with no amount that year come last. */
function largest(rows: Series[], n: number): string[] {
  const latest = (s: Series) => s.values[s.values.length - 1]
  return rows.map((s, i) => ({ s, i, v: latest(s) }))
    .sort((a, b) => (b.v === null ? -1 : Math.abs(b.v)) - (a.v === null ? -1 : Math.abs(a.v)) || a.i - b.i)
    .slice(0, n).map(x => x.s.name)
}

/** The ticked rows as a list of places, each with a row's name or ''. A name that isn't among the rows, or comes twice, is dropped. */
function places(rows: Series[], ticked: string[] | null): string[] {
  const seen = new Set<string>()
  return (ticked ?? largest(rows, TOP_LINES)).slice(0, MAX_LINES).map(n => {
    if (seen.has(n) || !rows.some(r => r.name === n)) return ''
    seen.add(n)
    return n
  })
}

export interface Charted {
  many: boolean                 // more rows than a chart has room for: some are added up as "Other"
  slots: (Series | null)[]      // the rows charted; a row's place in the list gives its colour
  other: Series | null          // the rest, added up
}

/**
 * The rows a trend charts. Up to six rows: all of them. Seven or more: the ticked rows, or the five largest by the
 * latest year's amount if none have been chosen, and "Other" for the rest added up.
 * A ticked row keeps its place, and so its colour, when other rows are ticked or unticked.
 */
export function chartedRows(rows: Series[], ticked: string[] | null): Charted {
  if (rows.length <= MAX_LINES) return { many: false, slots: rows, other: null }
  const at = places(rows, ticked)
  const slots = at.map(n => rows.find(r => r.name === n) ?? null)
  const rest = rows.filter(r => !at.includes(r.name))
  const values = rows[0].values.map((_, i) => {
    const vs = rest.map(r => r.values[i]).filter((v): v is number => v !== null)
    return vs.length ? vs.reduce((a, b) => a + b, 0) : null
  })
  const name = rows.some(r => r.name.trim().toLowerCase() === 'other') ? 'All other rows' : 'Other'
  return { many: true, slots, other: rest.length ? { name, values } : null }
}

/** Ticks or unticks a row. A newly ticked row takes the first free place; with six ticked, nothing changes. */
export function tickRow(rows: Series[], ticked: string[] | null, name: string): string[] {
  const at = places(rows, ticked)
  const i = at.indexOf(name)
  if (i >= 0) at[i] = ''
  else {
    const free = at.indexOf('')
    if (free >= 0) at[free] = name
    else if (at.length < MAX_LINES) at.push(name)
  }
  while (at.length && at[at.length - 1] === '') at.pop()
  return at
}

/**
 * Below the statement's lines: the selection and the level under it, year by year,
 * matched by the City's labels as shown. A label missing from a year gives null.
 */
export function labelTrend(ds: YearData[], lens: Lens, path: string[], measure: Measure = 'expenses'): { level: Col | null; total: Series; parts: Series[] } {
  const m = effectiveMeasure(lens, path, measure)
  const sel = ds.map(d => select(d, lens, path, m))
  let at = path.length
  while (at < LEVELS[lens].length - 1 && ds.every((d, i) => copiesNext(d, sel[i], lens, at))) at++
  const level = LEVELS[lens][at] ?? null
  const total: Series = { name: path[path.length - 1] ?? '', values: [] }
  const sums = new Map<string, (number | null)[]>()
  ds.forEach((d, i) => {
    const s = sel[i]
    total.values.push(s.idx.length ? s.val.reduce((a, b) => a + b, 0) : null)
    if (level) for (const g of groupBy(d, s, level)) {
      let v = sums.get(g.value)
      if (!v) { v = ds.map(() => null); sums.set(g.value, v) }
      v[i] = g.amount
    }
  })
  const last = (v: (number | null)[]) => [...v].reverse().find(x => x !== null) ?? 0
  const parts = [...sums.entries()].map(([name, values]) => ({ name, values }))
    .sort((a, b) => Math.abs(last(b.values)) - Math.abs(last(a.values)))
  return { level, total, parts }
}

/** The statement's lines from the rows, for when a filter is on: the same as trendSeries for the whole City. */
export function rowTrendSeries(ds: YearData[], path: string[]): Series[] {
  const sum = (d: YearData, f: (r: number) => boolean) => { let t = 0; for (let r = 0; r < d.n; r++) if (f(r)) t += d.amount[r]; return t }
  const typeIs = (d: YearData, r: number, t: string) => label(d, 'type', r) === t
  if (path.length === 0) {
    const rev = ds.map(d => -sum(d, r => typeIs(d, r, 'revenue'))), exp = ds.map(d => sum(d, r => typeIs(d, r, 'expense')))
    return [
      { name: 'Revenues', values: rev }, { name: 'Expenses', values: exp },
      { name: 'Operating surplus', values: rev.map((v, i) => v - exp[i]) },
    ]
  }
  const [type, line] = path
  const sign = type === 'revenue' ? -1 : 1
  const names: string[] = []
  for (const d of ds) for (let r = 0; r < d.n; r++) {
    if (!typeIs(d, r, type)) continue
    const l = label(d, 'line', r)
    if (!names.includes(l)) names.push(l)
  }
  return (line ? [line] : names).map(n => ({
    name: n,
    values: ds.map(d => {
      let t = 0, any = false
      for (let r = 0; r < d.n; r++) if (typeIs(d, r, type) && label(d, 'line', r) === n) { t += d.amount[r]; any = true }
      return any ? sign * t : null
    }),
  }))
}

/**
 * A citation in three parts, so the link can be a live link where it is printed (Save as PDF):
 * the words before the address, the address of this view, and what follows it (the date retrieved).
 */
export interface Citation { text: string; url: string; after: string }
export const citationString = (x: Citation) => `${x.text} ${x.url}${x.after}`
export const today = () => new Date().toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })
export const retrieved = () => ` (retrieved ${today()}).`
