// Staffing measures (cbrief-042): operating positions, average pay per position and average support per position, from
// output/staffing.csv, which scripts/export_dashboard.py writes into common.json. The arithmetic is here, as in model.ts.
//
// They are given only for whole programs, groups of programs and the whole City: never for a service, an activity, a
// category or a commitment item. The City groupings of By functions hold services, so a group there can hold only part of a
// program. A program counts as whole in a group that holds all of its direct service costs, because those are the only
// costs that the measures use (Henrik, 2026-12-26; cbrief-063, part 1). One panel and Compare then show the group's whole
// programs, if they have at least half of the positions, and name each program left out (staffOfRows); a trend shows such a
// group only in the years when every program is whole (cbrief-058, part 4). A group adds first, then divides. Programs without a measure are left out of both the positions and the
// dollars, and are listed. The positions in parking tag operations (Non-Program Expenditures, P30:
// 407 in 2019, 397 in 2020 and 394 from 2021) have no measure: they show on a line of their own (Henrik, 2026-12-22, choice A).
//
// Positions can be shown per 100,000 population, as amounts can (cbrief-045, item 5, replacing cbrief-042's rule). The two
// dollar figures are averages over the positions, so population never applies to them.

import type { Col, Common, StaffEntry, TrendNote, YearData } from './data'
import { label } from './data'
import type { Lens, Measure, Moved, Open, Published, Scale, Step } from './model'
import { LENS_INFO, LEVEL_NAMES, LEVELS, TOP_LINES, MAX_LINES, breakdown, codeName, copiesNext, display, factor, hiddenCode, isProgram, isTypeLens, listWords, movedReason, openPaths, openSteps, placedBy, select, startOf, trendSelection, yearsWords } from './model'

/** Non-Program Expenditures: its staff are parking tag operations, counted but with no figures per position. */
export const TAGS = 'P30'

/** Two programs whose counts and dollars fit only together (output/staffing.csv, count_method): both have the pair's averages. */
const TOGETHER = 'measured together'
/** The programs measured together in a year, or none. */
export const measuredTogether = (c: Common, year: number): string[] =>
  Object.entries(c.staffing?.by_year[String(year)] ?? {}).filter(([, e]) => e.method === TOGETHER).map(([code]) => code)

/** Why nothing shows for a selection below the program. */
export const STAFF_WHERE = 'Staffing measures are given for whole programs and groups of programs only.'

/** Why a group of the City groupings has none in One panel or Compare (cbrief-058, part 4). */
export const STAFF_NONE_WHOLE = 'The City counts staff by program, and no program is whole here: part of each is in another group.'
export const STAFF_UNDER_HALF = 'The City counts staff by program, and the programs that are whole here have less than half of the positions.'
export const STAFF_NO_MEASURE = 'The City counts staff by program, and no program that is whole here has a staffing measure.'

/** Why the list under the staffing figures stops at a program (cbrief-058, part 5). */
export const STAFF_DEEPEST = 'The City counts staff by program, so this is as far as staffing goes.'
/** Why the list can't be broken down By inputs. */
export const STAFF_BY_INPUTS = "The City counts staff by program, not by kind of cost, so staffing can't be broken down By inputs"
/** Why a staffing trend's other lenses are greyed out (cbrief-065). */
export const STAFF_OWN_LENS = 'In Trend, staffing is broken down only by the lens that the selection was made with.'
/** Why Break down has no effect where there are no staffing figures. */
export const STAFF_NO_PARTS = 'There are no staffing figures here to break down'
/** Why a City grouping can't list the programs of its lowest groups. */
export const STAFF_NO_LIST = 'These groupings have only services below this, and the City counts staff by program. Break it down By program to see the programs.'

/** Why most groups of the City groupings have only dashes in a trend (cbrief-047, item 1; the rule of cbrief-063, part 1). */
export const STAFF_BY_FUNCTIONS = 'A group has staffing measures only in the years when it holds all the direct service costs of each of its programs, because the City counts staff by program.'

/** Added to it, because the same group can have figures in One panel (cbrief-058, part 4). */
export const STAFF_TREND_GAPS = 'One panel and Compare also give figures where the whole programs have at least half of the positions, and name each program left out.'

