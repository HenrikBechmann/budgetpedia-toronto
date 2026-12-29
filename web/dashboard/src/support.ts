// "How the budget adds up to the property tax": the arithmetic, the notes, the address and the download of the property tax
// page (SupportView.tsx). The figures come from support.json, which scripts/export_support.py writes from output/ and the
// mapping files. Which program is in which group, which rows are in which part, and the notes on particular years are all
// there: nothing about them is in the code. The design and its rules are in sessions/pbrief-018-support-table.md.
//
// Nothing is negative on the page: a surplus is said in words. Here a figure keeps its sign, and a need below zero is
// money that a group or an account provides.

import type { Common } from './data'
import type { Scale } from './model'
import { cents, factor, scaleWords } from './model'
import { BASE_YEAR, LINK_FORMAT } from './url'

/** Costs beyond its own revenue (below zero for a surplus), set aside for reserves and capital, drawn from reserves. */
type Three = [number, number, number]

export interface SupportNote { id: string; kind: 'period' | 'break' | 'alone'; years: [number, number]; earlier_up_to?: number; later_from?: number; text: string; source: string }
export interface SupportPart { id: string; label: string; side: 'in' | 'out'; amounts: Record<string, number> }
export interface SupportFile {
  groupings_as_of: { date: string; complete: boolean }
  produced_on: Record<string, string>
  years: number[]
  programs: Record<string, { section: 'needs' | 'rate' | 'corporate'; names: Record<string, string>; figures: Record<string, Three>; groups?: Record<string, string> }>
  successors: Record<string, { to: string; note: string }>
  parts: SupportPart[]
  property_tax: Record<string, number>
  special_levies: Record<string, number>
  notes: SupportNote[]
}

// ---- What the reader has chosen, and the address

export type Dollars = 'budgeted' | 'real' | 'per100k'
/** compare is the earlier year, or null for one year; open holds the rows that are opened: group names, and the three ids below. */
export interface SupportState { year: number; compare: number | null; dollars: Dollars; open: string[] }

export const CORPORATE = 'corporate', RATE = 'rate', NEED = 'need'
export const VIEW = 'property-tax'

export const scaleOf = (d: Dollars): Scale => ({ real: d === 'real', per100k: d === 'per100k' })

const groupNames = (f: SupportFile) => new Set(Object.values(f.programs).flatMap(p => Object.values(p.groups ?? {})))

/** The choices in an address. A year that can't be used, or a row that no year has, is left out without a word. */
export function supportFromQuery(f: SupportFile, query: string): SupportState {
  const q = new URLSearchParams(query)
  const yearIn = (key: string) => f.years.find(y => String(y) === q.get(key)) ?? null
  const year = yearIn('year') ?? BASE_YEAR
  const compare = yearIn('compare')
  const names = groupNames(f)
  const ids = (q.get('open') ?? '').split('|').filter(id => id === CORPORATE || id === RATE || id === NEED || names.has(id))
  return {
    year,
    compare: compare !== null && compare < year ? compare : null,
    dollars: q.get('dollars') === String(BASE_YEAR) ? 'real' : q.get('per') === '100000' ? 'per100k' : 'budgeted',
    open: [...new Set(ids)],
  }
}

export function supportToQuery(s: SupportState): string {
  const q = new URLSearchParams()
  q.set('v', LINK_FORMAT)
  q.set('view', VIEW)
  q.set('year', String(s.year))
  if (s.compare !== null) q.set('compare', String(s.compare))
  if (s.dollars === 'real') q.set('dollars', String(BASE_YEAR))
  if (s.dollars === 'per100k') q.set('per', '100000')
  if (s.open.length) q.set('open', s.open.join('|'))
  return '?' + q.toString()
}

// ---- The arithmetic

const add = (a: Three, b: Three): Three => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const NONE: Three = [0, 0, 0]
/** What it needs from taxes and general revenue: below zero, what it provides. */
export const need = (t: Three) => t[0] + t[1] - t[2]

