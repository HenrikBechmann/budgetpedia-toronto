// The dashboard's arithmetic. Components never add things up themselves:
// they ask here, and charts get finished figures.

import type { Col, Common, LensDef, LensFile, TrendNote, YearData } from './data'
import { label } from './data'
import type { Flow } from './allmoney'

/**
 * A lens's id, from mappings/lenses.csv: "structure", "inputs", "organization", or a restated variant such as
 * "organization@2026", or one of a lens's groupings: "functions" (its default grouping) or "functions.city".
 */
export type Lens = string
export type Measure = 'expenses' | 'revenues' | 'transfers' | 'net'
/** A measure, or every row whatever its type: for finding what a link names, which doesn't depend on the measure. */
export type RowMeasure = Measure | 'all'
export type Mode = 'single' | 'compare' | 'trend'
export interface Step { col: Col; value: string }

/**
 * The lenses, filled from lenses.json when the data loads (registerLenses). LENSES lists those offered,
 * in their order; LEVELS has the levels of each lens from the top, restated variants included. The outliner
 * goes down each branch as far as its rows split: its edges are ragged.
 */
/**
 * lookups: how many levels come from the lens's lookup. key: the code column the lookup is by, and keyAt the level that
 * holds it (the program under the Organization lens, the service under By functions): a node at or below it knows its code.
 * base: the lens offered, for a lens with groupings; groupings lists them, on the lens offered.
 */
export interface LensInfo {
  id: Lens; label: string; sentence: string; def: LensDef; lookups: number; key: Col; keyAt: number
  restated?: Lens; restatedOf?: Lens; base: Lens; groupings?: { id: Lens; label: string }[]
}
export const LENSES: LensInfo[] = []
export const LENS_INFO: Record<Lens, LensInfo> = {}
export const LEVELS: Record<Lens, Col[]> = {}
export const LEVEL_NAMES: Record<Col, string> = {}

export function registerLenses(f: LensFile) {
  if (LENSES.length) return
  for (const def of f.lenses) {
    const lookups = def.levels.filter(v => v.lookup).length, key = def.key ?? 'program_code'
    // A lens looked up by service code has its own service column, which names a repeated service with its program (data.ts)
    const cols = def.levels.map(v => (def.key_level === 'service' && v.column === 'service' ? `service@${def.id}` : v.column))
    def.levels.forEach((v, i) => { LEVEL_NAMES[cols[i]] ??= v.name })
    const keyAt = lookups ? cols.findIndex(c => codeCol(c) === key) : 0
    const base = def.base ?? def.id
    const info: LensInfo = {
      id: def.id, label: def.label, def, lookups, key, keyAt, base,
      sentence: def.grouping_label ? `${def.in_sentence} (${def.grouping_label})` : def.in_sentence,
    }
    LEVELS[def.id] = cols
    LENS_INFO[def.id] = info
    // A lens is offered once, by its default grouping, which lists the others
    const offered = LENSES.find(l => l.base === base)
    if (offered) offered.groupings!.push({ id: def.id, label: def.grouping_label ?? def.label })
    else {
      if (def.grouping_label) info.groupings = [{ id: def.id, label: def.grouping_label }]
      LENSES.push(info)
    }
    const R = def.restated
    if (R) {
      const sfx = `@${R.year}`
      const rcols = cols.map((c, i) => (i <= lookups ? c + sfx : c))   // the lookup levels and the program
      rcols.forEach((c, i) => { LEVEL_NAMES[c] = def.levels[i].name })
      LEVELS[R.id] = rcols
      LENS_INFO[R.id] = { id: R.id, label: `${def.label}, in the ${R.year} structure`, sentence: `${def.in_sentence}, in the ${R.year} structure`, def, lookups, key, keyAt, base, restatedOf: def.id }
      info.restated = R.id
    }
  }
}

/** The lens that starts with our statement's types: picking a type there sets the measure. */
export const isTypeLens = (lens: Lens) => LEVELS[lens]?.[0] === 'type'

/** The first lens offered that isn't the given one, in any grouping: the right side's default. */
export const otherLens = (lens: Lens) => LENSES.find(l => l.base !== baseOf(lens))?.id ?? lens

/** The lens offered that a lens id belongs to: "functions" for "functions.city". */
export const baseOf = (lens: Lens) => LENS_INFO[lens]?.base ?? lens

/** A lens's groupings, where it has two or more, or []. Each grouping is a lens of its own here. */
export const groupingsOf = (lens: Lens) => {
  const g = LENSES.find(l => l.base === baseOf(lens))?.groupings ?? []
  return g.length > 1 ? g : []
}

export const MEASURE_NAMES: Record<Measure, string> = {
  expenses: 'Expenses', revenues: 'Revenues', transfers: 'Internal transfers', net: 'Net operating (revenues less expenses)',
}

/**
 * What the measure menu offers: a measure of rows, or one of the two that count all of a selection's money
 * (allmoney.ts, cbrief-055). Those two show only for whole programs: elsewhere the ordinary measure beside each shows.
 */
export type Choice = Measure | Flow
export const FLOW_NAMES: Record<Flow, string> = { from: 'Where all the money comes from', to: 'Where all the money goes' }
export const CHOICE_NAMES: Record<Choice, string> = { ...MEASURE_NAMES, ...FLOW_NAMES }
export const CHOICES = Object.keys(CHOICE_NAMES) as Choice[]
export const isFlow = (m: Choice): m is Flow => m === 'from' || m === 'to'
/** The measure of rows in a choice's place: Revenues for "comes from", Expenses for "goes". */
export const plainMeasure = (m: Choice): Measure => (m === 'from' ? 'revenues' : m === 'to' ? 'expenses' : m)

/** Said under net operating wherever it shows (Henrik, 2026-12-24). It was "net cost", expenses less revenues, until 2026-12-29 (Henrik). */
export const NET_NOTE = "Above zero, it brings in more than it costs. Below zero, it costs more than it brings in, as most programs do. This leaves out transfers, such as money from reserves, so it can differ from the net budget in the City's budget book, which is expenses less revenues."

const TYPE_NAMES: Record<string, string> = { expense: 'Expenses', revenue: 'Revenues', transfer: 'Internal transfers' }
const TYPE_MEASURE: Record<string, Measure> = { expense: 'expenses', revenue: 'revenues', transfer: 'transfers' }
const TYPE_ORDER = ['revenue', 'expense', 'transfer']
const TYPE_BY_NAME: Record<string, string> = {
  ...Object.fromEntries(Object.entries(TYPE_NAMES).map(([k, v]) => [v.toLowerCase(), k])), transfers: 'transfer',
}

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

/** A row's value under a measure, or null if the measure leaves it out. Revenues are shown as positive amounts. In net operating, expenses are negative. */
export function rowValue(d: YearData, r: number, m: RowMeasure): number | null {
  const t = label(d, 'type', r)
  const a = d.amount[r]
  switch (m) {
    case 'all': return a
    case 'expenses': return t === 'expense' ? a : null
    case 'revenues': return t === 'revenue' ? -a : null
    case 'transfers': return t === 'transfer' ? a : null
    case 'net': return t === 'transfer' ? null : -a
  }
}

export interface Selected { idx: number[]; val: number[] }

/**
 * A level that the outliner skips has ANY in its place in a path, and every row matches it. So far only activities
 * are skipped: a service shows its activities only where it has two or more named ones, other than "Not assigned"
 * (Henrik, 2026-12-22). No label is "*" (checked on 2019 to 2026).
 */
export const ANY = '*'
const NOT_ASSIGNED = 'Not assigned'

/** Whether the rows have two or more named activities. */
function namedActivities(d: YearData, s: Selected): boolean {
  const c = d.cols.activity, l = d.labels.activity, seen = new Set<number>()
  if (!c) return false
  for (const r of s.idx) {
    if (l[c[r]].trim() === NOT_ASSIGNED) continue
    seen.add(c[r])
    if (seen.size > 1) return true
  }
  return false
}

/** Whether a lens's level i is skipped for these rows. */
const skips = (d: YearData, lens: Lens, s: Selected, i: number) => LEVELS[lens][i] === 'activity' && !namedActivities(d, s)

/**
 * The column that holds a level's code, where the level is coded (mappings/codes.*.csv, written into the year files
 * by scripts/export_dashboard.py), or null. A code follows a unit, an activity or a category across renames. Only
 * services with two or more named activities in some year have activity codes: other rows have an empty one.
 */
export function codeCol(col: Col | null): Col | null {
  if (!col) return null
  if (col === 'program' || col.startsWith('program@')) return 'program_code'
  if (col === 'service' || col.startsWith('service@') || col === 'activity' || col === 'category' || col === 'sub_category') return col.replace(/@.*$/, '') + '_code'
  return null
}
/** The key of a code column in common.json's codes: "program", "service", "activity", "category" or "sub_category". */
const codeKind = (cc: Col) => cc.replace(/_code$/, '')

