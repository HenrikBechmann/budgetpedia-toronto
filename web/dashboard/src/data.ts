// Loading the data written by scripts/export_dashboard.py.
// Each year comes as labels stored once, and rows as lists of numbers.
// Here the rows become columns, so that filtering and adding up stay fast.
// The labels are shown as mappings/display-labels.csv says (a stray "z" taken off, for
// example). The City's labels, as published, stay beside them for the rows and their sources.

// The lenses and filters come from lenses.json, which the exporter builds from the mapping files.
// Their columns are added here, from each row's program code (or service code, for a lens with groupings): nothing
// about a lens's groups is in the code.

import type { SupportFile } from './support'

/** A column: one of the row's own (program, category, ...), or one added from a lens or filter. */
export type Col = string

export interface LensLevel { column: Col; name: string; lookup: boolean }
export interface LensNote { id: string; text: string; source: string; lens: boolean; codes: string[] }
export interface Restated {
  year: number; id: string; missing: string
  lookup: Record<string, string[]>                 // code -> the lookup levels, in the last year
  program: Record<string, string>                  // code -> the program's name in the last year
  gone: { code: string; names: string[]; years: number[] }[]
  moves: { year: number; service: string; from: string; to: string }[]
  renamed: { column: Col; names: { name: string; years: number[] }[] }[]   // an area's names, earliest first, under one code
}
export interface LensDef {
  id: string; label: string; in_sentence: string; levels: LensLevel[]; notes: LensNote[]
  // A lens with groupings (mappings/lens-groupings.csv) comes once for each grouping: base is the lens offered, and the
  // default grouping's id is the base's. key is the code column its lookup is by, and key_level the level that holds it.
  base?: string; grouping?: string; grouping_label?: string; grouping_default?: boolean; grouping_source?: string
  key?: Col; key_level?: Col
  not_placed?: Record<string, string[]>                     // year -> the $0 placeholder codes with no place
  lookup?: Record<string, Record<string, string[]>>         // year -> code -> the lookup levels
  notes_by_code?: Record<string, Record<string, string>>    // year -> code -> note on the placement
  ours?: Record<string, Record<string, boolean>>            // year -> code -> placed by us, not by the City
  restated?: Restated
}
export interface FilterValue { value: string; label: string; note: string; source: string; default: boolean }
export interface FilterDef { id: string; name: string; values: FilterValue[]; by_year: Record<string, Record<string, string>> }
export interface LensFile {
  groupings_as_of: { date: string; complete: boolean; files: Record<string, string> }
  lenses: LensDef[]
  filters: FilterDef[]
}

export interface YearData {
  year: number
  producedOn: string
  n: number
  labels: Record<Col, string[]>      // as shown
  published: Record<Col, string[]>   // as in the City's detailed budget
  cols: Record<Col, Int32Array>
  sourceRow: Int32Array
  isOffset: Uint8Array
  amount: Float64Array
}

export interface StatementLine { section: string; item: string; group: string; amount: number; rows: number }
/**
 * A note on years that can't be compared simply, from mappings/trend-notes.csv.
 * A break lasts: it applies when two years fall on either side of it (years holds the year before and the year after).
 * A period applies when a year falls within it. lines: the statement lines it is shown with; below: lines it is shown below.
 */
export interface TrendNote {
  id: string; kind: 'break' | 'period'; years: number[]; lines: string[]; below: string[]
  codes: string[]     // the program, service, activity, category and sub-category codes it is shown on (cbrief-040)
  measures?: string[] // the only measures it shows under, as the address names them ("from"), or "staffing" for the staffing figures alone; none: every measure (cbrief-055, cbrief-061)
  text: string; source: string
}

/**
 * A service that moved from one program to another (mappings/program-scope-changes.csv), with the names each budget used:
 * the old ones from the year before, the new ones from the year of the move. before, after and stayed are the service's
 * expenses in dollars: the year before, then in the new program, and what stayed in the old one (stay_name) that year.
 */
export interface Move {
  year: number; service: string; from: string; to: string
  old_service: string; new_service: string; from_name: string; to_name: string; stay_name: string | null
  before: number; after: number; stayed: number
}

/**
 * A code's name for people (the display name of its latest year), and whether it is only a placeholder that never shows.
 * none: the code of rows for which the City gives no activity. They can hold money, but they are no line of a trend.
 */
export interface CodeInfo { name: string; hidden?: boolean; none?: boolean }

/**
 * A program's staffing in a year, from output/staffing.csv (cbrief-042). n: operating positions, or null;
 * source: city, estimate or none; note and mnote: places in StaffingFile.notes, or -1. Dollars are of the year.
 */
export interface StaffEntry {
  n: number | null; source: 'city' | 'estimate' | 'none'; method: string; note: number
  pay: number | null; off: number | null; support: number | null; ppp: number | null; spp: number | null
  measure: boolean; in_totals: boolean; mnote: number; sources: string
}
export interface StaffingFile { file: string; produced_on: string; notes: string[]; by_year: Record<string, Record<string, StaffEntry>> }