export interface YearSums {
  year: number
  groups: Record<string, { total: Three; programs: Record<string, Three> }>
  rate: Record<string, Three>
  needTotal: Three; rateTotal: Three; corporate: Three
  parts: Record<string, number>
  tax: number
}

/** The group that a program of one year has in another year: its own there, or its successor's. */
function groupIn(f: SupportFile, code: string, groupsOf: number): { group: string; note?: string } | null {
  const own = f.programs[code].groups?.[groupsOf]
  if (own) return { group: own }
  const s = f.successors[code], then = s && f.programs[s.to].groups?.[groupsOf]
  return then ? { group: then, note: s.note } : null
}

/** One year's figures in the dollars chosen, with each program in the group that it has in the year `groupsOf`. */
export function yearSums(f: SupportFile, c: Common, year: number, groupsOf: number, dollars: Dollars): YearSums {
  const k = factor(c, year, scaleOf(dollars))
  const out: YearSums = { year, groups: {}, rate: {}, needTotal: NONE, rateTotal: NONE, corporate: NONE, parts: {}, tax: f.property_tax[year] * k }
  for (const [code, p] of Object.entries(f.programs)) {
    const raw = p.figures[year]
    if (!raw) continue
    const t = raw.map(x => x * k) as Three
    if (p.section === 'corporate') out.corporate = add(out.corporate, t)
    else if (p.section === 'rate') { out.rate[code] = t; out.rateTotal = add(out.rateTotal, t) }
    else {
      const name = groupIn(f, code, groupsOf)?.group ?? p.groups![year]
      const g = (out.groups[name] ??= { total: NONE, programs: {} })
      g.programs[code] = t
      g.total = add(g.total, t)
      out.needTotal = add(out.needTotal, t)
    }
  }
  for (const p of f.parts) out.parts[p.id] = (p.amounts[year] ?? 0) * k
  return out
}

/** A program's name in the year chosen, or its latest before it, or its first. */
function programName(f: SupportFile, code: string, year: number): string {
  const names = f.programs[code].names
  const before = Object.keys(names).filter(y => Number(y) <= year).sort()
  return names[before[before.length - 1]] ?? names[Object.keys(names).sort()[0]]
}

// ---- Figures in words

const digits = (d: Dollars) => (d === 'per100k' ? 2 : 1)
const show = (v: number, d: Dollars) => (Math.abs(v) / 1e6).toLocaleString('en-CA', { minimumFractionDigits: digits(d), maximumFractionDigits: digits(d) })
/** Shown as 0.0: too small for a word such as "provides" or "more". */
const isZero = (v: number, d: Dollars) => Number(show(v, d).replace(/,/g, '')) === 0
const change = (v: number, d: Dollars) => (isZero(v, d) ? 'no change' : `${show(v, d)} ${v > 0 ? 'more' : 'less'}`)
const below = (v: number, d: Dollars, word: string) => (v < 0 && !isZero(v, d) ? `${word} ${show(v, d)}` : show(v, d))

// ---- The table: rows of cells, for the page and the download alike

/** A figure as the page shows it, under its heading, and the number itself, for the download (null: no figure). */
export interface Cell { label: string; text: string; value: number | null }
export interface Row {
  kind: 'head' | 'label' | 'row'
  look?: 'in' | 'sum' | 'tax'
  key: string
  name: string
  /** the row's id, when it opens */
  id?: string
  /** the heading it stands under, and the row that it is part of */
  section: string; within: string
  mids: Cell[]
  last: Cell
  /** the length of its bar, in percent of the largest group's; null for none */
  bar: number | null
}

const NO_CELL: Cell = { label: '', text: '', value: null }
export const NEEDS = 'Needs', PROVIDES = 'Provides', OWN_WAY = 'Pays its own way'
const COSTS = 'Costs beyond its own revenue', REVENUE = 'Revenue beyond its costs', NEEDS_FULL = 'Needs from taxes and general revenue'
const SET_ASIDE = 'Set aside for reserves and capital', DRAWN = 'Drawn from reserves'
const TAX = 'Property tax and special levies pay the rest', ALL_GROUPS = 'All of these groups', ACCOUNTS = 'Corporate accounts', WATER = 'Water, waste and parking'
const COMES_IN = 'What comes in', GOES_OUT = 'What goes out', CAUSES = 'Where the change comes from', PROGRAMS = 'Its programs'

