// Loading the data written by scripts/export_dashboard.py.
// Each year comes as labels stored once, and rows as lists of numbers.
// Here the rows become columns, so that filtering and adding up stay fast.
// The labels are shown as mappings/display-labels.csv says (a stray "z" taken off, for
// example). The City's labels, as published, stay beside them for the rows and their sources.

export type Col =
  | 'source_file' | 'source_sheet' | 'program' | 'service' | 'activity' | 'category'
  | 'sub_category' | 'commitment_item' | 'type' | 'line' | 'adj_category' | 'flag'
  | 'row_kind' | 'entry_id'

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
export interface TrendNote { years: number[]; lines: string[]; text: string; source: string }

export interface Common {
  years: number[]
  base_year: number
  statement_base: string
  price_index: Record<string, number>
  population: Record<string, number>
  estimates: string[]
  trend_notes: TrendNote[]
  revision: Record<string, number>
  links: Record<string, { explanation: string; sheet: string; ods: string }>
  statements: Record<string, StatementLine[]>
  display: Partial<Record<Col, Record<string, string>>>  // published label -> label shown
}

const base = import.meta.env.BASE_URL + 'data/'

let commonPromise: Promise<Common> | null = null
export function loadCommon(): Promise<Common> {
  commonPromise ??= fetch(base + 'common.json').then(r => {
    if (!r.ok) throw new Error('Could not load the dashboard data')
    return r.json()
  })
  return commonPromise
}

const yearCache = new Map<number, Promise<YearData>>()
export function loadYear(year: number): Promise<YearData> {
  let p = yearCache.get(year)
  if (!p) {
    p = Promise.all([loadCommon(), fetch(`${base}year-${year}.json`).then(r => {
      if (!r.ok) throw new Error(`Could not load ${year}`)
      return r.json()
    })]).then(([c, raw]) => decode(raw, c.display ?? {}))
    yearCache.set(year, p)
  }
  return p
}

interface RawYear { year: number; produced_on: string; columns: string[]; labels: Record<Col, string[]>; rows: number[][] }

function decode(raw: RawYear, display: Common['display']): YearData {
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
  return { year: raw.year, producedOn: raw.produced_on, n, labels, published: raw.labels, cols, sourceRow, isOffset, amount }
}

/** The label of a row in a column, as shown. */
export const label = (d: YearData, c: Col, r: number) => d.labels[c][d.cols[c][r]]

/** The label of a row in a column, as the City published it. */
export const published = (d: YearData, c: Col, r: number) => d.published[c][d.cols[c][r]]
