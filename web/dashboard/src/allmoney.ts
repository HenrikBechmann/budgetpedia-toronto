// The two measures that count all of a program's money (pbrief-017, cbrief-055): "Where all the money comes from" and
// "Where all the money goes". Each is a bar of parts, every part positive, and the two bars are the same length.
// The arithmetic is here, as model.ts holds the rest: components never add things up themselves.
//
// Every row of a program goes into exactly one sum (kindOf). A row that fits none is an error, never left out.
// "Taxes and general revenue" is the remainder: what a selection needs once its other money is counted. It has no rows
// of its own in a program. The corporate accounts, where the City collects its taxes, are listed in common.json
// (scripts/export_dashboard.py takes them from mappings/program-organization.csv): the list is a grouping, so it
// isn't in the code.

import type { Common, TrendNote, YearData } from './data'
import { label } from './data'
import type { Lens, Moved, Published, Selected, Step } from './model'
import { isTypeLens, LENS_INFO, LEVELS, noteHolds, trendSelection } from './model'
import { staffCodes, wholePrograms } from './staffing'

export type Flow = 'from' | 'to'

/** Money coming in: each sum is positive when money comes in (the rows' amounts reversed). */
const IN = ['own_f', 'own_w', 'own_o', 'gov_p', 'gov_f', 'gov_c', 't_prop', 't_ltt', 't_gen', 'res', 'charged', 'div_in'] as const
/** Money going out: each sum is the rows' amounts as they are. */
const OUT = ['charges', 'div_out', 'c_dir', 'c_out', 'c_gr', 'debt_i', 'debt_p', 'tores', 'tocap'] as const
export type SumKey = (typeof IN)[number] | (typeof OUT)[number]
export const SUM_KEYS: readonly SumKey[] = [...IN, ...OUT]
const COMES_IN = new Set<SumKey>(IN)

/** A program's rows in a year, added up: the sums, and what the Revenues and Expenses measures show for it. */
export interface ProgramSums { code: string; v: Record<SumKey, number>; rows: number; amount: number; revenues: number; expenses: number }

// Our statement's lines, and the City's category that stays with a corporate account's own revenue
const REVENUE: Record<string, SumKey> = {
  'Provincial support': 'gov_p', 'Federal support': 'gov_f', 'Expected COVID-19 support': 'gov_c',
  'Property tax and special levies': 't_prop', 'Land transfer tax': 't_ltt',
}
const OWN: Record<string, SumKey> = { 'User fees and licences': 'own_f', 'Sale of water': 'own_w', 'All other revenue': 'own_o' }
const EXPENSE: Record<string, SumKey> = {
  'Direct service costs': 'c_dir', Offsets: 'c_dir', Outsourcing: 'c_out', 'Grants and transfers': 'c_gr', 'Debt interest': 'debt_i',
}
const TRANSFER: Record<string, SumKey> = {
  'Contributions from reserves': 'res', 'Parking Authority earlier earnings': 'res', 'Debt principal': 'debt_p',
  'Contributions to reserves': 'tores', 'To capital': 'tocap',
}
const CHARGES = 'Internal charges', DIVIDEND = 'Parking Authority dividend', DEVELOPMENT = 'Development charges'

/**
 * The sum a row goes into, or null if it fits none. line is our statement's line (for a transfer, its kind);
 * adj is the row's category in our statement; corporate says whether its program is a corporate account.
 */
export function kindOf(type: string, line: string, adj: string, amount: number, corporate: boolean): SumKey | null {
  if (type === 'revenue') {
    if (REVENUE[line]) return REVENUE[line]
    if (!OWN[line]) return null
    // A corporate account's other revenue is general revenue, except development charges, which are for set uses
    return corporate && adj !== DEVELOPMENT ? 't_gen' : OWN[line]
  }
  if (type === 'expense') {
    if (line === CHARGES) return amount < 0 ? 'charged' : 'charges'
    return EXPENSE[line] ?? null
  }
  if (type === 'transfer') {
    if (line === DIVIDEND) return amount < 0 ? 'div_in' : 'div_out'
    return TRANSFER[line] ?? null
  }
  return null
}

/** The corporate accounts of a year, from common.json. */
export const corporateAccounts = (c: Common, year: number) => new Set(c.corporate_accounts?.[String(year)] ?? [])

const zero = () => Object.fromEntries(SUM_KEYS.map(k => [k, 0])) as Record<SumKey, number>