const head = (name: string, mids: string[], last: string): Row => ({
  kind: 'head', key: `head ${name}`, name, section: name, within: '', bar: null,
  mids: mids.map(m => ({ label: m, text: m, value: null })), last: { label: last, text: last, value: null },
})
const labelRow = (key: string, name: string, section: string, within: string): Row => ({ kind: 'label', key, name, section, within, mids: [], last: NO_CELL, bar: null })

function oneYear(f: SupportFile, s: SupportState, b: YearSums): Row[] {
  const d = s.dollars, open = new Set(s.open), rows: Row[] = []
  const groups = Object.entries(b.groups).sort((x, y) => need(y[1].total) - need(x[1].total))
  const most = need(groups[0][1].total)
  const cells = (t: Three): Cell[] => [
    t[0] < 0 && !isZero(t[0], d) ? { label: REVENUE, text: `surplus of ${show(t[0], d)}`, value: t[0] } : { label: COSTS, text: show(t[0], d), value: t[0] },
    { label: `+ ${SET_ASIDE}`, text: show(t[1], d), value: t[1] },
    { label: `− ${DRAWN}`, text: show(t[2], d), value: t[2] },
  ]
  const last = (t: Three): Cell => ({ label: '', text: below(need(t), d, 'provides'), value: need(t) })
  const bar = (v: number) => (v > 0 ? (v / most) * 100 : null)

  rows.push(head(NEEDS, [COSTS, `+ ${SET_ASIDE}`, `− ${DRAWN}`], `= ${NEEDS_FULL}`))
  for (const [name, g] of groups) {
    rows.push({ kind: 'row', key: name, id: name, name, section: NEEDS, within: '', mids: cells(g.total), last: last(g.total), bar: bar(need(g.total)) })
    if (!open.has(name)) continue
    for (const [code, t] of Object.entries(g.programs).sort((x, y) => need(y[1]) - need(x[1]))) {
      rows.push({ kind: 'row', look: 'in', key: `${name} ${code}`, name: programName(f, code, s.year), section: NEEDS, within: name, mids: cells(t), last: last(t), bar: bar(need(t)) })
    }
  }
  rows.push({ kind: 'row', look: 'sum', key: NEED, name: ALL_GROUPS, section: NEEDS, within: '', mids: cells(b.needTotal), last: last(b.needTotal), bar: null })

  const c = b.corporate
  const accounts = [REVENUE, '− Set aside for reserves, capital, investments and debt repayment', '+ Drawn from reserves, and parking dividend']
  rows.push(head(PROVIDES, accounts, '= Provides to the groups above'))
  rows.push({
    kind: 'row', key: CORPORATE, id: CORPORATE, name: ACCOUNTS, section: PROVIDES, within: '',
    mids: accounts.map((label, i) => ({ label, text: show(c[i], d), value: c[i] })),
    last: { label: '', text: show(need(c), d), value: need(c) }, bar: bar(-need(c)),
  })
  if (open.has(CORPORATE)) {
    for (const [side, title] of [['in', COMES_IN], ['out', GOES_OUT]] as const) {
      rows.push(labelRow(title, title, PROVIDES, ACCOUNTS))
      for (const p of f.parts) {
        const v = b.parts[p.id]
        if (p.side !== side || isZero(v, d)) continue
        rows.push({ kind: 'row', look: 'in', key: p.id, name: p.label, section: PROVIDES, within: `${ACCOUNTS}: ${title.toLowerCase()}`, mids: [NO_CELL, NO_CELL, NO_CELL], last: { label: '', text: show(v, d), value: side === 'in' ? -v : v }, bar: null })
      }
    }
  }
  rows.push({ kind: 'row', look: 'tax', key: 'tax', name: TAX, section: '', within: '', mids: [NO_CELL, NO_CELL, NO_CELL], last: { label: '', text: show(b.tax, d), value: b.tax }, bar: null })

  const own = [REVENUE, '− Set aside for reserves and capital, and parking dividend', `+ ${DRAWN}`]
  const ownCells = (t: Three): Cell[] => own.map((label, i) => (
    i === 0 && t[0] > 0 && !isZero(t[0], d) ? { label: COSTS, text: `shortfall of ${show(t[0], d)}`, value: t[0] } : { label, text: show(t[i], d), value: t[i] }))
  const left = (t: Three): Cell => ({ label: '', text: show(need(t), d), value: need(t) })
  rows.push(head(OWN_WAY, own, '= Left for others'))
  rows.push({ kind: 'row', key: RATE, id: RATE, name: WATER, section: OWN_WAY, within: '', mids: ownCells(b.rateTotal), last: left(b.rateTotal), bar: null })
  if (open.has(RATE)) {
    for (const [code, t] of Object.entries(b.rate).sort((x, y) => x[1][0] - y[1][0])) {
      rows.push({ kind: 'row', look: 'in', key: `${RATE} ${code}`, name: programName(f, code, s.year), section: OWN_WAY, within: WATER, mids: ownCells(t), last: left(t), bar: null })
    }
  }
  return rows
}