export type StaffMeasure = 'positions' | 'pay' | 'support' | 'total'
export const STAFF_NAMES: Record<StaffMeasure, string> = {
  positions: 'Operating positions', pay: 'Average pay per position', support: 'Average support per position',
  total: 'Average total per position',
}
/** What the average total is, after STAFF_TERMS wherever it shows. */
export const STAFF_TOTAL_TERMS = 'The average total is average pay and average support added together, so it leaves out the same costs that they do.'
/** What a staffing trend charts: one measure, or positions, pay and support as an index (cbrief-045, item 6). */
export type StaffChoice = StaffMeasure | 'all'
/** The three on one chart. The average total isn't one of them, because it's pay and support again. */
export const STAFF_MEASURES: StaffMeasure[] = ['positions', 'pay', 'support']
/** Every measure that a chart can show by itself (cbrief-061, part 6). */
export const STAFF_CHARTED: StaffMeasure[] = [...STAFF_MEASURES, 'total']

/** A measure's name as the settings give it: positions can be per 100,000 population, the averages can't. */
export const staffName = (m: StaffMeasure, scale: Scale) =>
  m === 'positions' && scale.per100k ? `${STAFF_NAMES.positions} per 100,000 population` : STAFF_NAMES[m]

/** Why Per 100,000 population leaves the dollar figures as they are. */
export const STAFF_AVERAGES = "The averages are per position, so population doesn't change them."

/** The methods of estimating a count, in words for readers (output/staffing.csv, count_method). */
export const METHOD_WORDS: Record<string, string> = {
  'all operating': 'all positions taken as operating',
  'TTC split by pay': "the TTC's count split between its two programs by pay",
  'book total less capital': "the budget book's total less the capital positions",
  'book total less capital share': "the budget book's total less an estimated capital share",
  "budget book's Wheel-Trans count": "the budget book's count for Wheel-Trans, all taken as operating, and the rest of the TTC's for its other program",
}

/**
 * The levels a staffing measure may be selected by: the columns at or above the program in any lens, and the levels a
 * lens looks up (such as the City's sections and categories under By functions, which has no program level). Whether a
 * selection then holds whole programs is found from its rows.
 */
let wholeCols: Set<Col> | null = null
function programLevels(): Set<Col> {
  if (wholeCols) return wholeCols
  wholeCols = new Set()
  for (const [lens, levels] of Object.entries(LEVELS)) {
    const at = levels.findIndex(isProgram)
    if (at >= 0) levels.slice(0, at + 1).forEach(c => wholeCols!.add(c))
    levels.slice(0, LENS_INFO[lens]?.lookups ?? 0).forEach(c => wholeCols!.add(c))
  }
  return wholeCols
}

/** Whether a trend's selection can have a staffing measure: each level of its path at or above the program. */
export const staffPathOk = (lens: Lens, path: string[], drill: Step[] = []) =>
  path.every((_v, i) => programLevels().has(LEVELS[lens][i])) && drill.every(s => programLevels().has(s.col))

/**
 * Each program code's number of rows with an amount in a year (after the filter). Rows of $0 are left out: they hold no
 * money, and under By functions the $0 placeholders the groupings don't place sit apart from their programs (cbrief-043).
 */
const rowCounts = new WeakMap<YearData, Map<string, number>>()
function countsOf(d: YearData): Map<string, number> {
  let m = rowCounts.get(d)
  if (!m) {
    m = new Map()
    for (let r = 0; r < d.n; r++) {
      if (d.amount[r] === 0) continue
      const k = label(d, 'program_code', r)
      m.set(k, (m.get(k) ?? 0) + 1)
    }
    rowCounts.set(d, m)
  }
  return m
}

/**
 * The program codes a selection holds, if it holds only whole programs, or null. Each level of the path and each
 * drill step must be a program or a level above it, and each program's rows must all be in the selection.
 * Under By inputs that leaves only the root. This and wholePrograms are the rule for amounts (allmoney.ts): there, a
 * program's every dollar counts. The staffing measures have a rule of their own (splitPrograms).
 */
export function staffCodes(d: YearData, lens: Lens, path: string[], drill: Step[] = []): string[] | null {
  const ok = programLevels(), levels = LEVELS[lens]
  if (path.some((_v, i) => !ok.has(levels[i]))) return null
  if (drill.some(s => !ok.has(s.col))) return null
  return wholePrograms(d, select(d, lens, path, 'all', drill).idx)
}

/**
 * The program codes of some rows of a year (all measures), if they are every row with an amount of each of those programs,
 * or null. Rows of $0 only give null; no rows give none.
 */
export function wholePrograms(d: YearData, rows: Iterable<number>): string[] | null {
  const here = new Map<string, number>()
  let any = false
  for (const r of rows) {
    any = true
    if (d.amount[r] === 0) continue
    const k = label(d, 'program_code', r)
    here.set(k, (here.get(k) ?? 0) + 1)
  }
  if (any && !here.size) return null
  const all = countsOf(d)
  for (const [k, n] of here) if (all.get(k) !== n) return null
  return [...here.keys()]
}