/** Each program's sums in a year (after any filter), by program code. Throws on a row that fits no sum. */
const sumsCache = new WeakMap<YearData, Map<string, ProgramSums>>()
export function programSums(c: Common, d: YearData): Map<string, ProgramSums> {
  let m = sumsCache.get(d)
  if (m) return m
  m = new Map()
  const corporate = corporateAccounts(c, d.year)
  if (!corporate.size) throw new Error(`No corporate accounts are listed for ${d.year}`)
  for (let r = 0; r < d.n; r++) {
    const code = label(d, 'program_code', r), type = label(d, 'type', r), a = d.amount[r]
    const k = kindOf(type, label(d, 'line', r), label(d, 'adj_category', r), a, corporate.has(code))
    if (!k) throw new Error(`${d.year}, source row ${d.sourceRow[r]}: a ${type} row on the line "${label(d, 'line', r)}" fits no part of the two bars`)
    let p = m.get(code)
    if (!p) { p = { code, v: zero(), rows: 0, amount: 0, revenues: 0, expenses: 0 }; m.set(code, p) }
    p.v[k] += COMES_IN.has(k) ? -a : a
    p.rows++
    p.amount += a
    if (type === 'revenue') p.revenues -= a
    else if (type === 'expense') p.expenses += a
  }
  sumsCache.set(d, m)
  return m
}

/** One program, a group of programs, or the whole City: only the City has no other City programs outside it. */
export type Scope = 'program' | 'group' | 'city'

// The parts of each bar, in the order drawn
export const FROM = { own: 0, gov: 1, res: 2, oth: 3, tax: 4 } as const
export const TO = { dir: 0, out: 1, gr: 2, debt: 3, oth: 4, res: 5, gen: 6, ref: 7 } as const

export interface AllMoney {
  scope: Scope
  codes: string[]            // the programs
  from: number[]             // the parts of "comes from", as FROM places them
  to: number[]               // the parts of "goes", as TO places them
  total: number              // the length of each bar
  remainder: number          // what the selection needs from taxes and general revenue (below zero: what it pays in)
  sub: Record<SumKey, number>   // the rows' sums, before anything is moved between parts
  revenues: number           // as the Revenues measure shows them
  expenses: number           // as the Expenses measure shows them
  rows: number
  costsIn: number            // costs below zero that are drawn as money coming in (step 5)
  refunds: number            // revenue below zero that is drawn as refunds going out (steps 2 and 4)
}

const add = (a: number[]) => a.reduce((x, y) => x + y, 0)
/** To the cent: sums of amounts in cents carry errors far smaller, which must not decide anything. */
const cents = (v: number) => Math.round(v * 100) / 100

/**
 * The two bars for some programs' sums. In order:
 * 1. For a group, charges and dividends between City programs are netted: only the difference shows, on one side.
 *    For the whole City nothing is outside it, so what is left over goes with direct service costs.
 * 2. Taxes below zero are refunds, on the "goes" bar.
 * 3. The remainder is everything that goes, less everything that comes from elsewhere. Above zero it is taxes and
 *    general revenue; below zero it is money paid to general revenue, on the "goes" bar.
 * 4. Any other source below zero is a refund too.
 * 5. A kind of cost below zero comes off the largest kind of cost. Where the costs are below zero in total, the kinds
 *    come off each other first, so none of them shows, and what is left is money coming in, with the selection's own
 *    revenue. "Below zero in total" is judged to the cent: costs that add up to zero, as CreateTO's do, leave an error
 *    of a billionth of a dollar either way.
 */