function twoYears(f: SupportFile, s: SupportState, a: YearSums, b: YearSums): Row[] {
  const d = s.dollars, open = new Set(s.open), rows: Row[] = []
  const years = [String(a.year), String(b.year)]
  /** Two figures and their change, the later less the earlier. word: how a figure below zero is said. */
  const pair = (x: number, y: number, word = 'provides'): Pick<Row, 'mids' | 'last' | 'bar'> => ({
    mids: [x, y].map((v, i) => ({ label: years[i], text: below(v, d, word), value: v })),
    last: { label: 'Change', text: change(y - x, d), value: y - x }, bar: null,
  })
  /** The same for what the corporate accounts provide, which the page shows as it is and the download as below zero. */
  const provided = (x: number, y: number): Pick<Row, 'mids' | 'last' | 'bar'> => {
    const p = pair(x, y)
    return { ...p, mids: p.mids.map(m => ({ ...m, value: -m.value! })), last: { ...p.last, value: -p.last.value! } }
  }
  const causes = (id: string, name: string, x: Three, y: Three) => {
    rows.push(labelRow(`${id} causes`, CAUSES, NEEDS, name))
    const lines: [string, number][] = [[COSTS, 0], ['Plus: set aside for reserves and capital', 1], ['Less: drawn from reserves', 2]]
    for (const [line, i] of lines) {
      rows.push({ kind: 'row', look: 'in', key: `${id} cause ${i}`, name: line, section: NEEDS, within: `${name}: ${CAUSES.toLowerCase()}`, ...pair(x[i], y[i], 'surplus of') })
    }
  }

  rows.push(head(NEEDS_FULL, years, 'Change'))
  const of = (z: YearSums, name: string) => z.groups[name]?.total ?? NONE
  const names = [...new Set([...Object.keys(a.groups), ...Object.keys(b.groups)])]
  const moved = (name: string) => need(of(b, name)) - need(of(a, name))
  for (const name of names.sort((x, y) => moved(y) - moved(x))) {
    rows.push({ kind: 'row', key: name, id: name, name, section: NEEDS, within: '', ...pair(need(of(a, name)), need(of(b, name))) })
    if (!open.has(name)) continue
    causes(name, name, of(a, name), of(b, name))
    rows.push(labelRow(`${name} programs`, PROGRAMS, NEEDS, name))
    const was = a.groups[name]?.programs ?? {}, is = b.groups[name]?.programs ?? {}
    const programs = [...new Set([...Object.keys(was), ...Object.keys(is)])].map(code => {
      const x = was[code] ? need(was[code]) : null, y = is[code] ? need(is[code]) : null
      return { code, x, y, by: (y ?? 0) - (x ?? 0) }
    })
    for (const p of programs.sort((x, y) => y.by - x.by)) {
      const cells = pair(p.x ?? 0, p.y ?? 0)
      const missing = [p.x, p.y].map(v => v === null)
      rows.push({
        kind: 'row', look: 'in', key: `${name} ${p.code}`, name: programName(f, p.code, s.year), section: NEEDS, within: `${name}: ${PROGRAMS.toLowerCase()}`,
        ...cells, mids: cells.mids.map((m, i) => (missing[i] ? { ...m, text: 'not separate', value: null } : m)),
      })
    }
  }
  rows.push({ kind: 'row', look: 'sum', key: NEED, id: NEED, name: ALL_GROUPS, section: NEEDS, within: '', ...pair(need(a.needTotal), need(b.needTotal)) })
  if (open.has(NEED)) causes(NEED, ALL_GROUPS, a.needTotal, b.needTotal)

  rows.push(head(PROVIDES, years, 'Change'))
  rows.push({ kind: 'row', key: CORPORATE, id: CORPORATE, name: ACCOUNTS, section: PROVIDES, within: '', ...provided(-need(a.corporate), -need(b.corporate)) })
  if (open.has(CORPORATE)) {
    for (const [side, title] of [['in', COMES_IN], ['out', GOES_OUT]] as const) {
      rows.push(labelRow(title, title, PROVIDES, ACCOUNTS))
      for (const p of f.parts) {
        const x = a.parts[p.id], y = b.parts[p.id]
        if (p.side !== side || (isZero(x, d) && isZero(y, d))) continue
        rows.push({ kind: 'row', look: 'in', key: p.id, name: p.label, section: PROVIDES, within: `${ACCOUNTS}: ${title.toLowerCase()}`, ...(side === 'in' ? provided(x, y) : pair(x, y)) })
      }
    }
  }
  rows.push({ kind: 'row', look: 'tax', key: 'tax', name: TAX, section: '', within: '', ...pair(a.tax, b.tax) })
  return rows
}