/** The statement line whose rows the staffing measures use: the same as DIRECT in scripts/export_staffing.py. */
const DIRECT = 'Direct service costs'

/** Each program code's number of rows with an amount in some rows of a year, and how many of them are direct service costs. */
function staffCounts(d: YearData, rows: Iterable<number>): Map<string, { all: number; direct: number }> {
  const m = new Map<string, { all: number; direct: number }>()
  for (const r of rows) {
    if (d.amount[r] === 0) continue
    const k = label(d, 'program_code', r)
    let n = m.get(k)
    if (!n) { n = { all: 0, direct: 0 }; m.set(k, n) }
    n.all++
    if (label(d, 'line', r) === DIRECT) n.direct++
  }
  return m
}
const yearCounts = new WeakMap<YearData, Map<string, { all: number; direct: number }>>()

/**
 * The programs of some rows of a year, for staffing: those held whole, and those held only in part. A program is whole
 * where the rows hold all of its direct service costs, which are all that the measures use, even if some of its other
 * costs or revenues are in another group (cbrief-063, part 1). One with no direct service costs needs every row.
 */
function splitPrograms(d: YearData, rows: Iterable<number>): { whole: string[]; part: string[] } {
  let all = yearCounts.get(d)
  if (!all) { all = staffCounts(d, Array.from({ length: d.n }, (_, r) => r)); yearCounts.set(d, all) }
  const whole: string[] = [], part: string[] = []
  for (const [k, n] of staffCounts(d, rows)) {
    const t = all.get(k)!, held = t.direct ? n.direct === t.direct : n.all === t.all
    ;(held ? whole : part).push(k)
  }
  return { whole, part }
}

/** The programs of some rows of a year, if staffing can be given for them all, or null. Rows of $0 only give null; no rows give none. */
function staffWhole(d: YearData, rows: number[]): string[] | null {
  const { whole, part } = splitPrograms(d, rows)
  return part.length || (rows.length && !whole.length) ? null : whole
}

/** A selection's staffing, or why it has none. */
export type StaffSelection = { f: StaffFigures; why: '' } | { f: null; why: string }

/**
 * The staffing of some rows of a year in One panel or Compare (cbrief-058, part 4). Whole programs only: a program held
 * in part is left out and named, never split. The figures show only if the whole programs have at least half of the
 * positions, with each program left out counted at its full number. Programs with no measure don't count towards the half.
 */
export function staffOfRows(c: Common, d: YearData, rows: Iterable<number>): StaffSelection {
  const list = [...rows], { whole, part } = splitPrograms(d, list)
  if (!part.length && (whole.length || !list.length)) return { f: staffFor(c, d.year, whole), why: '' }
  if (!part.length) return { f: null, why: STAFF_WHERE }     // rows of $0 only
  if (!whole.length) return { f: null, why: STAFF_NONE_WHOLE }
  const f = staffFor(c, d.year, whole)
  if (f.n === null) return { f: null, why: STAFF_NO_MEASURE }
  let left = 0
  for (const code of part) {
    const e = staffEntry(c, d.year, code)
    if (!e || hiddenCode(c, 'program_code', code)) continue
    const name = programName(c, code)
    if (code === TAGS) { if (e.n) f.parts.push({ code, name, n: e.n, estimated: false, tags: true }) }
    else if (e.in_totals && e.n !== null) {
      left += e.n
      f.parts.push({ code, name, n: e.n, estimated: e.source === 'estimate', tags: false })
    } else if ((e.pay ?? 0) > 0) f.left.push({ code, name, reason: staffNote(c, e.note) || e.method })
  }
  f.parts.sort((a, b) => Number(a.tags) - Number(b.tags) || b.n - a.n)
  return f.n >= left ? { f, why: '' } : { f: null, why: STAFF_UNDER_HALF }
}

/** The staffing of a selection: each level of its path and each drill step at a program or above it. */
export function staffOf(c: Common, d: YearData, lens: Lens, path: string[], drill: Step[] = []): StaffSelection {
  const ok = programLevels(), levels = LEVELS[lens]
  if (path.some((_v, i) => !ok.has(levels[i])) || drill.some(s => !ok.has(s.col))) return { f: null, why: STAFF_WHERE }
  return staffOfRows(c, d, select(d, lens, path, 'all', drill).idx)
}

/** A row of the list under the staffing figures. Without figures (f is null), a group can't be opened either. */
export interface StaffRow { value: string; name: string; f: StaffFigures | null; why: string }
export interface StaffList {
  level: Col | null           // the column of the rows, or null where there is no list
  levelName: string
  rows: StaffRow[]
  /** The City groupings: programs in two or more of the groups listed, and whole in none, which can't be put in any. */
  shared: StaffFigures | null
  sharedWords: string         // each of those programs, with its positions
  /** Whole programs of the groups that have no figures of their own, so that the rows still add up to the total. */
  others: StaffFigures | null
  why: string                 // where there is no list, why
}