export function allMoney(programs: ProgramSums[], scope: Scope): AllMoney {
  const sub = zero()
  let revenues = 0, expenses = 0, rows = 0
  for (const p of programs) {
    for (const k of SUM_KEYS) sub[k] += p.v[k]
    revenues += p.revenues; expenses += p.expenses; rows += p.rows
  }
  let own = sub.own_f + sub.own_w + sub.own_o, gov = sub.gov_p + sub.gov_f + sub.gov_c, res = sub.res
  let tax = sub.t_prop + sub.t_ltt + sub.t_gen
  let othIn = sub.charged + sub.div_in, othOut = sub.charges + sub.div_out
  const costs = [sub.c_dir, sub.c_out, sub.c_gr]
  const debt = sub.debt_i + sub.debt_p, toRes = sub.tores + sub.tocap
  let ref = 0, gen = 0, costsIn = 0
  // 1
  if (scope === 'group') {
    const net = othIn - othOut
    othIn = Math.max(net, 0); othOut = Math.max(-net, 0)
  } else if (scope === 'city') {
    costs[0] += othOut - othIn
    othIn = 0; othOut = 0
  }
  // 2
  if (tax < 0) { ref -= tax; tax = 0 }
  // 3
  const remainder = add(costs) + debt + othOut + toRes + ref - (own + gov + res + othIn + tax)
  if (remainder > 0) tax += remainder
  else gen = -remainder
  // 4
  if (own < 0) { ref -= own; own = 0 }
  if (gov < 0) { ref -= gov; gov = 0 }
  const refunds = ref
  if (res < 0) { ref -= res; res = 0 }
  // 5
  if (cents(add(costs)) < 0) {
    // Only what is left once the kinds are taken off each other is money coming in
    costsIn = -add(costs)
    costs.fill(0)
    own += costsIn
  } else {
    for (;;) {
      const neg = costs.findIndex(v => v < 0)
      if (neg < 0) break
      const big = costs.indexOf(Math.max(...costs))
      // Nothing above zero is left to take it from: it is the error of a sum that comes to zero
      if (costs[big] <= 0) { costs[neg] = 0; continue }
      costs[big] += costs[neg]
      costs[neg] = 0
    }
  }
  const from = [own, gov, res, othIn, tax]
  const to = [costs[0], costs[1], costs[2], debt, othOut, toRes, gen, ref]
  return { scope, codes: programs.map(p => p.code), from, to, total: add(from), remainder, sub, revenues, expenses, rows, costsIn, refunds }
}

/** The two bars for the programs with these codes in a year. One program is never netted; a group is. */
export function allMoneyFor(c: Common, d: YearData, codes: string[], wholeCity: boolean): AllMoney {
  const sums = programSums(c, d)
  const programs = codes.map(k => sums.get(k)).filter((p): p is ProgramSums => !!p)
  return allMoney(programs, wholeCity ? 'city' : programs.length === 1 ? 'program' : 'group')
}

/** Why a selection below a program, or one that splits programs, can't show the two measures. */
export const FLOW_WHOLE = 'This measure covers whole programs.'
/** Why nothing under By inputs can. */
export const FLOW_INPUTS = 'One type of expense has no funding of its own.'

/** Whether a lens places whole programs: it has a program level, and its groups are of programs. */
export const flowLens = (lens: Lens) =>
  !isTypeLens(lens) && LENS_INFO[lens]?.key === 'program_code' && LEVELS[lens].some(c => c === 'program' || c.startsWith('program@'))

/**
 * The programs of a selection that the two measures can show, or why they can't show it. They cover whole programs
 * only (pbrief-017): a selection at or above the program, under a lens that places whole programs. Drill steps count
 * as part of the selection, as they do for staffing. A selection with no rows in the year has no reason: the panel
 * says that it isn't there.
 */
export function flowSelection(d: YearData, lens: Lens, path: string[], drill: Step[] = []): { codes: string[]; why?: undefined } | { codes?: undefined; why: string } {
  // With nothing selected, it's the whole City (or the filter's programs) under any lens
  if (path.length && isTypeLens(lens)) return { why: FLOW_INPUTS }
  if (path.length && !flowLens(lens)) return { why: `${FLOW_WHOLE.slice(0, -1)}, and the ${LENS_INFO[lens]?.def.grouping_label ?? `groups under “${LENS_INFO[lens]?.def.label ?? lens}”`} hold services.` }
  const codes = staffCodes(d, lens, path, drill)
  if (!codes) return { why: FLOW_WHOLE }
  return codes.length ? { codes } : { why: '' }
}

/** A part of a bar: its name, its colour, whether its figure is in dark ink, and the sums that are its lines. */
export interface Part { name: string; fill: string; dark: boolean; subs: [SumKey, string][] }