/** The rows of the table for what is chosen, the opened ones included. */
export function supportRows(f: SupportFile, c: Common, s: SupportState): Row[] {
  const b = yearSums(f, c, s.year, s.year, s.dollars)
  return s.compare === null ? oneYear(f, s, b) : twoYears(f, s, yearSums(f, c, s.compare, s.year, s.dollars), b)
}

// ---- The words around the table

export const TITLE = 'How the budget adds up to the property tax'
export const HOW_ONE = 'What a group’s costs come to beyond its own revenue, plus what it sets aside, less what it draws from reserves, is what it needs from taxes and general revenue. The corporate accounts provide part of that, and property tax and special levies pay the rest.'
export const HOW_TWO = 'What each group needs from taxes and general revenue, in two years. When the groups need more, the corporate accounts provide more, property tax rises, or both.'

export const yearsOf = (s: SupportState) => (s.compare === null ? [s.year] : [s.compare, s.year])
export const yearWords = (s: SupportState) => yearsOf(s).join(' and ')
const UNIT: Record<Dollars, string> = { budgeted: 'in $ millions', real: `in $ millions of ${BASE_YEAR} dollars`, per100k: 'in $ millions per 100,000 population' }
export const subline = (s: SupportState) => `City of Toronto approved operating budget, ${yearWords(s)}, ${UNIT[s.dollars]}`

const millions = (v: number) => `$${(v / 1e6).toLocaleString('en-CA', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} million`

/** Whether a note about particular years belongs with the years shown (mappings/support-notes.csv says how it is decided). */
function noteShows(n: SupportNote, s: SupportState): boolean {
  const [first, last] = n.years
  if (n.kind === 'alone') return s.compare === null && s.year === first
  if (n.kind === 'period') return yearsOf(s).some(y => first <= y && y <= last)
  return s.compare !== null && s.compare < last && s.year >= last
    && (n.earlier_up_to === undefined || s.compare <= n.earlier_up_to) && (n.later_from === undefined || s.year >= n.later_from)
}