/**
 * The list under the staffing figures in One panel (cbrief-058, part 5): a row for each program or group in the
 * selection, by the lens chosen. The rows, with the programs in more than one group, add up to the selection's total.
 */
export function staffList(c: Common, d: YearData, lens: Lens, path: string[], drill: Step[], by: Lens): StaffList {
  const none = (why: string): StaffList => ({ level: null, levelName: '', rows: [], shared: null, sharedWords: '', others: null, why })
  const { whole, part } = splitPrograms(d, select(d, lens, path, 'all', drill).idx)
  if (whole.length + part.length === 1) return none(STAFF_DEEPEST)
  if (isTypeLens(by)) return none(`${STAFF_BY_INPUTS}. To see a list here, choose another lens under Further breakdown.`)
  const bd = breakdown(d, lens, path, 'all', by, drill)
  const level = bd.level
  if (!level || !programLevels().has(level)) return none(LENS_INFO[by]?.def.grouping === 'city' ? STAFF_NO_LIST : bd.reason ?? STAFF_DEEPEST)
  const groups = new Map<string, number[]>()
  for (const r of bd.rows.idx) {
    const v = label(d, level, r)
    const g = groups.get(v)
    if (g) g.push(r)
    else groups.set(v, [r])
  }
  const inPart = new Set(part), seen = new Map<string, number>(), placed = new Set<string>()
  const rows: StaffRow[] = [], others: string[] = []
  for (const [value, idx] of groups) {
    const own = splitPrograms(d, idx), codes = [...own.whole, ...own.part]
    // Rows of $0 only hold nothing. A row with nothing but programs that the selection leaves out is named with them
    if (!codes.length || codes.every(k => inPart.has(k))) continue
    codes.forEach(k => seen.set(k, (seen.get(k) ?? 0) + 1))
    own.whole.forEach(k => placed.add(k))
    const s = staffOfRows(c, d, idx)
    if (!s.f) others.push(...own.whole)
    rows.push({ value, name: display(level, value), f: s.f, why: s.f ? (s.f.n === null ? s.f.none || s.f.notes[0] || '' : '') : s.why })
  }
  rows.sort((a, b) => (b.f?.n ?? -1) - (a.f?.n ?? -1) || a.name.localeCompare(b.name))
  const shared = whole.filter(k => (seen.get(k) ?? 0) > 1 && !placed.has(k))
  const each = shared.map(k => ({ name: programName(c, k), e: staffEntry(c, d.year, k) }))
    .filter(x => x.e?.in_totals && x.e.n !== null).sort((a, b) => b.e!.n! - a.e!.n!)
  return {
    level, levelName: LEVEL_NAMES[level] ?? level, rows, why: '',
    shared: shared.length ? staffFor(c, d.year, shared) : null,
    sharedWords: each.length ? `In more than one group: ${listWords(each.map(x => `${x.name} (${positions(x.e!.n!)} positions${x.e!.source === 'estimate' ? ', estimated' : ''})`))}. ` +
      `Part of ${each.length === 1 ? 'it' : 'each'} is in each of two or more of the groups listed, and the City counts staff by program.` : '',
    others: others.length ? staffFor(c, d.year, others) : null,
  }
}

/** A year's staffing for some rows in a trend: their programs' figures where the rows hold whole programs, or else none, with STAFF_WHERE. */
function staffForRows(c: Common, d: YearData, rows: number[]): StaffFigures {
  const codes = staffWhole(d, rows)
  if (codes) return staffFor(c, d.year, codes)
  return { ...staffFor(c, d.year, []), none: STAFF_WHERE }
}

/** A program's staffing in a year, or undefined. */
export const staffEntry = (c: Common, year: number, code: string): StaffEntry | undefined => c.staffing?.by_year[String(year)]?.[code]
export const staffNote = (c: Common, i: number) => (i >= 0 ? c.staffing.notes[i] ?? '' : '')

export interface StaffFigures {
  year: number
  n: number | null           // operating positions of the programs with a measure, or null if none has one
  pay: number; support: number   // their pay (capital recoveries taken off) and support, in dollars of the year
  ppp: number | null; spp: number | null   // per position, in dollars of the year
  count: number               // programs with a measure
  single: string | null       // the code, where one program has a measure
  codes: string[]             // the programs with a measure
  estimated: { code: string; name: string; method: string; n: number; note: string }[]
  estimatedN: number
  left: { code: string; name: string; reason: string }[]   // programs with pay but no measure
  /** Programs held only in part, left out, with their full number of positions (staffOfRows). tags: parking tag operations. */
  parts: { code: string; name: string; n: number; estimated: boolean; tags: boolean }[]
  tags: number | null         // positions in parking tag operations, shown on their own line
  notes: string[]             // notes on how a figure is given (the TTC, parking tag operations)
  none: string                // where nothing can be given, why
}