/** The parts of each bar, as FROM and TO place them. The names and colours are the approved design's (cbrief-055). */
export const PARTS: Record<Flow, Part[]> = {
  from: [
    { name: 'Fees and other revenue of its own', fill: '#f2a600', dark: true, subs: [['own_f', 'User fees and licences'], ['own_w', 'Sale of water'], ['own_o', 'Other revenue']] },
    { name: 'Provincial and federal support', fill: '#6b7d12', dark: false, subs: [['gov_p', 'Provincial'], ['gov_f', 'Federal'], ['gov_c', 'Expected COVID-19 support']] },
    { name: 'From reserves', fill: '#a3195b', dark: false, subs: [] },
    { name: 'From other City programs', fill: '#c49ef0', dark: true, subs: [] },
    { name: 'Taxes and general revenue', fill: '#257de0', dark: false, subs: [['t_prop', 'Property tax and special levies'], ['t_ltt', 'Land transfer tax'], ['t_gen', 'Other taxes and general revenue']] },
  ],
  to: [
    { name: 'Direct service costs', fill: '#f47230', dark: true, subs: [] },
    { name: 'Outsourcing', fill: '#8a5a00', dark: false, subs: [] },
    { name: 'Grants and transfers', fill: '#00b894', dark: true, subs: [] },
    { name: 'Debt charges', fill: '#2a4a9e', dark: false, subs: [['debt_i', 'Interest (our estimate)'], ['debt_p', 'Borrowing repaid (our estimate)']] },
    { name: 'To other City programs', fill: '#c49ef0', dark: true, subs: [] },
    { name: 'To reserves and capital', fill: '#a3195b', dark: false, subs: [['tores', 'To reserves'], ['tocap', 'To capital']] },
    { name: 'To general revenue', fill: '#257de0', dark: false, subs: [] },
    { name: 'Refunds of taxes and fees', fill: '#8a96a1', dark: true, subs: [] },
  ],
}

/** The smallest amount that a table of parts lists on a line of its own. */
export const SHOWN_FROM = 50000

/**
 * A part is shown from one dollar up. The City's rows are in cents, and a program's rows can be some cents away from
 * adding up (Solid Waste Management Services in 2019: 52 cents), so less than a dollar is rounding in the City's file.
 * The totals keep every cent.
 */
export const PART_FROM = 1

/**
 * The lines under a part: listed only where two or more are $50,000 or over and they add up to the part. A part that
 * holds something else too, such as the remainder in "Taxes and general revenue", has no lines.
 */
export function subLines(a: AllMoney, flow: Flow, i: number): [string, number][] {
  const lines = PARTS[flow][i].subs.map(([k, name]) => [name, a.sub[k]] as [string, number]).filter(l => Math.abs(l[1]) >= SHOWN_FROM)
  const all = add(PARTS[flow][i].subs.map(([k]) => a.sub[k]))
  return lines.length > 1 && Math.abs(all - a[flow][i]) < 20000 ? lines : []
}

/** A line of the table that compares a bar with the Revenues or Expenses measure: less means that it is taken off. */
export interface CompareLine { label: string; amount: number; less?: boolean }

/**
 * How each bar's total comes from the figure that the Revenues or Expenses measure shows: the first line is that
 * figure, and the lines add up to the bar's total (check 6 of cbrief-055). Every line is worked out by itself: none
 * is what is left over.
 */
export function comparison(a: AllMoney): Record<Flow, CompareLine[]> {
  const s = a.sub
  // What the bar shows of the money between City programs, beyond the charges that the Expenses measure already counts
  const between = a.to[TO.oth] - (s.charges - s.charged) + (a.scope === 'city' ? s.charges - s.charged + s.div_out - s.div_in : 0)
  return {
    from: [
      { label: 'Revenues, as that measure shows them', amount: a.revenues },
      { label: 'From reserves', amount: a.from[FROM.res] },
      { label: 'From other City programs', amount: a.from[FROM.oth] },
      { label: 'Taxes and general revenue passed on to it', amount: Math.max(a.remainder, 0) },
      { label: 'Refunds, shown here as money going out', amount: a.refunds },
      { label: 'Costs below zero, shown here as money coming in', amount: a.costsIn },
    ],
    to: [
      { label: 'Expenses, as that measure shows them', amount: a.expenses },
      { label: 'To reserves and capital', amount: a.to[TO.res] },
      { label: 'Borrowing repaid', amount: s.debt_p },
      { label: 'To general revenue', amount: a.to[TO.gen] },
      { label: 'Refunds of taxes and fees', amount: a.to[TO.ref] },
      { label: 'Costs below zero, shown here as money coming in', amount: a.costsIn },
      between >= 0
        ? { label: 'Costs charged or money passed to other City programs', amount: between }
        : { label: 'Money from other City programs, set against the costs', amount: -between, less: true },
    ],
  }
}

/** What a comparison's lines add up to. */
export const comparisonTotal = (lines: CompareLine[]) => add(lines.map(l => (l.less ? -l.amount : l.amount)))

/** A row of the list under a group: some programs, with a name. */
export interface Kid { name: string; codes: string[] }
export interface ListRow<K extends Kid> { kid: K; a: AllMoney; from: number[]; to: number[]; total: number; ownUse: boolean }