export function supportNotes(f: SupportFile, s: SupportState): string[] {
  const { year, compare } = s
  const levies = compare === null ? `${millions(f.special_levies[year])} in ${year}` : `${millions(f.special_levies[compare])} in ${compare} and ${millions(f.special_levies[year])} in ${year}`
  const notes = [
    'These are approved budgets, not actual spending. The table shows what each group needs, not whether that is the right amount.',
    'Most taxes go into one pool, so this doesn’t say that a given tax pays for a given group.',
    `Property tax here includes special levies, such as the City Building Fund, which the City’s budget book leaves out of its total: ${levies}. The corporate accounts put the same amount into reserves, for transit and housing projects.`,
  ]
  if (compare === null) {
    notes.push('Corporate accounts hold the City’s money and costs that belong to no program, such as the land transfer tax, investment income and debt. The split of debt payments between interest and repayment is our estimate.')
    notes.push('Together, Toronto Water, Solid Waste Management Services and the Toronto Parking Authority put aside everything they earn beyond their costs, most of it for capital. The Parking Authority also pays the City a dividend, which the corporate accounts receive.')
  } else {
    notes.push(`Both years use the City’s groups of ${year}, so that a group holds the same programs in each. The City’s own ${compare} documents may group them differently.`)
    notes.push('The change in property tax includes tax from new buildings, so it isn’t the tax rate increase.')
    // A program of the earlier year that stands in its successor's group
    for (const [code, p] of Object.entries(f.programs)) {
      const note = p.figures[compare] && p.section === 'needs' ? groupIn(f, code, year)?.note : undefined
      if (note) notes.push(note)
    }
  }
  notes.push(...f.notes.filter(n => noteShows(n, s)).map(n => n.text))
  if (s.dollars === 'real') notes.push('The 2026 price index isn’t published yet, so we assume 2% inflation over 2025.')
  if (s.dollars === 'per100k' && yearsOf(s).includes(2026)) notes.push('The 2026 population isn’t published yet, so we use the 2025 figure.')
  notes.push('Figures are rounded, so they may not add up exactly.')
  // The amounts written in the notes stay in dollars of each year, whatever the table shows
  if (s.dollars !== 'budgeted' && notes.some(n => n.includes('$'))) notes.push('Amounts in these notes aren’t adjusted for inflation or population.')
  return notes
}

// ---- The download

/** The table as shown, opened rows included, with plain numbers in dollars and cents. source: the end of the first line. */
export function supportCsv(f: SupportFile, c: Common, s: SupportState, source: string): string {
  const q = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v)
  const one = s.compare === null
  const produced = [...new Set(yearsOf(s).map(y => f.produced_on[y]))]
  const files = yearsOf(s).map(y => `output/${y}.normalized-budget.csv${produced.length > 1 ? ` (${f.produced_on[y]})` : ''}`).join(' and ')
  const num = (x: Cell) => (x.value === null ? '' : cents(x.value))
  return [
    q(`# ${TITLE}. ${yearWords(s)} approved budget${one ? '' : 's'}, ${scaleWords(c, scaleOf(s.dollars))}. Source: Budgetpedia Toronto, from City of Toronto budgets. From ${files}${produced.length > 1 ? '' : ` (${produced[0]})`}. ${source}`),
    q(`# ${one
      ? 'In every row, the costs beyond its own revenue, plus what is set aside, less what is drawn, are what it needs from taxes and general revenue. Costs below zero are revenue beyond its costs, and a need below zero is money that it provides. For the corporate accounts, what is set aside includes debt repayment, and what is drawn includes the parking dividend. For water, waste and parking, what is set aside includes that dividend, except in 2021.'
      : 'A figure below zero is money that a row provides, or, in costs beyond its own revenue, a surplus. The change is the later year less the earlier one.'}`),
    (one ? ['Section', 'Row', 'Part of', COSTS, SET_ASIDE, DRAWN, NEEDS_FULL] : ['Section', 'Row', 'Part of', ...yearsOf(s).map(String), 'Change']).map(q).join(','),
    ...supportRows(f, c, s).filter(r => r.kind === 'row').map(r => [q(r.section), q(r.name), q(r.within), ...r.mids.map(num), num(r.last)].join(',')),
    ...supportNotes(f, s).map(n => q(`# ${n}`)),
  ].join('\n') + '\n'
}