const programName = (c: Common, code: string) => codeName(c, 'program_code', code) ?? code

/** The staffing of a set of programs in a year: added up first, then divided. */
export function staffFor(c: Common, year: number, codes: Iterable<string>): StaffFigures {
  const by = c.staffing?.by_year[String(year)] ?? {}
  const f: StaffFigures = {
    year, n: null, pay: 0, support: 0, ppp: null, spp: null, count: 0, single: null, codes: [],
    estimated: [], estimatedN: 0, left: [], parts: [], tags: null, notes: [], none: '',
  }
  let n = 0
  const measured = f.codes, reasons: string[] = []
  for (const code of codes) {
    const e = by[code]
    if (!e || hiddenCode(c, 'program_code', code)) continue
    if (code === TAGS) {
      if (e.n) f.tags = e.n
      continue
    }
    if (e.in_totals && e.n !== null) {
      n += e.n; f.pay += e.pay ?? 0; f.support += e.support ?? 0; f.count++
      measured.push(code)
      if (e.source === 'estimate') {
        f.estimated.push({ code, name: programName(c, code), method: e.method, n: e.n, note: staffNote(c, e.note) })
        f.estimatedN += e.n
      }
    } else if ((e.pay ?? 0) > 0) {
      f.left.push({ code, name: programName(c, code), reason: staffNote(c, e.note) || e.method })
    } else reasons.push(staffNote(c, e.note))
  }
  // Two programs measured together, with only one of them here: its own dollars don't fit its count, so the pair's averages
  // stand in for them. With both here, their dollars add up as they are (cbrief-061)
  const pair = measuredTogether(c, year), alone = measured.filter(k => pair.includes(k))
  if (alone.length < pair.length) for (const k of alone) {
    const e = by[k]
    f.pay += e.ppp! * e.n! - (e.pay ?? 0)
    f.support += e.spp! * e.n! - (e.support ?? 0)
    if (measured.length > 1 && e.mnote >= 0) f.notes.push(staffNote(c, e.mnote))
  }
  if (f.count) {
    f.n = n
    const one = f.count === 1 ? by[measured[0]] : null
    f.single = one ? measured[0] : null
    // One program keeps its own figures: the TTC's two programs share the TTC's average pay per position
    f.ppp = one ? one.ppp : f.pay / n
    f.spp = one ? one.spp : f.support / n
    if (one && one.mnote >= 0) f.notes.push(staffNote(c, one.mnote))
  } else if (f.tags !== null) {
    f.notes.push(staffNote(c, by[TAGS].mnote))
  } else {
    f.none = f.left.map(x => x.reason)[0] ?? (reasons.find(Boolean) || 'No staff are budgeted here.')
  }
  return f
}

/**
 * Whether a note on years for staffing alone (measures: staffing) is about some figures: where they have one of its
 * programs without the others. Figures that hold all of them don't change when a service moves between them.
 */
export const staffNoteFor = (n: TrendNote, figs: (StaffFigures | null)[]) =>
  !!n.measures?.includes('staffing') && figs.some(f => {
    const has = (n.codes ?? []).filter(k => f?.codes.includes(k)).length
    return has > 0 && has < n.codes!.length
  })

/** The file the measures come from, on GitHub. */
export const staffFileLink = (c: Common) => `https://github.com/HenrikBechmann/budgetpedia-toronto/blob/main/${c.staffing.file}`

/** "in 2026 dollars" or "in dollars of 2024", for the averages. */
export const staffDollars = (c: Common, year: number, s: Scale) => (s.real ? `in ${c.base_year} dollars` : `in dollars of ${year}`)

/** What pay and support are, in one sentence. */
export const STAFF_TERMS = "These are averages: the total for pay or support, divided by the operating positions. They aren't what any one person earns. " +
  'Pay is salaries and benefits, less what is recovered from capital projects; support is the rest of direct service costs, such as materials, equipment and utilities, but not contracted services. A group adds up first, then divides.'

/** The figures per position in the dollars chosen: 2026 dollars convert them. They are averages, so per 100,000 never applies. */
export const perPosition = (c: Common, f: StaffFigures, scale: Scale) => {
  const k = factor(c, f.year, { real: scale.real, per100k: false })
  return {
    ppp: f.ppp === null ? null : f.ppp * k, spp: f.spp === null ? null : f.spp * k,
    // From the unrounded averages, so it can differ by a dollar from the two as shown
    total: f.ppp === null || f.spp === null ? null : (f.ppp + f.spp) * k,
  }
}