/**
 * The list under a group or the whole City: one bar for each of its parts, largest first. A part with nothing in its
 * bar is left out.
 *
 * The corporate accounts collect the City's taxes and pass most of them on. Listed beside programs that use that money,
 * they would show it a second time. So there a corporate account's bar shows only its own use: what it pays to general
 * revenue comes off both bars, from taxes first, then support from governments (in 2021 the corporate accounts pass on
 * more than their taxes), then the rest. passedOn is the total taken off. Selected by itself, a corporate account
 * shows everything.
 */
export function listRows<K extends Kid>(c: Common, d: YearData, kids: K[]): { rows: ListRow<K>[]; passedOn: number; ownUse: number } {
  const corporate = corporateAccounts(c, d.year)
  const isCorporate = (k: Kid) => k.codes.length > 0 && k.codes.every(x => corporate.has(x))
  const mixed = kids.some(isCorporate) && kids.some(k => !isCorporate(k))
  let passedOn = 0, ownUse = 0
  const rows = kids.map(kid => {
    const a = allMoneyFor(c, d, kid.codes, false)
    const from = [...a.from], to = [...a.to]
    const own = mixed && isCorporate(kid) && to[TO.gen] >= PART_FROM
    if (own) {
      let left = to[TO.gen]
      for (const i of [FROM.tax, FROM.gov, FROM.own, FROM.res, FROM.oth]) {
        const take = Math.min(left, from[i])
        from[i] -= take; left -= take
      }
      passedOn += to[TO.gen]; ownUse++
      to[TO.gen] = 0
    }
    return { kid, a, from, to, total: add(from), ownUse: own }
  }).filter(r => r.total >= PART_FROM).sort((x, y) => y.total - x.total)
  return { rows, passedOn, ownUse }
}

/** A selection's two bars year by year, for a trend: null in a year where it has no rows. */
export interface FlowYears { named: string[]; steps: string[]; published: Published[]; moved: Moved | null; all: (AllMoney | null)[]; sel: { d: YearData; s: Selected }[] }

/**
 * A trend of the two measures: the selection is followed as every trend follows it (trendSelection), and each year's
 * rows are whole programs, or the year shows nothing. A group is netted in each year by itself.
 */
export function flowTrend(c: Common, ds: YearData[], year: number, lens: Lens, path: string[], wholeCity: boolean, drill: Step[] = []): FlowYears {
  const { sel, named, steps, published, moved } = trendSelection(c, ds, year, lens, path, 'all', drill)
  const all = ds.map((d, i) => {
    const codes = wholePrograms(d, sel[i].idx)
    return codes && codes.length ? allMoneyFor(c, d, codes, wholeCity) : null
  })
  return { named, steps, published, moved, all, sel: ds.map((d, i) => ({ d, s: sel[i] })) }
}

/** Whether a note on years is for a measure: one that lists measures shows only under them (mappings/trend-notes.csv). */
export const noteFor = (n: TrendNote, measure: string) => !n.measures?.length || n.measures.includes(measure)

/**
 * The notes on years for a selection under one of the two measures, whatever the years compared (cbrief-055, part 5).
 * A note on statement lines shows where one of its lines is among the selection's rows, transfers included. A note
 * on programs or services shows where the selection has one of them: its programs, and one program's services, as
 * the other measures show them one level down. Notes on the City's categories alone don't show: these measures show
 * no category. A note for one measure only shows under it whatever the rows, unless the note it stands in for shows
 * (its id is that note's, with the measure's name added). A note that repeats one shown ("-codes") is left out.
 */
export function flowNotes(c: Common, flow: Flow, sel: { d: YearData; s: Selected }[]): TrendNote[] {
  const lines = new Set<string>(), units = new Set<string>(), programs = new Set<string>()
  for (const { d, s } of sel) for (const r of s.idx) { lines.add(label(d, 'line', r)); programs.add(label(d, 'program_code', r)) }
  programs.forEach(k => units.add(k))
  if (programs.size === 1) for (const { d, s } of sel) for (const r of s.idx) units.add(label(d, 'service_code', r))
  const shown = c.trend_notes.filter(n => noteFor(n, flow) && (
    !!n.measures?.length ||
    ([...n.lines, ...n.below].some(l => lines.has(l)) && noteHolds(n, sel)) ||
    (n.codes ?? []).some(k => units.has(k))))
  const ids = new Set(shown.map(n => n.id))
  const repeats = (n: TrendNote) => (n.id.endsWith('-codes') && ids.has(n.id.replace(/-codes$/, ''))) ||
    (n.measures ?? []).some(m => n.id.endsWith(`-${m}`) && ids.has(n.id.slice(0, -m.length - 1)))
  return shown.filter(n => !repeats(n))
}