/** "matches": within $50,000 of the net budget beside the program in the book. "subsidy": so once the book's line for
 *  the Toronto Community Housing subsidy is added. "subsidy together": so only for two programs together (2022). */
export type BookNet = 'matches' | 'subsidy' | 'subsidy together'

export interface Common {
  years: number[]
  base_year: number
  statement_base: string
  price_index: Record<string, number>
  population: Record<string, number>
  estimates: string[]
  trend_notes: TrendNote[]
  moves: Move[]
  revision: Record<string, number>
  links: Record<string, { explanation: string; sheet: string; ods: string }>
  statements: Record<string, StatementLine[]>
  display: Partial<Record<Col, Record<string, string>>>  // published label -> label shown
  codes: Record<string, Record<string, CodeInfo>>         // "program", "service", "activity", "category", "sub_category" -> code -> its name
  corporate_accounts: Record<string, string[]>            // year -> the program codes where the City collects its taxes
  /** year -> program code -> how its taxes and general revenue compares with the net budget in the City's budget book
   *  (mappings/program-book-net.csv). A program without an entry makes no claim. */
  book_net: Record<string, Record<string, BookNet>>
  staffing: StaffingFile
  lensFile: LensFile
}

// Read when the data loads, not before, so that the arithmetic can also run outside the browser (ai-scripts/check_all_money.mjs)
const base = () => import.meta.env.BASE_URL + 'data/'

let commonPromise: Promise<Common> | null = null
export function loadCommon(): Promise<Common> {
  const get = (f: string) => fetch(base() + f).then(r => {
    if (!r.ok) throw new Error('Could not load the dashboard data')
    return r.json()
  })
  commonPromise ??= Promise.all([get('common.json'), get('lenses.json')]).then(([c, l]) => ({ ...c, lensFile: l }))
  return commonPromise
}

/** The property tax page's figures, loaded only when that page is opened. */
export function loadSupport(): Promise<SupportFile> {
  return fetch(base() + 'support.json').then(r => {
    if (!r.ok) throw new Error('Could not load the dashboard data')
    return r.json()
  })
}

const yearCache = new Map<number, Promise<YearData>>()
export function loadYear(year: number): Promise<YearData> {
  let p = yearCache.get(year)
  if (!p) {
    p = Promise.all([loadCommon(), fetch(`${base()}year-${year}.json`).then(r => {
      if (!r.ok) throw new Error(`Could not load ${year}`)
      return r.json()
    })]).then(([c, raw]) => decode(raw, c))
    yearCache.set(year, p)
  }
  return p
}

export interface RawYear { year: number; produced_on: string; columns: string[]; labels: Record<Col, string[]>; rows: number[][] }

/** A year's file as columns. Exported for the checks that run the arithmetic outside the browser. */
export function decode(raw: RawYear, c: Common): YearData {
  const display = c.display ?? {}
  const n = raw.rows.length
  const cols = {} as Record<Col, Int32Array>
  const index = (name: string) => raw.columns.indexOf(name)
  for (const c of Object.keys(raw.labels) as Col[]) {
    const i = index(c)
    const a = new Int32Array(n)
    for (let r = 0; r < n; r++) a[r] = raw.rows[r][i]
    cols[c] = a
  }
  const sourceRow = new Int32Array(n), isOffset = new Uint8Array(n), amount = new Float64Array(n)
  const iRow = index('source_row'), iOff = index('is_offset'), iAmt = index('amount')
  for (let r = 0; r < n; r++) {
    sourceRow[r] = raw.rows[r][iRow]
    isOffset[r] = raw.rows[r][iOff]
    amount[r] = raw.rows[r][iAmt]
  }
  const labels = {} as Record<Col, string[]>
  for (const c of Object.keys(raw.labels) as Col[]) labels[c] = raw.labels[c].map(v => display[c]?.[v] ?? v)
  const published = { ...raw.labels }
  const add = (col: Col, a: Int32Array, l: string[]) => { cols[col] = a; labels[col] = l; published[col] = l }
  const y = String(raw.year)
  for (const L of c.lensFile.lenses) {
    if (!L.lookup) continue
    const looked = L.levels.filter(v => v.lookup).map(v => v.column), key = L.key ?? 'program_code'
    const fill = L.levels[looked.length].column
    addLookup(cols, labels, n, looked, '', key, fill, code => L.lookup![y]?.[code] ?? [], (_code, p) => p, add)
    const R = L.restated
    if (R) addLookup(cols, labels, n, looked, `@${R.year}`, key, fill, code => R.lookup[code] ?? [R.missing], (code, p) => R.program[code] ?? p, add)
    if (L.key_level === 'service') addServices(cols, labels, n, L, add)
  }
  for (const F of c.lensFile.filters) {
    const dflt = F.values.find(v => v.default)!.value
    const values = F.values.map(v => v.value), given = F.by_year[y] ?? {}
    const pc = cols.program_code, codes = labels.program_code
    const a = new Int32Array(n)
    for (let r = 0; r < n; r++) a[r] = values.indexOf(given[codes[pc[r]]] ?? dflt)
    add(`filter:${F.id}`, a, values)
  }
  return { year: raw.year, producedOn: raw.produced_on, n, labels, published, cols, sourceRow, isOffset, amount }
}