/** Positions as the settings give them: as counted, or per 100,000 of the City's population that year. */
export const scaledPositions = (c: Common, year: number, n: number, scale: Scale) =>
  n * factor(c, year, { real: false, per100k: scale.per100k })

/** Positions in words: per 100,000 with one decimal, or two below 10. */
export const positionsText = (v: number, scale: Scale) => {
  if (!scale.per100k) return positions(v)
  const digits = Math.abs(v) < 10 ? 2 : 1
  return v.toLocaleString('en-CA', { minimumFractionDigits: digits, maximumFractionDigits: digits })
}

export const positions = (v: number) => v.toLocaleString('en-CA', { maximumFractionDigits: 1 })
export const dollars = (v: number) => `$${Math.round(v).toLocaleString('en-CA')}`

/** "plus 394 in parking tag operations, which have no measure": the count, or per 100,000 population. */
export const tagsLine = (c: Common, year: number, n: number, scale: Scale) =>
  `plus ${positionsText(scaledPositions(c, year, n, scale), scale)}${scale.per100k ? ' per 100,000 population' : ''} in parking tag operations, which have no measure`

/** Why the figures are marked as estimated: for one program its own note, for a group the programs and methods. */
export function estimateWords(f: StaffFigures): string {
  if (!f.estimated.length || f.n === null) return ''
  if (f.single) return `Estimated count: ${f.estimated[0].note || METHOD_WORDS[f.estimated[0].method] || f.estimated[0].method}`
  const byMethod = new Map<string, string[]>()
  for (const e of f.estimated) byMethod.set(e.method, [...(byMethod.get(e.method) ?? []), e.name])
  const share = f.estimatedN / f.n
  return `${positions(f.estimatedN)} of the ${positions(f.n)} positions (${(share * 100).toFixed(0)}%) are our estimates: ` +
    [...byMethod].map(([m, names]) => `${METHOD_WORDS[m] ?? m} (${names.join(', ')})`).join('; ') + '.'
}

/** "Left out, with no measure: City Council (the count appears to cover elected officials only …)" */
export function leftWords(f: StaffFigures): string {
  if (!f.left.length) return ''
  return `Left out of both the positions and the dollars, with no measure: ${f.left.map(x => x.name).join(', ')}.`
}

/** "Left out: Environment, Climate and Forestry (524.6 positions). Part of it is in another group, …" (cbrief-058, part 4) */
export function partWords(f: StaffFigures): string {
  if (!f.parts.length) return ''
  const each = f.parts.map(x => `${x.name} (${positions(x.n)} positions${x.tags ? ' in parking tag operations' : x.estimated ? ', estimated' : ''})`)
  return `Left out: ${listWords(each)}. Part of ${each.length === 1 ? 'it' : 'each'} is in another group, and the City counts staff by program.`
}

/**
 * A program's reasons for having no measure, over the years of a trend: one entry for each wording, with its years
 * (cbrief-052, item 4). Reasons that differ only in their dollar amounts are one wording, and each amount that changes
 * is given with its years: "$19.1 million (2019), $19.2 million (2020 to 2021)". No year, amount or reason is dropped.
 */
export function reasonsByYears(reasons: { year: number; reason: string }[]): { years: number[]; text: string }[] {
  const AMOUNT = /\$\d[\d,]*(?:\.\d+)?(?: (?:million|billion))?/g
  const same = new Map<string, { year: number; amounts: string[] }[]>()
  for (const { year, reason } of reasons) {
    const words = reason.replace(AMOUNT, '\0')
    same.set(words, [...(same.get(words) ?? []), { year, amounts: reason.match(AMOUNT) ?? [] }])
  }
  return [...same].map(([words, each]) => {
    let at = -1
    const text = words.replace(/\0/g, () => {
      at++
      const by = new Map<string, number[]>()
      each.forEach(e => by.set(e.amounts[at], [...(by.get(e.amounts[at]) ?? []), e.year]))
      return by.size === 1 ? each[0].amounts[at] : listWords([...by].map(([a, ys]) => `${a} (${yearsWords(ys)})`))
    })
    return { years: each.map(e => e.year), text }
  })
}

// The staffing trend: the selection's parts, year by year

/**
 * Whether a trend's selection has staffing: a whole program, a group or the City in at least one year. A year not loaded
 * yet counts as having it, so that the choice isn't taken away while the years load.
 */
