// The dashboard's arithmetic. Components never add things up themselves:
// they ask here, and charts get finished figures.

import type { Col, Common, YearData } from './data'
import { label } from './data'

export type Lens = 'inputs' | 'structure'
export type Measure = 'expenses' | 'revenues' | 'transfers' | 'net'
export type Mode = 'single' | 'compare' | 'trend'
export interface Step { col: Col; value: string }

/** The levels of each lens, from the top. The outliner goes down each branch as far as its rows split: its edges are ragged. */
export const LEVELS: Record<Lens, Col[]> = {
  inputs: ['type', 'line', 'category', 'sub_category', 'commitment_item'],
  structure: ['program', 'service', 'activity', 'commitment_item'],
}

export const LENS_NAMES: Record<Lens, string> = { inputs: 'Inputs (type of revenue or expense)', structure: 'Structure (program, service, activity)' }
export const LENS_SHORT: Record<Lens, string> = { inputs: 'inputs', structure: 'program' }

export const LEVEL_NAMES: Partial<Record<Col, string>> = {
  type: 'type', line: 'statement line', category: "City's category", sub_category: 'sub-category',
  commitment_item: 'commitment item', program: 'program', service: 'service', activity: 'activity',
}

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
  if (lens === 'inputs' && path.length > 0) return TYPE_MEASURE[path[0]] ?? m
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
    if (distinct(d, rows, levels[i]) > 1) return { level: levels[i], groups: groupBy(d, rows, levels[i]), total, rows }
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

export interface Node { path: string[]; label: string; amount: number; hasChildren: boolean }

/**
 * The outliner's children of a path, down to the commitment items. A level with a single item is skipped,
 * and a branch ends where its rows no longer split, so the outliner is ragged, as the City's structure is.
 */
export function children(d: YearData, lens: Lens, path: string[], m: Measure): Node[] {
  const levels = LEVELS[lens], depth = levels.length
  if (path.length >= depth) return []
  if (lens === 'inputs' && path.length === 0) {
    // All three types are listed whatever the measure: picking one sets the measure
    return TYPE_ORDER.filter(t => d.labels.type.includes(t)).map(t => {
      const sel = select(d, lens, [t], TYPE_MEASURE[t])
      return { path: [t], label: TYPE_NAMES[t], amount: sel.val.reduce((a, b) => a + b, 0), hasChildren: true }
    })
  }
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
    out.push({ path: p, label: display(levels[path.length], g.value), amount: g.amount, hasChildren: more })
  }
  return out
}

/** A readable name for a selection path. */
export function pathName(lens: Lens, path: string[]): string {
  if (path.length === 0) return 'City of Toronto'
  const levels = LEVELS[lens]
  const shown = path.map((v, i) => display(levels[i], v)).filter(v => v !== 'Not assigned')
  // Repeated names, such as a program with one service of the same name, are shown once
  return shown.filter((v, i) => v !== shown[i - 1]).join(' › ')
}

// Scaling: nominal or base-year dollars, total or per 100,000 people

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
  if (s.per100k) parts.push('per 100,000 people')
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
  if (path.length > 2) return { series: [], reason: "Charts go down to the statement's lines. Below them, the City's categories change between years, so here is a table of what each year's budget shows." }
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
 * Below the statement's lines: the selection and the level under it, year by year,
 * matched by the City's labels as shown. A label missing from a year gives null.
 */
export function labelTrend(ds: YearData[], path: string[]): { level: Col | null; total: Series; parts: Series[] } {
  const m = effectiveMeasure('inputs', path, 'expenses')
  const level = LEVELS.inputs[path.length] ?? null
  const total: Series = { name: path[path.length - 1], values: [] }
  const sums = new Map<string, (number | null)[]>()
  ds.forEach((d, i) => {
    const s = select(d, 'inputs', path, m)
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