/**
 * Adds a lens's levels that come from a lookup by code (the program code, or the lens's key). A blank level takes the
 * value of the level below it, and the lowest the value of the level after the lookups (fill), the program's name
 * under the Organization lens: an area with no agencies lists its programs.
 * With a suffix, the levels and the program are the last year's (the "2026 structure"), as "org_area@2026".
 */
function addLookup(cols: Record<Col, Int32Array>, labels: Record<Col, string[]>, n: number, looked: Col[], suffix: string,
  key: Col, fill: Col, place: (code: string) => string[], program: (code: string, p: string) => string,
  add: (col: Col, a: Int32Array, l: string[]) => void) {
  const pc = cols[key], codes = labels[key], pg = cols[fill], progs = labels[fill]
  const names = [...looked.map(x => x + suffix), ...(suffix ? ['program' + suffix] : [])]
  const arrays = names.map(() => new Int32Array(n)), lists = names.map(() => [] as string[]), index = names.map(() => new Map<string, number>())
  const at = (j: number, v: string) => {
    let k = index[j].get(v)
    if (k === undefined) { k = lists[j].length; lists[j].push(v); index[j].set(v, k) }
    return k
  }
  const seen = new Map<number, number[]>()
  for (let r = 0; r < n; r++) {
    const key = pc[r] * 100000 + pg[r]
    let ks = seen.get(key)
    if (!ks) {
      const code = codes[pc[r]], p = program(code, progs[pg[r]]), got = place(code)
      const vals: string[] = []
      let next = p
      for (let j = looked.length - 1; j >= 0; j--) { vals[j] = got[j] || next; next = vals[j] }
      if (suffix) vals.push(p)
      ks = vals.map((v, j) => at(j, v))
      seen.set(key, ks)
    }
    for (let j = 0; j < ks.length; j++) arrays[j][r] = ks[j]
  }
  names.forEach((c, j) => add(c, arrays[j], lists[j]))
}

/**
 * The service level of a lens looked up by service code, as its own column, "service@" and the lens's id: where two
 * programs have a service of the same name under the same parent (as each corporate program's "Corporate Accounts" under
 * the City's groupings), each is named with its program after it, "Corporate Accounts (Non-Program Expenditures)", so
 * that they stay apart (pbrief-012). Other names are as in the service column.
 */
function addServices(cols: Record<Col, Int32Array>, labels: Record<Col, string[]>, n: number, L: LensDef,
  add: (col: Col, a: Int32Array, l: string[]) => void) {
  const at = L.levels.findIndex(v => v.column === 'service')
  const above = L.levels.slice(0, at).map(v => cols[v.column])
  const sv = cols.service, pc = cols.program_code, pg = cols.program
  const parent = (r: number) => above.map(c => c[r]).join(',') + '|' + sv[r]
  const programs = new Map<string, Set<number>>()
  for (let r = 0; r < n; r++) {
    const k = parent(r)
    let s = programs.get(k)
    if (!s) { s = new Set(); programs.set(k, s) }
    s.add(pc[r])
  }
  const a = new Int32Array(n), list: string[] = [], index = new Map<string, number>()
  for (let r = 0; r < n; r++) {
    const name = labels.service[sv[r]], v = (programs.get(parent(r))?.size ?? 0) > 1 ? `${name.trim()} (${labels.program[pg[r]].trim()})` : name
    let k = index.get(v)
    if (k === undefined) { k = list.length; list.push(v); index.set(v, k) }
    a[r] = k
  }
  add(`service@${L.id}`, a, list)
}

/** The rows of a year that a filter keeps, as a year of their own, so that everything downstream works unchanged. */
const views = new WeakMap<YearData, Map<string, YearData>>()
export function filtered(d: YearData, filter: string): YearData {
  if (!filter) return d
  let m = views.get(d)
  if (!m) { m = new Map(); views.set(d, m) }
  let v = m.get(filter)
  if (!v) {
    const i = filter.indexOf(':'), col = `filter:${filter.slice(0, i)}`, k = d.labels[col]?.indexOf(filter.slice(i + 1)) ?? -1
    const keep: number[] = []
    for (let r = 0; r < d.n; r++) if (d.cols[col]?.[r] === k) keep.push(r)
    const pick = <T extends Int32Array | Uint8Array | Float64Array>(a: T): T => {
      const b = new (a.constructor as new (n: number) => T)(keep.length)
      keep.forEach((r, j) => { b[j] = a[r] })
      return b
    }
    const cols = {} as Record<Col, Int32Array>
    for (const c of Object.keys(d.cols)) cols[c] = pick(d.cols[c])
    v = { ...d, n: keep.length, cols, sourceRow: pick(d.sourceRow), isOffset: pick(d.isOffset), amount: pick(d.amount) }
    m.set(filter, v)
  }
  return v
}

/** The label of a row in a column, as shown. */
export const label = (d: YearData, c: Col, r: number) => d.labels[c][d.cols[c][r]]

/** The label of a row in a column, as the City published it. */
export const published = (d: YearData, c: Col, r: number) => d.published[c][d.cols[c][r]]