export function staffApplies(c: Common, ds: (YearData | undefined)[], year: number, lens: Lens, path: string[], drill: Step[] = []): boolean {
  if (!staffPathOk(lens, path, drill)) return false
  if (!path.length && !drill.length) return true
  const got = ds.filter(d => d !== undefined)
  if (got.length < ds.length) return true
  const { sel } = trendSelection(c, got, year, lens, path, 'all', drill)
  return got.some((d, i) => sel[i].idx.length > 0 && staffWhole(d, sel[i].idx) !== null)
}

/** open: what a click on its name opens, in the year shown (openPaths, openSteps). */
export interface StaffLine { name: string; figs: StaffFigures[]; open?: Open }
export interface StaffTrend {
  ok: boolean
  level: Col | null       // the level of the lines, or null for one line
  levelName: string
  total: StaffLine
  parts: StaffLine[]      // all of them, largest first by positions in any year
  charted: StaffLine[]    // the five largest, or all of up to six
  rest: StaffLine | null  // the others, added up first, then divided
  codes: string[]         // every code in the selection, in any year
  sel: { d: YearData; idx: number[] }[]   // the selection's rows in each year
  named: string[]         // the path, each program under its latest name, as the amounts' titles have it (trendSelection)
  steps: string[]         // the names of the steps inside the selection, likewise
  published: Published[]  // the names the selection was published under (cbrief-071)
  moved: Moved | null     // the years when its unit is in another area
  lenses: Lens[]          // the lenses that place it: its own, and those that a step is a group of
}

/**
 * A staffing trend: the selection's programs or groups of programs, each followed by code through the years,
 * as the amounts' trend selects them (trendSelection). Only for selections of whole programs: the path's levels at
 * or above the program. The rule of five applies, ranked by positions in any year. drill: the steps inside the selection;
 * the lines start below them (cbrief-069).
 */
export function staffTrend(c: Common, ds: YearData[], year: number, lens: Lens, path: string[], measure: Measure, drill: Step[] = []): StaffTrend {
  const levels = LEVELS[lens], ok = programLevels()
  const empty: StaffTrend = { ok: false, level: null, levelName: '', total: { name: '', figs: [] }, parts: [], charted: [], rest: null, codes: [], sel: [], named: path, steps: [], published: [], moved: null, lenses: [lens] }
  if (!staffPathOk(lens, path, drill)) return empty
  const { sel, named, steps, published, moved } = trendSelection(c, ds, year, lens, path, 'all', drill)
  const all = new Set<string>()
  ds.forEach((d, i) => sel[i].idx.forEach(r => all.add(label(d, 'program_code', r))))
  // Each year's figures only where its rows are whole programs (a group of the City groupings can hold part of one)
  const total: StaffLine = { name: [...named, ...steps].pop() ?? '', figs: ds.map((d, i) => {
    const f = staffForRows(c, d, sel[i].idx)
    return moved?.years.includes(d.year) ? { ...f, none: movedReason(moved) } : f
  }) }
  // The level of the lines: the next one at or above the program that splits the selection
  let level: Col | null = null
  let groups = new Map<string, Set<string>[]>(), groupRows = new Map<string, number[][]>()
  const lookups = LENS_INFO[lens]?.lookups ?? 0, key = lookups ? LENS_INFO[lens].key : null
  for (let at = startOf(lens, lens, path, drill); at < levels.length && ok.has(levels[at]); at++) {
    const col = levels[at], program = isProgram(col)
    if (!program && at < lookups && ds.every((d, i) => copiesNext(d, sel[i], lens, at))) continue
    const g = new Map<string, Set<string>[]>(), gr = new Map<string, number[][]>()
    ds.forEach((d, i) => sel[i].idx.forEach(r => {
      // A $0 placeholder that a grouping doesn't place ("Not placed", cbrief-043) is no line, as in codeTrend
      if (at < lookups && key && hiddenCode(c, key, label(d, key, r))) return
      const code = label(d, 'program_code', r)
      const k = program ? code : label(d, col, r)
      let rs = gr.get(k)
      if (!rs) { rs = ds.map(() => []); gr.set(k, rs) }
      rs[i].push(r)
      if (hiddenCode(c, 'program_code', code)) return
      let v = g.get(k)
      if (!v) { v = ds.map(() => new Set<string>()); g.set(k, v) }
      v[i].add(code)
    }))
    if (g.size <= 1 && !program) continue
    if (g.size > 1) { level = col; groups = g; groupRows = gr }
    break
  }
  const at = ds.findIndex(d => d.year === year)
  const open: Map<string, Open> = drill.length ? openSteps(ds[at], lens, path, drill, level, 'all') : openPaths(ds[at], lens, path, sel[at], level, measure)
  const inside = (o: Open) => (Array.isArray(o) ? staffTrend(c, ds, year, lens, o, measure) : staffTrend(c, ds, year, lens, path, measure, [...drill, o]))
  const keyed = [...groups].map(([k, sets]) => ({
    k, sets, line: { name: level && isProgram(level) ? programName(c, k) : k, figs: ds.map((d, i) => staffForRows(c, d, groupRows.get(k)![i])), open: open.get(k) } as StaffLine,
  }))
  // In the City groupings, a group with no figure in any year, for itself or inside it, has nothing to open (cbrief-063,
  // part 3; cbrief-065, part 5)
  const blank = (l: StaffLine) => l.figs.every(f => f.n === null && f.tags === null)
  if (key === 'service_code') keyed.forEach(({ line }) => {
    if (line.open && blank(line) && inside(line.open).parts.every(p => blank(p) && !p.open)) line.open = undefined
  })
  // Two programs of the same name would share a line's name: add the code
  const seen = new Map<string, number>()
  keyed.forEach(p => seen.set(p.line.name, (seen.get(p.line.name) ?? 0) + 1))
  keyed.forEach(p => { if ((seen.get(p.line.name) ?? 0) > 1) p.line.name = `${p.line.name} (${p.k})` })
  const peak = (l: StaffLine) => Math.max(0, ...l.figs.map(f => f.n ?? 0))
  keyed.sort((a, b) => peak(b.line) - peak(a.line))
  const parts = keyed.map(p => p.line)
  let charted = parts, rest: StaffLine | null = null
  if (keyed.length > MAX_LINES) {
    charted = parts.slice(0, TOP_LINES)
    const others = keyed.slice(TOP_LINES)
    rest = { name: 'The rest', figs: ds.map((d, i) => staffForRows(c, d, others.flatMap(p => groupRows.get(p.k)![i]))) }
  }
  return { ok: true, level, levelName: level ? LEVEL_NAMES[level] ?? level : '', total, parts, charted, rest, codes: [...all], sel: ds.map((d, i) => ({ d, idx: sel[i].idx })),
    named, steps, published, moved, lenses: [...new Set([lens, ...drill.flatMap(s => placedBy(s) ?? [])])],
  }
}