/** The rows of a selection: the left lens's path, the measure, and any drill steps. */
export function select(d: YearData, lens: Lens, path: string[], m: RowMeasure, drill: Step[] = []): Selected {
  const conds: [Int32Array, number][] = []
  const levels = LEVELS[lens]
  for (let i = 0; i < path.length; i++) {
    if (path[i] === ANY) continue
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
export function copiesNext(d: YearData, s: Selected, lens: Lens, i: number): boolean {
  const levels = LEVELS[lens]
  if (i >= (LENS_INFO[lens]?.lookups ?? 0) || i + 1 >= levels.length) return false
  const a = levels[i], b = levels[i + 1]
  for (const r of s.idx) if (label(d, a, r) !== label(d, b, r)) return false
  return true
}

/** Whether a level is the program's: its published name, or the one a restated lens gives it. */
export const isProgram = (col: Col) => col === 'program' || col.startsWith('program@')

/** Whether a level is the program's or one above it, such as an agency or a group, in any lens. */
export const atOrAboveProgram = (col: Col) => Object.values(LEVELS).some(ls => { const i = ls.indexOf(col); return i >= 0 && i <= ls.findIndex(isProgram) })

/** Whether a lens that splits a selection at this level leads to its services: they are the level, or below names that open (cbrief-069). */
const showsServices = (lens: Lens, level: Col | null) => {
  if (level === null) return false
  const levels = LEVELS[lens], at = levels.indexOf(level), service = levels.findIndex(l => /^service/.test(l))
  return at <= service
}

/**
 * Why nothing splits at a program under the Budgetpedia groupings of By functions, which hold whole programs. It suggests
 * By program and the City service groupings only where they lead to the selection's services (cbrief-068). levelBy: the
 * level that a lens splits the selection at.
 */
function noServices(by: Lens, levelBy: (lens: Lens) => Col | null): string {
  const shows = (id: Lens) => showsServices(id, levelBy(id))
  const program = shows('structure'), city = groupingsOf(by).some(g => LENS_INFO[g.id].def.key_level === 'service' && shows(g.id))
  if (!program && !city) return oneOnly('program')
  return `Services aren't shown in these groupings. To see them, ${[program && 'break it down By program', city && 'choose the City service groupings'].filter(Boolean).join(', or ')}.`
}

/** Everything in a selection has the same value at a level, so a lens has nothing to split. */
const oneOnly = (level: Col) => `Everything here is in one ${LEVEL_NAMES[level] ?? level}, so this lens has nothing to split.`

const NOTHING_HERE = 'Nothing in this selection for this measure.'
const LOWEST = 'This is already the lowest level of this lens.'
/** Why Break down has no effect on the two measures of all the money, in One panel, Compare and Trend. */
export const PARTS_OF_ITS_OWN = 'This measure has parts of its own, so there is nothing else to break it down by'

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
export function breakdown(d: YearData, leftLens: Lens, path: string[], m: RowMeasure, rightLens: Lens, drill: Step[]): Breakdown {
  const rows = select(d, leftLens, path, m, drill)
  const total = rows.val.reduce((a, b) => a + b, 0)
  const levels = LEVELS[rightLens]
  let start = rightLens === leftLens ? path.length : 0
  for (const s of drill) start = Math.max(start, levels.indexOf(s.col) + 1)
  if (rows.idx.length === 0) {
    const lv = LEVELS[leftLens]
    const missing = path.findIndex((v, i) => v !== ANY && !d.labels[lv[i]].includes(v))
    const reason = missing >= 0
      ? `${display(lv[missing], path[missing])} isn't in the ${d.year} budget under this name. Compare matches items by name, so a renamed item shows up twice. Trend follows it as one line.`
      : NOTHING_HERE
    return { level: null, groups: [], total, rows, reason }
  }
  for (let i = start; i < levels.length; i++) {
    if (skips(d, rightLens, rows, i)) continue
    if (distinct(d, rows, levels[i]) > 1 && !copiesNext(d, rows, rightLens, i)) return { level: levels[i], groups: groupBy(d, rows, levels[i]), total, rows }
  }
  const last = levels[Math.min(Math.max(start, 0), levels.length - 1)]
  // At a program, or a level above it that holds only one, under groupings that hold whole programs (cbrief-058)
  const cols = [...path.map((_, i) => LEVELS[leftLens][i]), ...drill.map(s => s.col)], at = cols[cols.length - 1]
  if (LENS_INFO[rightLens]?.def.grouping && LENS_INFO[rightLens].def.key_level === 'program' && at && atOrAboveProgram(at) &&
    !cols.some(c => /^(service|activity)/.test(c)) && distinct(d, rows, 'program_code') === 1) {
    return { level: null, groups: [], total, rows, reason: noServices(rightLens, by => breakdown(d, leftLens, path, m, by, drill).level) }
  }
  const reason = start >= levels.length
    ? LOWEST
    : oneOnly(last)
  return { level: null, groups: [], total, rows, reason }
}

/** Keeps the drill steps that still exist after the selection changes, and drops the rest. The same list where all of them do. */
export function keepDrill(d: YearData, leftLens: Lens, path: string[], m: RowMeasure, drill: Step[]): Step[] {
  const kept: Step[] = []
  for (const s of drill) {
    const next = [...kept, s]
    if (select(d, leftLens, path, m, next).idx.length === 0) break
    kept.push(s)
  }
  return kept.length === drill.length ? drill : kept
}

/**
 * An outliner row. path is the level the reader clicks, which a selection, a link and a trend use (cbrief-041, item 4);
 * full is that path made longer by the levels the row passes over (a level with a single item, a skipped level), which
 * the row's name and its children use. A row and its single child show as one row, named "Service › Category".
 */
export interface Node { path: string[]; full: string[]; label: string; amount: number; hasChildren: boolean; code?: string }

/**
 * A path made longer by the levels it passes over: a skipped level (ANY), and with singles, a level with a single item.
 */
function extend(d: YearData, lens: Lens, path: string[], m: RowMeasure, singles: boolean): { p: string[]; sub: Selected } {
  const levels = LEVELS[lens], depth = levels.length
  const sel = (p: string[]) => select(d, lens, p, m === 'all' ? m : effectiveMeasure(lens, p, m))
  let p = path, sub = sel(p)
  while (p.length < depth) {
    if (skips(d, lens, sub, p.length)) p = [...p, ANY]
    else if (singles && sub.idx.length && distinct(d, sub, levels[p.length]) === 1) {
      p = [...p, label(d, levels[p.length], sub.idx[0])]
      sub = sel(p)
    } else break
  }
  return { p, sub }
}

/**
 * A row's full path: its own path made longer by the levels the outliner passes over, as children() uses it. The root,
 * and a type alone under the type lens, pass over nothing: their children are listed as they are.
 */
export function fullPath(d: YearData, lens: Lens, path: string[], m: RowMeasure): string[] {
  const top = path.length === 0 || (isTypeLens(lens) && path.length === 1)
  return extend(d, lens, path, m, !top).p
}

/**
 * The outliner's children of a path, down to the commitment items. A level with a single item is skipped,
 * and a branch ends where its rows no longer split, so the outliner is ragged, as the City's structure is.
 * A service's activities are skipped unless it has two or more named ones (ANY). The path is a row's own (its path or
 * its full path): the levels it passes over are added here. The type lens's top rows are each type alone.
 */
export function children(d: YearData, lens: Lens, path: string[], m: RowMeasure): Node[] {
  const levels = LEVELS[lens], depth = levels.length
  path = fullPath(d, lens, path, m)
  if (path.length >= depth) return []
  if (isTypeLens(lens) && path.length === 0) {
    // All three types are listed whatever the measure: picking one sets the measure
    return TYPE_ORDER.map(t => ({ t, sel: select(d, lens, [t], TYPE_MEASURE[t]) })).filter(x => x.sel.idx.length > 0).map(({ t, sel }) =>
      ({ path: [t], full: [t], label: TYPE_NAMES[t], amount: sel.val.reduce((a, b) => a + b, 0), hasChildren: true }))
  }
  // Under a lens that looks up its top levels by code, a node that has reached the code's level knows its code
  const info = LENS_INFO[lens], lookups = info?.lookups ?? 0
  const eff = (p: string[]) => (m === 'all' ? m : effectiveMeasure(lens, p, m))
  const sel = select(d, lens, path, eff(path))
  const out: Node[] = []
  for (const g of groupBy(d, sel, levels[path.length])) {
    const own = [...path, g.value]
    const { p, sub } = extend(d, lens, own, m, true)
    const more = p.length < depth && distinct(d, sub, levels[p.length]) > 1
    const code = lookups && p.length > info.keyAt && sub.idx.length ? label(d, info.key, sub.idx[0]) : undefined
    out.push({ path: own, full: p, label: display(levels[path.length], g.value), amount: g.amount, hasChildren: more, code })
  }
  return out
}

/**
 * What a link's path selects in a year (cbrief-040, item 4; cbrief-041, items 4 and 7). A path whose rows exist gives the
 * outliner's row with the same rows, in the row's own form: the level clicked, not the levels it passes over. So a link
 * written in the longer form, down through single items, opens the row it was made from. A path with no rows gives
 * the nearest row above it that exists, and the element that wasn't found, with its column. Rows are found whatever the measure.
 */
export function resolvePath(d: YearData, lens: Lens, path: string[]): { path: string[]; missing: string | null; missingCol: Col | null } {
  const levels = LEVELS[lens]
  // A type as the outliner names it, such as "Expenses", or "Transfers" for internal transfers (cbrief-041, item 7)
  if (levels[0] === 'type' && path.length) path = [TYPE_BY_NAME[path[0].toLowerCase()] ?? path[0], ...path.slice(1)]
  const rows = (p: string[]) => select(d, lens, p, 'all').idx.length
  const n = rows(path), exists = n > 0
  // Whether the path goes through a row: it gives each of the row's steps after at. ANY in the row stands for a
  // value in the path with the same rows.
  const through = (k: string[], at: number) => {
    for (let j = at; j < k.length; j++) {
      const want = path[j]
      if (want === undefined) return false
      if (k[j] === want) continue
      if (k[j] === ANY && (want === ANY || rows([...k.slice(0, j), want]) === rows(k.slice(0, j + 1)))) continue
      return false
    }
    return true
  }
  let cur: string[] = []
  // Down the outliner, until a row has the path's rows, or no row goes further
  while (cur.length < path.length && !(exists && cur.length && rows(cur) === n)) {
    const next = children(d, lens, cur, 'all').find(k => k.path.length > cur.length && through(k.path, cur.length))
    if (!next) break
    cur = next.path
  }
  if (exists) return { path: cur.length && rows(cur) === n ? cur : path, missing: null, missingCol: null }
  const i = path.findIndex((v, j) => j >= cur.length && v !== ANY)
  return { path: cur, missing: i >= 0 ? display(levels[i], path[i]) : null, missingCol: i >= 0 ? levels[i] : null }
}

/**
 * The outliner's row for a level of the breadcrumb, under the outliner's measure (cbrief-058): a level that a row passes over,
 * because it's the only item there, is that row, with the same rows. Without one, what a link with this path would open.
 */
export function rowPath(d: YearData, lens: Lens, path: string[], m: Measure): string[] {
  const along = (p: string[]) => p.every((v, i) => v === path[i])
  let cur: string[] = []
  while (cur.length < path.length) {
    const n = children(d, lens, cur, m).find(k => k.path.length <= path.length && along(k.path))
    if (!n) return resolvePath(d, lens, path).path
    if (n.full.length >= path.length && along(n.full.slice(0, path.length))) return n.path
    cur = n.path
  }
  return cur
}

/**
 * A link's selection under groupings that hold whole programs (cbrief-058). Before 1.4.0 those groupings went on below the
 * program, and split seven programs between groups. A path that is too long stops at its program, and a program that isn't
 * under the group named is looked up in its own. Gives what was cut off, by name, and whether the program was moved.
 */
export function wholeProgramPath(d: YearData, lens: Lens, path: string[]): { path: string[]; below: string | null; moved: boolean } {
  const levels = LEVELS[lens], at = levels.findIndex(isProgram)
  const cut = path.slice(at + 1).filter(v => v !== ANY && v !== NOT_ASSIGNED)
  let to = path.slice(0, levels.length)
  const program = to[at]
  let moved = false
  if (program !== undefined && select(d, lens, to, 'all').idx.length === 0) {
    const r = d.labels.program.indexOf(program) < 0 ? -1 : d.cols.program.indexOf(d.labels.program.indexOf(program))
    if (r >= 0) { to = levels.slice(0, at + 1).map(c => label(d, c, r)); moved = true }
  }
  return { path: to, below: cut.length ? cut[cut.length - 1].trim() : null, moved }
}

/** The codes that rows carry in the given columns: for finding the trend notes on a selection and its breakdown. */
export function rowCodes(d: YearData, s: Selected, cols: (Col | null)[]): string[] {
  const out = new Set<string>()
  for (const col of cols) {
    const cc = codeCol(col)
    if (!cc || !d.cols[cc]) continue
    for (const r of s.idx) out.add(label(d, cc, r))
  }
  return [...out]
}

/** One level of the breadcrumb: the name shown, and the path that it goes to. */
export interface Level { name: string; path: string[] }

/**
 * A selection as the breadcrumb shows it (cbrief-058): the whole City, or the filter's programs, then each level that has a
 * name. Repeated names, such as a program with one service of the same name, are shown once, and go to the upper level.
 */
export function trailLevels(lens: Lens, path: string[], filterName = ''): Level[] {
  const levels = LEVELS[lens]
  const shown = path.map((v, i) => ({ name: display(levels[i], v), path: path.slice(0, i + 1) })).filter(l => l.name !== NOT_ASSIGNED && l.name !== ANY)
  return [{ name: filterName || 'City of Toronto', path: [] }, ...shown.filter((l, i) => l.name !== shown[i - 1]?.name)]
}

/** A readable name for a selection path. With a filter on, its name comes first: "Rate-supported programs › Toronto Water". */
export function pathName(lens: Lens, path: string[], filterName = ''): string {
  return pathNames(lens, path, filterName).join(' › ')
}

/** The names in pathName, one by one. */
export function pathNames(lens: Lens, path: string[], filterName = ''): string[] {
  const names = trailLevels(lens, path, filterName).map(l => l.name)
  return path.length && !filterName ? names.slice(1) : names
}

/**
 * What a chart's title calls a selection: its own name, because the breadcrumb above has the path to it (Henrik,
 * 2026-12-28). within: that path, for the chart's small print, so that a saved picture still has it.
 */
export function shortName(names: string[]): { short: string; within: string[] } {
  const above = names.slice(0, -1)
  return { short: names[names.length - 1], within: above.length ? [`In ${above.join(' › ')}.`] : [] }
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

/**
 * Under a filter with two values, the two totals of "Where all the money comes from" and "goes" overlap: what one
 * group pays the other is in both. A note says so (Henrik, 2026-12-24). The names are the filter's own values
 * (mappings/filters.csv), the default one first.
 */
export function filterOverlapNote(c: Common, filter: string): string {
  const f = filterValue(c, filter)?.filter
  if (!f || f.values.length !== 2) return ''
  const [a, b] = [...f.values].sort((x, y) => Number(y.default) - Number(x.default)).map(v => v.label.toLowerCase())
  return `The ${a} and ${b} totals add up to a little more than the whole City's, because money that one group pays the other is counted in both.`
}

export const filterSlug = (filter: string) => (filter ? '-' + filter.slice(filter.indexOf(':') + 1) : '')

/** "December 21, 2026", the date of the last change to the files that define the lenses and filters. */
export const groupingsAsOf = (c: Common): string => groupingsWords(c.lensFile.groupings_as_of)

/** The same for any exported file that dates its mapping files. */
export function groupingsWords(g: { date: string; complete: boolean }): string {
  const d = g.date ? new Date(g.date + 'T12:00:00').toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' }) : ''
  if (!d) return 'Groupings from mapping files not yet committed'
  return `Groupings as of ${d}${g.complete ? '' : ', with changes not yet committed'}`
}

/** The notes for a selection under a lens that looks up by code: the placement's note, and the lens's notes on that code. */
export function placementNotes(d: YearData, lens: Lens, path: string[], m: Measure): { mark: boolean; ours: boolean; text: string }[] {
  const info = LENS_INFO[lens]
  // A row that passes over single items down to a program knows its program (cbrief-041, item 4)
  if (info?.lookups) path = fullPath(d, lens, path, m)
  if (!info?.lookups || path.length <= info.keyAt) return []
  const s = select(d, lens, path, effectiveMeasure(lens, path, m))
  if (!s.idx.length) return []
  const code = label(d, info.key, s.idx[0])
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
  // Rounded first, so that a tiny negative amount isn't shown as "−$0.0M" (cbrief-039 review, follow-up 5)
  const n = Number((v / u.div).toFixed(u.digits))
  const s = Math.abs(n).toLocaleString('en-CA', { minimumFractionDigits: u.digits, maximumFractionDigits: u.digits })
  return `${n < 0 ? '−' : ''}$${s}${u.suffix}`
}

/** Dollars to the cent for a CSV file, never "-0.00". */
export const cents = (v: number) => (Math.abs(v) < 0.005 ? 0 : v).toFixed(2)

export function pct(v: number | null, digits = 1): string {
  if (v === null || !isFinite(v)) return '–'
  // Rounded first, as in money(), so that a tiny negative share isn't shown as "−0.0%"
  const n = Number((v * 100).toFixed(digits))
  return `${n < 0 ? '−' : ''}${Math.abs(n).toFixed(digits)}%`
}

/**
 * Shares mean nothing where amounts of both signs are added up, as in net operating and internal transfers,
 * and a percentage change means nothing from a negative or very small amount (Henrik, 2026-12-22).
 */
export const sharesShown = (m: Measure) => m === 'expenses' || m === 'revenues'
export const NO_SHARES = 'Not shown: amounts here can be negative, so shares would mislead.'
/** The smallest earlier amount, in dollars of its own year, that a percentage change is shown from. */
export const MIN_BASE = 1e6
export const NO_CHANGE = 'Not shown: an amount is negative, or the amount in B is under $1 million.'

/** The lenses that place programs by their code, named as in a sentence: ["org units"] (mappings/lenses.csv, in_sentence). */
export const lookupLensNames = () => LENSES.filter(l => l.lookups).map(l => l.def.in_sentence)

/** "a", "a and b", "a, b and c" (or "or"). */
export function listWords(items: string[], word = 'and'): string {
  return items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ${word} ${items[items.length - 1]}`
}

/** Charges from the City's other units, less recoveries: the selection's rows on this line of our statement (cbrief-048, item 13). */
export const CHARGES_NAME = 'Of which charges from other City units, less recoveries'
const CHARGES_LINE = 'Internal charges'
/** Those charges among the rows selected, in expenses only: null under any other measure, and where they are zero. */
export function internalCharges(d: YearData, s: Selected, m: Measure): number | null {
  if (m !== 'expenses') return null
  let t = 0
  s.idx.forEach((r, i) => { if (label(d, 'line', r) === CHARGES_LINE) t += s.val[i] })
  return Math.abs(t) < 0.005 ? null : t
}

/**
 * Whether a note on statement lines belongs with the rows selected. One that also names programs or services is about
 * those units only, so the rows have to hold one of them; any other note belongs wherever its lines show (cbrief-048).
 */
export function noteHolds(n: TrendNote, sel: { d: YearData; s: Selected }[]): boolean {
  const units = new Set((n.codes ?? []).filter(k => /^[PS]\d/.test(k)))
  if (!units.size || !n.lines.length) return true
  return sel.some(({ d, s }) => s.idx.some(r => units.has(label(d, 'program_code', r)) || units.has(label(d, 'service_code', r))))
}

/** The City's total for a measure, to give a selection's share. */
export function cityTotal(d: YearData, m: Measure): number {
  let t = 0
  for (let r = 0; r < d.n; r++) { const v = rowValue(d, r, m); if (v !== null) t += v }
  return t
}

// Trends: the statement's lines over the years, for the whole City

export interface Series {
  name: string
  values: (number | null)[]
  aliases?: string[]                          // other names that find it, such as a ticked name in a link from before codes
  published?: { years: number[]; name: string }[]  // the years whose budget names it otherwise
  open?: Open                                 // what a click on its name opens, in the year shown (openPaths, openSteps)
}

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

/** Why a trend by commitment item has only its total charted: the items have no codes, so they are matched by name only. */
export const UNMATCHED = "Commitment items aren't matched across years, so the chart shows only their total. The table shows what each year's budget has under each name."

// Trends with many rows: which ones are charted

/** A chart has room for this many lines with names; with more rows, it shows this many of the largest, and adds up the rest. */
export const MAX_LINES = 6, TOP_LINES = 5

/**
 * The largest rows by their largest amount in any year shown, as names, so that a line that has ended can still be
 * among them (Henrik, 2026-12-22: cbrief-040, decision 5). Rows with no amount in any year come last.
 */
function largest(rows: Series[], n: number): string[] {
  const peak = (s: Series) => s.values.reduce<number>((m, v) => (v === null ? m : Math.max(m, Math.abs(v))), -1)
  return rows.map((s, i) => ({ s, i, v: peak(s) }))
    .sort((a, b) => b.v - a.v || a.i - b.i)
    .slice(0, n).map(x => x.s.name)
}

/**
 * The ticked rows as a list of places, each with a row's name or ''. A name that isn't among the rows, or comes twice, is dropped.
 * A row is also found by its other names, so that a link made before the rows followed codes still finds it.
 */
function places(rows: Series[], ticked: string[] | null): string[] {
  const seen = new Set<string>()
  return (ticked ?? largest(rows, TOP_LINES)).slice(0, MAX_LINES).map(n => {
    const name = (rows.find(r => r.name === n) ?? rows.find(r => r.aliases?.includes(n)))?.name
    if (!name || seen.has(name)) return ''
    seen.add(name)
    return name
  })
}

export interface Charted {
  many: boolean                 // more rows than a chart has room for: some are added up as "Other" (OTHER_NAME)
  slots: (Series | null)[]      // the rows charted; a row's place in the list gives its colour
  other: Series | null          // the rest, added up
}

/**
 * The rows a trend charts. Up to six rows: all of them. Seven or more: the ticked rows, or the five largest by their
 * largest amount in any year shown if none have been chosen, and "Other" for the rest added up.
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
  return { many: true, slots, other: rest.length ? { name: otherName(rows), values } : null }
}

/**
 * The name of the rows not charted, added up: "Other", unless a row's own name has "other" in it, such as the City's
 * "All other revenue", when it is "Rows not charted" (cbrief-039 review, follow-up 4).
 */
export const OTHER_NAME = 'Other', REST_NAME = 'Rows not charted'
const otherName = (rows: Series[]) => (rows.some(r => /\bother\b/i.test(r.name)) ? REST_NAME : OTHER_NAME)

/** Ticks or unticks a row. A newly ticked row takes the first free place; with six ticked, nothing changes. */
export function tickRow(rows: Series[], ticked: string[] | null, name: string): string[] {
  const at = places(rows, ticked)
  while (at.length && at[at.length - 1] === '') at.pop()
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

/** A code's name for people, from common.json, or undefined. */
export const codeName = (c: Common, cc: Col, code: string) => c.codes?.[codeKind(cc)]?.[code]?.name
export const hiddenCode = (c: Common, cc: Col, code: string) => !!c.codes?.[codeKind(cc)]?.[code]?.hidden
/** Whether a code is never a line of a trend: a $0 placeholder, or the code of rows that give no activity (AC000). */
const noLine = (c: Common, cc: Col, code: string) => !code || hiddenCode(c, cc, code) || !!c.codes?.[codeKind(cc)]?.[code]?.none

/** "2019 to 2021 and 2023": years, with runs of consecutive years joined. */
export function yearsWords(years: number[]): string {
  const runs: number[][] = []
  for (const y of years) {
    const r = runs[runs.length - 1]
    if (r && r[r.length - 1] === y - 1) r.push(y)
    else runs.push([y])
  }
  return listWords(runs.map(r => (r.length > 1 ? `${r[0]} to ${r[r.length - 1]}` : String(r[0]))))
}

export interface CodeLines {
  level: Col | null      // the level of the lines, or null where nothing splits
  charted: boolean       // the lines follow codes or the lens's placements, so they can be charted
  total: Series
  parts: Series[]
  named: string[]        // the path, with each coded level under its code's name
  steps: string[]        // the names of the steps after it, likewise (cbrief-069)
  sel: { d: YearData; idx: number[] }[]   // the selection's rows in each year
  programs: number       // how many programs it has, in any year
  published: Published[] // the names that the innermost item selected was published under, where they differ (cbrief-071)
  moved: Moved | null    // the years in which the unit selected is in another area, so that the trend leaves them out (cbrief-071)
  followed: boolean      // a selection at a service or below, followed whatever program or group holds it
  holders: Holder[]      // for a selection at a service or below: the programs that hold it, where there are two or more
  codes: string[]        // the codes of the selection and of its lines: a trend note on any of them is shown
  reason?: string        // why only the total is charted
  none?: string          // why there are no lines: nothing splits (cbrief-065)
}

/** A name that a line or a selection was published under, other than its latest, and the years. */
export interface Published { name: string; years: number[] }

/** A unit that isn't always in the area selected: its name, and where it is in the years that the trend leaves out. */
export interface Moved { name: string; lens: Lens; years: number[]; places: Place[] }
/** now: it's there in the last year too. renamed: the same area as the one selected, under its other name. */
interface Place { place: string; years: number[]; now: boolean; renamed: Renamed | null }
interface Renamed { from: string; to: string; year: number }

/** A program that holds a trend's service, and the years it does. */
export interface Holder { name: string; years: number[] }

/** Amounts smaller than this don't make a program one of a service's programs: $0 placeholders, and $1.67 in 2020. */
const HOLDS_FROM = 2

/**
 * A trend's selection, year by year: a coded level is followed by the codes that the year shown has under the path,
 * other levels by name, unless they only repeat the program's name. From a service down, the programs and groups above it
 * don't limit the selection: a service that moved is followed to the program that has it, and two programs with it in one
 * year are added up (cbrief-062; Henrik, 2026-12-25). Used by codeTrend and by the staffing trend (staffTrend), so that the two always select alike.
 *
 * drill: steps inside the selection (cbrief-069), followed the same way: by the codes that a step's label has in the year
 * shown, or by name. They only narrow the selection: a step at a service doesn't drop the conditions above it, so a line that
 * opens has the same figures inside as it had as a line.
 */
export function trendSelection(c: Common, ds: YearData[], year: number, lens: Lens, path: string[], m: RowMeasure, drill: Step[] = []):
  { sel: Selected[]; whole: Selected[]; named: string[]; steps: string[]; codes: Set<string>; followed: boolean; holders: Holder[]; published: Published[]; moved: Moved | null } {
  const levels = LEVELS[lens], lookups = LENS_INFO[lens]?.lookups ?? 0
  const ref = ds.find(d => d.year === year) ?? ds[ds.length - 1]
  // placed: a condition on a level where a lens places programs year by year, so that a unit can leave it
  let conds: Cond[] = [], followed = false
  // The innermost item with one code, for the names it was published under, and the innermost unit, for the years it's elsewhere
  let inner: { col: Col; name: string } | null = null, holds: { lens: Lens; name: string; cond: Cond } | null = null
  // The one program, service or activity selected, by any lens: a step into an area can leave out the years it was elsewhere
  let unitOf: { name: string; cond: Cond } | null = null
  const unitCodes = ['program_code', 'service_code', 'activity_code']
  // Where the levels above a program only repeat its name (copiesNext), as the agency of a unit in no agency does, the
  // selection is the program, followed by its code: a name would lose the years that spell it differently. The outliner
  // shows such levels as one row, so a path that stops at one of them goes on to the program (cbrief-070)
  const unit = levels.findIndex(isProgram)
  const copies = (p: string[]) => { const s = select(ref, lens, p, 'all'); return s.idx.length > 0 && copiesNext(ref, s, lens, p.length - 1) }
  let full = [...path]
  while (full.length && full.length <= unit && copies(full)) full.push(full[full.length - 1])
  if (full.length <= unit) full = path
  let copied = unit
  while (full.length > unit && copied > 0 && full[copied - 1] === full[unit] && copies(full.slice(0, copied))) copied--
  const named = [...full], codes = new Set<string>()
  full.forEach((v, i) => {
    if (v === ANY || (i >= copied && i < unit)) return
    const cc = codeCol(levels[i]), above = i < lookups || isProgram(levels[i]), placed = i < lookups && placesByYear(lens)
    inner = null
    if (cc) {
      const s = select(ref, lens, full.slice(0, i + 1), 'all')
      const set = new Set(s.idx.map(r => label(ref, cc, r)))
      // An activity of a service that has no activity codes is followed by name
      if (set.size && !set.has('')) {
        if (cc === 'service_code') { conds = conds.filter(k => !k.above); followed = true }
        conds.push({ col: cc, values: set, above })
        set.forEach(x => codes.add(x))
        if (set.size === 1) {
          named[i] = codeName(c, cc, [...set][0]) ?? v
          inner = { col: levels[i], name: named[i] }
          if (unitCodes.includes(cc)) unitOf = { name: named[i], cond: conds[conds.length - 1] }
        }
        if (isProgram(levels[i]) && placesByYear(lens)) holds = { lens, name: named[i], cond: conds[conds.length - 1] }
        return
      }
    }
    conds.push({ col: levels[i], values: new Set([v]), above, placed })
    if (placed && i === lookups - 1) holds = { lens, name: v, cond: conds[conds.length - 1] }
  })
  if (full.length > unit) for (let i = copied; i < unit; i++) named[i] = named[unit]
  named.length = path.length
  const steps = drill.map(({ col, value }, i) => {
    const cc = codeCol(col), by = placedBy(drill[i])
    const set = new Set(cc ? select(ref, lens, path, 'all', drill.slice(0, i + 1)).idx.map(r => label(ref, cc, r)) : [])
    inner = null
    if (!cc || !set.size || set.has('')) {
      const placed = !!by && placesByYear(by)
      conds.push({ col, values: new Set([value]), placed })
      if (placed && unitOf) holds = { lens: by, ...unitOf }
      else if (placed && LEVELS[by].indexOf(col) === LENS_INFO[by].lookups - 1) holds = { lens: by, name: display(col, value), cond: conds[conds.length - 1] }
      return display(col, value)
    }
    conds.push({ col: cc, values: set })
    set.forEach(x => codes.add(x))
    const name = set.size === 1 ? codeName(c, cc, [...set][0]) ?? display(col, value) : display(col, value)
    if (set.size === 1) inner = { col, name }
    if (set.size === 1 && unitCodes.includes(cc)) unitOf = { name, cond: conds[conds.length - 1] }
    if (isProgram(col)) {
      const from = [lens, ...drill.slice(0, i).flatMap(s => placedBy(s) ?? [])].find(placesByYear)
      if (from) holds = { lens: from, name, cond: conds[conds.length - 1] }
    }
    return name
  })
  const rowsOf = (conds: Cond[], m: RowMeasure): Selected[] => ds.map(d => {
    const cs = conds.map(k => ({ col: d.cols[k.col], ks: new Set(d.labels[k.col]?.flatMap((l, x) => (k.values.has(l) ? [x] : [])) ?? []) }))
    const idx: number[] = [], val: number[] = []
    if (cs.some(k => !k.col || !k.ks.size)) return { idx, val }
    outer: for (let r = 0; r < d.n; r++) {
      for (const k of cs) if (!k.ks.has(k.col[r])) continue outer
      const v = rowValue(d, r, m)
      if (v === null) continue
      idx.push(r); val.push(v)
    }
    return { idx, val }
  })
  // Its names and places are the same for every measure, so they come from all its rows: a unit can have no revenue in a year
  const sel = rowsOf(conds, m), whole = m === 'all' ? sel : rowsOf(conds, 'all')
  return { sel, whole, named, steps, codes, followed, holders: followed ? holdersOf(c, ds, sel) : [],
    published: inner ? publishedNames(ds, inner, whole) : [], moved: holds ? movedYears(ds, holds, whole, conds, k => rowsOf(k, 'all')) : null }
}

interface Cond { col: Col; values: Set<string>; above?: boolean; placed?: boolean }

/** A trend's line before it is named: its amounts, the names it was published under each year, and the outliner's labels for it. */
interface Line { values: (number | null)[]; names: Set<string>[]; labels: Set<string> }

/** Whether a lens places programs year by year, so that one can be in another group in another year: By org units, as published. */
const placesByYear = (lens: Lens) => !!LENS_INFO[lens]?.restated

/**
 * The column with the names a level's items were published under: a restated lens names a program as its last year does, and
 * a grouping of services adds the program's name to a service name that several programs share.
 */
const publishedCol = (col: Col): Col => (codeCol(col) === 'program_code' ? 'program' : col.replace(/@.*$/, ''))

/** Whether a label is the City's: not one of ours on an added row, nor the City's word for giving none. */
const isPublished = (name: string) => name !== NOT_ASSIGNED && !name.startsWith('(added)')

/** The names given to an item each year, where they aren't its latest. */
function namesByYear(ds: YearData[], names: Set<string>[], latest: string): Published[] {
  const by = new Map<string, number[]>()
  names.forEach((all, i) => {
    const ns = [...all].filter(isPublished)
    if (!ns.length) return
    const n = ns.sort().join(' / ')
    if (n !== latest) by.set(n, [...(by.get(n) ?? []), ds[i].year])
  })
  return [...by].map(([name, years]) => ({ name, years }))
}

/** The names that the innermost item selected was published under: the words of its line, one level up (cbrief-071). */
function publishedNames(ds: YearData[], { col, name }: { col: Col; name: string }, sel: Selected[]): Published[] {
  const from = publishedCol(col)
  return namesByYear(ds, ds.map((d, i) => new Set(sel[i].idx.map(r => display(from, label(d, from, r))))), name)
}

/**
 * The years that a trend leaves out because its unit was in another area (cbrief-071): the selection has no rows, and without
 * the conditions on where the unit is, it has money. holds.cond is the condition on the unit itself, which always stays.
 */
function movedYears(ds: YearData[], holds: { lens: Lens; name: string; cond: Cond }, sel: Selected[], conds: Cond[], rowsOf: (conds: Cond[]) => Selected[]): Moved | null {
  if (!conds.includes(holds.cond) || !conds.some(k => k.placed && k !== holds.cond) || sel.every(s => s.idx.length)) return null
  const { lookups } = LENS_INFO[holds.lens], levels = LEVELS[holds.lens]
  const all = rowsOf(conds.filter(k => !k.placed || k === holds.cond)), places = new Map<string, Place>(), years: number[] = []
  const areas = conds.filter(k => k.placed && k !== holds.cond), last = ds[ds.length - 1].year
  ds.forEach((d, i) => {
    if (sel[i].idx.length || all[i].val.reduce((a, v) => a + Math.abs(v), 0) < HOLDS_FROM) return
    const at = new Set(all[i].idx.map(r => {
      const names = levels.slice(0, lookups).map(col => label(d, col, r))
      // A level that repeats the next one's name, as the agency of a unit in no agency does, isn't part of where it is
      return names.filter((n, j) => n !== label(d, levels[j + 1], r)).filter(n => n !== holds.name).join(' › ')
    }))
    const place = listWords([...at])
    const p = places.get(place) ?? { place, years: [], now: false, renamed: renamedOnly(d, holds.lens, areas, all[i].idx) }
    p.years.push(d.year); p.now ||= d.year === last
    places.set(place, p); years.push(d.year)
  })
  return years.length ? { name: holds.name, lens: holds.lens, years, places: [...places.values()] } : null
}

/** The rename that is the only difference between the area selected and where the rows are in a year, if it is. */
function renamedOnly(d: YearData, lens: Lens, areas: Cond[], rows: number[]): Renamed | null {
  let found: Renamed | null = null
  const same = rows.every(r => areas.every(k => {
    const there = label(d, k.col, r)
    if (k.values.has(there)) return true
    for (const { column, names } of LENS_INFO[lens].def.restated!.renamed) {
      const a = names.findIndex(n => n.name === there), b = names.findIndex(n => k.values.has(n.name))
      if (column !== k.col || a < 0 || b < 0) continue
      const from = names[Math.min(a, b)], to = names[Math.max(a, b)]
      found = { from: from.name, to: to.name, year: to.years[0] }
      return true
    }
    return false
  }))
  return same ? found : null
}

/** "Development Review (2019 to 2021)": the names that differ from the latest, each with its years. */
export const publishedWords = (published: Published[] = []) => published.map(p => `${p.name} (${yearsWords(p.years)})`).join('; ')

/**
 * What a trend says of its own selection, under its title, in its citation and in its files (cbrief-071): the names it was
 * published under, and the years left out because the unit was in another area.
 */
export function selectionWords({ published, moved }: { published: Published[]; moved: Moved | null }): string {
  return (published.length ? ` Published as ${publishedWords(published)}.` : '') +
    (moved ? leftOut(moved).map(s => ` This trend leaves out ${s.years}, ${s.elsewhere ? 'when' : 'because'} ${s.why}.`).join('') : '')
}

/**
 * The years that a trend leaves out, and why: "when the unit was under A › B (2024 to 2025) and is under A › C (2026)", with
 * the years where there are two places or more. An area that was only renamed is said to be so, by itself.
 */
function leftOut({ name, places }: Moved): { years: string; why: string; elsewhere: boolean }[] {
  const went = places.filter(p => !p.renamed), years = (ps: Place[]) => yearsWords(ps.flatMap(p => p.years).sort((a, b) => a - b))
  const under = (verb: string, ps: Place[]) =>
    (ps.length ? [`${verb} under ${listWords(ps.map(p => p.place + (went.length > 1 ? ` (${yearsWords(p.years)})` : '')))}`] : [])
  return [
    ...(went.length ? [{ years: years(went), why: `${name} ${[...under('was', went.filter(p => !p.now)), ...under('is', went.filter(p => p.now))].join(' and ')}`, elsewhere: true }] : []),
    ...places.flatMap(p => (p.renamed ? [{ years: years([p]), why: `the area ${p.renamed.from} was renamed ${p.renamed.to} in the ${p.renamed.year} budget`, elsewhere: false }] : [])),
  ]
}

/** On the page only: how to see the years left out. Empty where none of the lenses shown has the choice. */
export const movedPointer = (shown: Lens[], moved: Moved | null): string =>
  moved && shown.includes(moved.lens) ? `To see all its years in one trend, choose “In the ${LENS_INFO[moved.lens].def.restated!.year} structure” under Years.` : ''

/** The longest that a selection's part of a file name can be. */
const SLUG_MAX = 100
/**
 * A selection's names as part of a file name. A long one is cut in the middle, because its last names say the most, and has
 * a short code from the full names, so that two selections never share a file name by being cut. The names opened inside it
 * come after two dashes: a service and a statement line can differ by their capitals alone (cbrief-071).
 */
export function fileSlug(name: string, steps: string[] = []): string {
  const plain = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  const full = plain(name) + (steps.length ? `--${plain(steps.join(' '))}` : '')
  if (full.length <= SLUG_MAX) return full
  let h = 7
  for (const ch of full) h = (h * 31 + ch.charCodeAt(0)) % 1679616   // 36 to the 4th
  return `${full.slice(0, 40).replace(/-[^-]*$/, '')}-${h.toString(36).padStart(4, '0')}-${full.slice(-54).replace(/^[^-]*-/, '')}`
}

/** Why a unit has no staffing measure in a year when it was in another area. */
export const movedReason = (moved: Moved) =>
  leftOut(moved).map(s => (s.elsewhere ? `In ${s.years}, ${s.why}.` : `${s.why[0].toUpperCase()}${s.why.slice(1)}.`)).join(' ')

/** The programs that hold a selection's rows, in the order they first do, where there are two or more; else none. */
function holdersOf(c: Common, ds: YearData[], sel: Selected[]): Holder[] {
  const by = new Map<string, number[]>()
  ds.forEach((d, i) => {
    const sums = new Map<string, number>()
    sel[i].idx.forEach((r, j) => { const k = label(d, 'program_code', r); sums.set(k, (sums.get(k) ?? 0) + Math.abs(sel[i].val[j])) })
    sums.forEach((v, k) => { if (v >= HOLDS_FROM) by.set(k, [...(by.get(k) ?? []), d.year]) })
  })
  if (by.size < 2) return []
  return [...by].map(([k, years]) => ({ name: codeName(c, 'program_code', k) ?? k, years })).sort((a, b) => a.years[0] - b.years[0] || b.years.length - a.years.length)
}

/** Which programs a trend's service was in, for its subtitle and its citation. Empty where it was always in one. */
export function holderWords(holders: Holder[]): string {
  if (!holders.length) return ''
  const all = holders.flatMap(h => h.years), shared = [...new Set(all.filter((y, i) => all.indexOf(y) !== i))].sort()
  const list = listWords(holders.map(h => `${h.name} (${yearsWords(h.years)})`))
  return shared.length ? ` This service was in more than one program: ${list}. The figures for ${yearsWords(shared)} add them together.`
    : ` This trend follows the service from one program to another: ${list}.`
}

/**
 * What a click on a line's name selects (cbrief-061): for each line at a trend's level, by its code or label, its path in the
 * year shown. path is the trend's own, sel its rows that year, and m the outliner's measure. A line that covers two of the
 * City's labels that year, or two programs, opens the one in the program selected, or else the one with the most money. Not here: a line with no rows that year, because selecting it
 * would mean changing the year, which only the reader does; and a line that the outliner has no row for, or that holds the
 * whole selection, because a click would change nothing.
 */
export function openPaths(d: YearData | undefined, lens: Lens, path: string[], sel: Selected | undefined, level: Col | null, m: Measure): Map<string, string[]> {
  const out = new Map<string, string[]>()
  if (!d || !sel || !level) return out
  const cols = LEVELS[lens].slice(0, LEVELS[lens].indexOf(level) + 1), key = codeCol(level) ?? level
  const found = new Map<string, Map<string, { path: string[]; amount: number }>>()
  sel.idx.forEach((r, j) => {
    const k = label(d, key, r)
    // The row's own labels, because its program may not be the one selected. An activity level that the path or the trend
    // passes over, for having fewer than two named ones, stays passed over
    const to = cols.map((col, i) => (path[i] === ANY || (i >= path.length && col === 'activity' && col !== level) ? ANY : label(d, col, r))), name = to.join('\n')
    let g = found.get(k)
    if (!g) { g = new Map(); found.set(k, g) }
    let e = g.get(name)
    if (!e) { e = { path: to, amount: 0 }; g.set(name, e) }
    e.amount += sel.val[j]
  })
  const kids = children(d, lens, path, m), here = [String(path), String(rowPath(d, lens, path, m))]
  found.forEach((g, k) => {
    const all = [...g.values()], own = all.filter(e => path.every((v, i) => v === e.path[i]))
    const to = (own.length ? own : all).reduce((a, b) => (Math.abs(b.amount) > Math.abs(a.amount) ? b : a)).path
    const row = kids.some(n => n.path.length > path.length && n.path.length <= to.length && n.path.every((v, i) => v === to[i]))
    if (row || !here.includes(String(rowPath(d, lens, to, m)))) out.set(k, to)
  })
  return out
}

/** What a click on a line's name opens: a path to select on the left, or a step inside the selection (cbrief-069). */
export type Open = string[] | Step

/**
 * The step that each line opens, by its code or label: for a trend that has steps already, or whose lines are by another
 * lens than the selection's. A step holds a label, and a trend follows codes, so a line opens only where a label of the year
 * shown leads to its code and no other; of several such labels, the one with the most money. A line with no rows that year
 * doesn't open, as in openPaths. m: the measure that keeps the steps (keepDrill).
 */
export function openSteps(d: YearData | undefined, lens: Lens, path: string[], drill: Step[], level: Col | null, m: RowMeasure): Map<string, Step> {
  const out = new Map<string, Step>()
  if (!d || !level) return out
  const key = codeCol(level) ?? level, leads = new Map<string, Set<string>>(), sums = new Map<string, number>()
  for (const r of select(d, lens, path, 'all', drill).idx) {
    const v = label(d, level, r)
    leads.set(v, (leads.get(v) ?? new Set()).add(label(d, key, r)))
  }
  const s = select(d, lens, path, m, drill)
  s.idx.forEach((r, j) => { const v = label(d, level, r); sums.set(v, (sums.get(v) ?? 0) + s.val[j]) })
  for (const [value] of [...sums].sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))) {
    const ks = leads.get(value)!, [k] = ks
    if (ks.size === 1 && k && !out.has(k)) out.set(k, { col: level, value })
  }
  return out
}

/** Where a lens's levels go on: below the selection, if it was made by this lens, and below the last of the steps that it has. */
export const startOf = (by: Lens, lens: Lens, path: string[], drill: Step[]) =>
  Math.max(by === lens ? path.length : 0, ...drill.map(s => LEVELS[by].findIndex(l => l === s.col || (isProgram(l) && isProgram(s.col))) + 1))

/** The lens whose groups a step is one of, such as an area of By org units, or undefined for a step at a program or below. */
export const placedBy = (s: Step): Lens | undefined =>
  Object.keys(LEVELS).find(l => { const i = LEVELS[l].indexOf(s.col); return i >= 0 && i < (LENS_INFO[l]?.lookups ?? 0) })

/** Steps under a lens's groups as each year published them, or in its last year's structure, when that choice changes. */
export function stepsIn(drill: Step[], restated: boolean): Step[] {
  return drill.map(s => {
    for (const { id, restated: r, lookups } of Object.values(LENS_INFO)) {
      if (!r) continue
      const [from, to] = restated ? [LEVELS[id], LEVELS[r]] : [LEVELS[r], LEVELS[id]], i = from.indexOf(s.col)
      if (i >= 0 && from[i] !== to[i] && (!restated || i < lookups)) return { ...s, col: to[i] }
    }
    return s
  })
}

/**
 * The same selection when the choice of structure changes: its groups, areas and agencies by the names they have in the other
 * one, read from the selection's own rows. So Parks, Forestry & Recreation, opened from its 2019 area, is still selected in
 * the 2026 structure (cbrief-071). drill: the steps before the change. Null for a selection above an agency, because an
 * area can hold other units in the other structure, and where the rows have two places there. But a row above an agency
 * that stands for one program, and has no namesake there, is that program.
 */
export function carried(d: YearData, from: Lens, to: Lens, path: string[], drill: Step[], restated: boolean): { path: string[]; drill: Step[] } | null {
  const lookups = LENS_INFO[from].lookups, unit = LEVELS[from].findIndex(isProgram)
  const inUnit = (placesByYear(publishedLens(from)) && path.length >= lookups) || path.some((v, i) => v !== ANY && !!codeCol(LEVELS[from][i])?.match(/^(program|service)_code$/)) ||
    drill.some(s => { const by = placedBy(s); return isProgram(s.col) || (by && LEVELS[by].indexOf(s.col) === LENS_INFO[by].lookups - 1) })
  const sel = select(d, from, path, 'all', drill), rows = sel.idx
  const alone = !inUnit && path.length > 0 && !select(d, to, path, 'all').idx.length && distinct(d, sel, 'program_code') === 1
  if (!rows.length || !(inUnit || alone)) return null
  let one = true
  const name = (col: Col) => { const v = label(d, col, rows[0]); if (rows.some(r => label(d, col, r) !== v)) one = false; return v }
  const there = (alone ? LEVELS[to].slice(0, unit + 1) : path).map((v, i) => (alone || (i <= unit && LEVELS[from][i] !== LEVELS[to][i]) ? name(LEVELS[to][i]) : v))
  const steps = stepsIn(drill, restated).map((s, i) => (s.col === drill[i].col ? s : { ...s, value: name(s.col) }))
  return one ? { path: resolvePath(d, to, there).path, drill: steps } : null
}

/**
 * A trend below the statement's lines, or under a lens that doesn't start with them: the selection and the level
 * under it, year by year. A coded level (programs, services, activities, categories, sub-categories) is followed by its
 * codes, so a renamed unit or category stays one line: the selection is the codes that the year shown has under the path. Other
 * levels are followed by name. A level that every year passes over (a copied lookup, activities with fewer than two
 * named ones, one line only) is skipped, and so is the service level where the year shown has one service with
 * activities. $0 placeholder codes, and rows that give no activity, never show as lines: the money of those rows is in
 * the total only.
 *
 * by: the lens that gives the lines (cbrief-065). The selection's own continues below it. Another starts at its top, and
 * shows its first level that splits the selection in some year or between years, as One panel does (breakdown).
 * drill: the steps inside the selection; the lines start below them (cbrief-069).
 */
export function codeTrend(c: Common, ds: YearData[], year: number, lens: Lens, path: string[], measure: Measure, by: Lens = lens, drill: Step[] = []): CodeLines {
  const levels = LEVELS[by], depth = levels.length, lookups = LENS_INFO[by]?.lookups ?? 0, own = by === lens
  while (path.length && path[path.length - 1] === ANY) path = path.slice(0, -1)
  const m = effectiveMeasure(lens, path, measure), { sel, whole, named, steps, codes, followed, holders, published, moved } = trendSelection(c, ds, year, lens, path, m, drill)
  // A looked-up level has no codes of its own: its rows' key codes are checked, so the $0 placeholders that a
  // grouping doesn't place ("Not placed", cbrief-043) don't show as a line either
  const key = lookups ? LENS_INFO[by].key : null
  // The lines: grouped by code where the level has one, else by name, with the names each year's budget uses. labels: the
  // outliner's, earliest first, which add the program's name to a service name that several programs share
  const gather = (col: Col, cc: Col | null, looked: boolean) => {
    const nameCol = publishedCol(col)
    const sums = new Map<string, Line>()
    ds.forEach((d, i) => sel[i].idx.forEach((r, j) => {
      const k = label(d, cc ?? col, r)
      if (cc && noLine(c, cc, k)) return
      if (looked && key && hiddenCode(c, key, label(d, key, r))) return
      let g = sums.get(k)
      if (!g) { g = { values: ds.map(() => null), names: ds.map(() => new Set<string>()), labels: new Set(cc ? [] : [display(col, k)]) }; sums.set(k, g) }
      g.values[i] = (g.values[i] ?? 0) + sel[i].val[j]
    }))
    // A line's names come from all its rows, as its own trend's do (trendSelection)
    if (cc) ds.forEach((d, i) => whole[i].idx.forEach(r => {
      const g = sums.get(label(d, cc, r)), l = display(col, label(d, col, r))
      if (!g) return
      g.names[i].add(display(col, label(d, nameCol, r)))
      g.labels.delete(l); g.labels.add(l)   // the latest year's comes last
    }))
    return sums
  }
  // Whether the selection has one service in the year shown, with two or more named activities. The outliner shows the
  // two as one row, so the lines are the activities, whatever services other years had (cbrief-064; Henrik, 2026-12-26).
  // By all its rows, so that the lines are the same for every measure
  const oneService = () => {
    const d = ds.find(x => x.year === year)
    if (!d) return false
    const all = select(d, lens, path, 'all', drill)
    return distinct(d, all, 'service_code') === 1 && namedActivities(d, all)
  }
  let level: Col | null = null, groups = new Map<string, Line>()
  for (let at = startOf(by, lens, path, drill); at < depth; at++) {
    const col = levels[at]
    if (col === 'activity' && !ds.some((d, i) => namedActivities(d, sel[i]))) continue
    if (at < depth - 1 && ds.every((d, i) => copiesNext(d, sel[i], by, at))) continue
    if (codeCol(col) === 'service_code' && levels[at + 1] === 'activity' && oneService()) {
      // The notes on the service passed over belong here too
      const d = ds.find(x => x.year === year)!
      codes.add(label(d, 'service_code', select(d, lens, path, 'all', drill).idx[0]))
      continue
    }
    const g = gather(col, codeCol(col), at < lookups)
    if (g.size <= 1 && (at < depth - 1 || !own)) {   // one line, the same as the total: the level below says more
      // Under another lens the path doesn't name the one unit passed over, so the notes on it are asked for here
      if (!own && codeCol(col)) g.forEach((_g, k) => codes.add(k))
      continue
    }
    level = col; groups = g
    break
  }
  const cc = codeCol(level)
  const last = (v: (number | null)[]) => [...v].reverse().find(x => x !== null) ?? 0
  const base = [...groups].map(([k, g]) => ({ k, g, name: cc ? codeName(c, cc, k) ?? k : k }))
  // Lines with the same name: each takes the outliner's label, which has the program's name, or else its code
  const many = (names: string[]) => new Set(names.filter((n, i) => names.indexOf(n) !== i))
  const twice = many(base.map(b => b.name)), latest = (g: Line) => [...g.labels].pop() ?? ''
  const alike = many(base.map(b => latest(b.g)))
  const lineName = (k: string, g: Line, name: string) =>
    (!twice.has(name) ? name : latest(g) && latest(g) !== name && !alike.has(latest(g)) ? latest(g) : `${name} (${k})`)
  const at = ds.findIndex(d => d.year === year)
  const charted = !!level && (!!cc || levels.indexOf(level) < lookups)
  // A line under another lens, or inside a step, has no row in the outliner: it opens as a step
  const open: Map<string, Open> = own && !drill.length ? openPaths(ds[at], lens, path, sel[at], level, measure)
    : charted ? openSteps(ds[at], lens, path, drill, level, m) : new Map()
  const parts: Series[] = base.map(({ k, g, name }) => {
    const shown = lineName(k, g, name)
    // Links from before 1.8.2 can name a line by its code
    const aliases = [...new Set([...g.names.flatMap(ns => [...ns]), ...g.labels, ...(twice.has(name) ? [`${name} (${k})`] : [])])].filter(n => n !== shown)
    return { name: shown, values: g.values, aliases, published: namesByYear(ds, g.names, name), open: open.get(k) }
  }).sort((a, b) => Math.abs(last(b.values)) - Math.abs(last(a.values)))
  if (cc) groups.forEach((_g, k) => codes.add(k))
  const total: Series = { name: [...named, ...steps].pop() ?? '', values: sel.map(s => (s.idx.length ? s.val.reduce((a, b) => a + b, 0) : null)) }
  const reason = level && !charted ? UNMATCHED : undefined
  const rows = selected(ds, sel)
  return { level, charted, total, parts, named, steps, published, moved, followed, holders, codes: [...codes], reason, none: level ? undefined : noLines(lens, path, drill, by, rows, l => trendBy(c, ds, year, lens, path, measure, l, drill).level), ...rows }
}

/** Why a lens gives a trend no lines, in One panel's words (breakdown). */
function noLines(lens: Lens, path: string[], drill: Step[], by: Lens, { sel, programs }: Pick<CodeLines, 'sel' | 'programs'>, levelBy: (lens: Lens) => Col | null): string {
  if (sel.every(s => !s.idx.length)) return NOTHING_HERE
  const def = LENS_INFO[by]?.def, levels = LEVELS[by], cols = [...path.map((_, i) => LEVELS[lens][i]), ...drill.map(s => s.col)], at = cols[cols.length - 1]
  // At a program, or a level above it that holds only one, under groupings that hold whole programs (cbrief-058)
  if (def?.grouping && def.key_level === 'program' && programs === 1 &&
    ((by === lens && !drill.length) || (at && atOrAboveProgram(at) && !cols.some(c => /^(service|activity)/.test(c))))) return noServices(by, levelBy)
  const start = startOf(by, lens, path, drill)
  return start >= levels.length ? LOWEST : oneOnly(levels[start])
}

/**
 * A trend's lines by any lens: our statement's lines for By inputs (inputsTrend), or codeTrend. Inside one of the statement's
 * lines, or where the selection was made by inputs, By inputs goes on to the City's categories.
 */
export const trendBy = (c: Common, ds: YearData[], year: number, lens: Lens, path: string[], measure: Measure, by: Lens, drill: Step[] = []): CodeLines =>
  isTypeLens(by) && (by !== lens || drill.length > 0) && startOf(by, lens, path, drill) < 2 ? inputsTrend(c, ds, year, lens, path, measure, drill)
    : codeTrend(c, ds, year, lens, path, measure, by, drill)

/** A lens as each year published it: a restated variant's own lens. */
export const publishedLens = (lens: Lens): Lens => LENS_INFO[lens]?.restatedOf ?? lens

/**
 * The lenses that a trend can't be broken down by, with the reason: they split nothing in any year, in any of their
 * groupings. The lens chosen is never one of them (cbrief-065; the rule is One panel's).
 */
export function trendOff(c: Common, ds: YearData[], year: number, lens: Lens, path: string[], measure: Measure, by: Lens, restate: boolean, drill: Step[] = []): Partial<Record<Lens, string>> {
  const out: Partial<Record<Lens, string>> = {}
  for (const l of LENSES) {
    if (l.base === baseOf(by)) continue
    const ids = groupingsOf(l.id).map(g => g.id), ts = (ids.length ? ids : [l.id]).map(id =>
      trendBy(c, ds, year, lens, path, measure, (restate && LENS_INFO[id].restated) || id, drill))
    if (ts.every(t => !t.level)) out[l.id] = ts[0].none ?? ''
  }
  return out
}

/** A trend's selection for the notes on it: its rows in each year, and how many programs they have. */
function selected(ds: YearData[], sel: Selected[]): Pick<CodeLines, 'sel' | 'programs'> {
  const programs = new Set<string>()
  ds.forEach((d, i) => sel[i].idx.forEach(r => programs.add(label(d, 'program_code', r))))
  return { sel: ds.map((d, i) => ({ d, idx: sel[i].idx })), programs: programs.size }
}

/**
 * A selection's lines by inputs (cbrief-045, item 8): our statement's lines, or for net operating, revenues and expenses first,
 * as One panel breaks it down (breakdown). The selection is followed by its codes, as codeTrend does. The codes are the
 * selection's own.
 */
export function inputsTrend(c: Common, ds: YearData[], year: number, lens: Lens, path: string[], measure: Measure, drill: Step[] = []): CodeLines {
  while (path.length && path[path.length - 1] === ANY) path = path.slice(0, -1)
  const m = effectiveMeasure(lens, path, measure), { sel, named, steps, codes, followed, holders, published, moved } = trendSelection(c, ds, year, lens, path, m, drill)
  const gather = (col: Col) => {
    const sums = new Map<string, (number | null)[]>()
    ds.forEach((d, i) => sel[i].idx.forEach((r, j) => {
      const k = label(d, col, r)
      let v = sums.get(k)
      if (!v) { v = ds.map(() => null); sums.set(k, v) }
      v[i] = (v[i] ?? 0) + sel[i].val[j]
    }))
    return sums
  }
  const types = gather('type')
  const level: Col = types.size > 1 ? 'type' : 'line'
  const last = (v: (number | null)[]) => Math.abs([...v].reverse().find(x => x !== null) ?? 0)
  const lines = [...(level === 'type' ? types : gather('line'))]
  if (level === 'type') lines.sort((a, b) => TYPE_ORDER.indexOf(a[0]) - TYPE_ORDER.indexOf(b[0]))
  else lines.sort((a, b) => last(b[1]) - last(a[1]))
  // A line that is all of the selection opens too: inside it are the City's categories
  const open = openSteps(ds.find(d => d.year === year), lens, path, drill, level, m)
  return {
    level: lines.length ? level : null, charted: lines.length > 0,
    total: { name: [...named, ...steps].pop() ?? '', values: sel.map(s => (s.idx.length ? s.val.reduce((a, b) => a + b, 0) : null)) },
    parts: lines.map(([k, values]) => ({ name: display(level, k), values, open: open.get(k) })),
    named, steps, published, moved, followed, holders, codes: [...codes], none: lines.length ? undefined : NOTHING_HERE, ...selected(ds, sel),
  }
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
/** revision: whether the text names a published revision, as amounts do and staffing measures don't (cbrief-047, item 3). */
export interface Citation { text: string; url: string; after: string; revision: boolean }
export const citationString = (x: Citation) => `${x.text} ${x.url}${x.after}`
export const today = () => new Date().toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })
export const retrieved = () => ` (retrieved ${today()}).`
