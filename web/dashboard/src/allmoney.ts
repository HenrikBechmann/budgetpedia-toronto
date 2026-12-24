// The two measures that count all of a program's money (pbrief-017, cbrief-055): "Where all the money comes from" and
// "Where all the money goes". Each is a bar of parts, every part positive, and the two bars are the same length.
// The arithmetic is here, as model.ts holds the rest: components never add things up themselves.
//
// Every row of a program goes into exactly one sum (kindOf). A row that fits none is an error, never left out.
// "Taxes and general revenue" is the remainder: what a selection needs once its other money is counted. It has no rows
// of its own in a program. The corporate accounts, where the City collects its taxes, are listed in common.json
// (scripts/export_dashboard.py takes them from mappings/program-organization.csv): the list is a grouping, so it
// isn't in the code.

import type { Common, YearData } from './data'
import { label } from './data'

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
}

const add = (a: number[]) => a.reduce((x, y) => x + y, 0)

/**
 * The two bars for some programs' sums. In order:
 * 1. For a group, charges and dividends between City programs are netted: only the difference shows, on one side.
 *    For the whole City nothing is outside it, so what is left over goes with direct service costs.
 * 2. Taxes below zero are refunds, on the "goes" bar.
 * 3. The remainder is everything that goes, less everything that comes from elsewhere. Above zero it is taxes and
 *    general revenue; below zero it is money paid to general revenue, on the "goes" bar.
 * 4. Any other source below zero is a refund too.
 * 5. A kind of cost below zero comes off the largest kind of cost. Where the costs are below zero in total, a kind
 *    below zero is money coming in instead, with the selection's own revenue.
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
  let ref = 0, gen = 0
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
  if (res < 0) { ref -= res; res = 0 }
  // 5
  if (add(costs) < 0) {
    // The kinds below zero are money coming in; a kind above zero stays a cost
    costs.forEach((v, i) => { if (v < 0) { own -= v; costs[i] = 0 } })
  } else {
    for (;;) {
      const neg = costs.findIndex(v => v < 0)
      if (neg < 0) break
      const big = costs.indexOf(Math.max(...costs))
      costs[big] += costs[neg]
      costs[neg] = 0
    }
  }
  const from = [own, gov, res, othIn, tax]
  const to = [costs[0], costs[1], costs[2], debt, othOut, toRes, gen, ref]
  return { scope, codes: programs.map(p => p.code), from, to, total: add(from), remainder, sub, revenues, expenses, rows }
}

/** The two bars for the programs with these codes in a year. One program is never netted; a group is. */
export function allMoneyFor(c: Common, d: YearData, codes: string[], wholeCity: boolean): AllMoney {
  const sums = programSums(c, d)
  const programs = codes.map(k => sums.get(k)).filter((p): p is ProgramSums => !!p)
  return allMoney(programs, wholeCity ? 'city' : programs.length === 1 ? 'program' : 'group')
}