/** Whether a trend has a year with no figures because a group of services holds only part of a program: the City groupings only. */
export const partPrograms = (t: StaffTrend) =>
  t.lenses.some(l => LENS_INFO[l]?.key === 'service_code') && [t.total, ...t.parts].some(l => l.figs.some(f => f.none === STAFF_WHERE))

/** A staffing line's values for a measure, as the settings give them. */
export function staffValues(c: Common, l: StaffLine, m: StaffMeasure, scale: Scale): (number | null)[] {
  return l.figs.map(f => {
    if (m === 'positions') return f.n === null ? null : scaledPositions(c, f.year, f.n, scale)
    const p = perPosition(c, f, scale)
    return m === 'pay' ? p.ppp : m === 'support' ? p.spp : p.total
  })
}

/** A staffing value in words, as the settings give it. */
export const staffText = (m: StaffMeasure, v: number, scale: Scale) => (m === 'positions' ? positionsText(v, scale) : dollars(v))

export interface StaffIndex {
  base: number | null   // the first year with all three measures, which is 100
  baseAt: number        // its place in figs, or -1
  reason: string        // where there is no index, why
  lines: { m: StaffMeasure; real: (number | null)[]; index: (number | null)[] }[]
}

/**
 * All three measures of one selection as an index (cbrief-045, item 6): each is 100 in the first year that has all three,
 * worked out from the figures as the settings give them. A year without a measure is null, so that its line has a gap.
 */
export function staffIndex(c: Common, total: StaffLine, scale: Scale): StaffIndex {
  const real = STAFF_MEASURES.map(m => staffValues(c, total, m, scale))
  // A figure of zero can't be the start of an index
  const whole = total.figs.map((_f, i) => real.every(vs => vs[i] !== null && vs[i]! > 0))
  const enough = whole.filter(Boolean).length >= 2
  const at = enough ? whole.indexOf(true) : -1
  const none = total.figs.map(f => f.none).find(Boolean)
  return {
    base: at >= 0 ? total.figs[at].year : null,
    baseAt: at,
    reason: enough ? '' : `An index needs at least two years with all three measures, and this selection has ${whole.some(Boolean) ? 'only one' : 'none'}.${none ? ` ${none}` : ''}`,
    lines: STAFF_MEASURES.map((m, j) => ({
      m, real: real[j],
      index: real[j].map((v, i) => (at < 0 || i < at || v === null ? null : (v / real[j][at]!) * 100)),
    })),
  }
}
