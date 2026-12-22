// The dashboard's state lives in its address, so that Back, bookmarks and shared links all work.
// Layout (the dividers) is kept in the browser instead, not in links.

import type { Col } from './data'
import type { Lens, Measure, Mode, Step } from './model'
import { LEVELS } from './model'

export interface Side { year: number; path: string[]; drill: Step[] }

export interface State {
  lens: Lens            // the left side's lens
  rlens: Lens           // the right side's lens, shared by both panels
  mode: Mode
  measure: Measure
  real: boolean
  per100k: boolean
  chart: boolean
  active: 'a' | 'b'     // which panel the outliner selects for, when comparing
  a: Side
  b: Side
}

export const BASE_YEAR = 2026

export function defaultState(): State {
  return {
    lens: 'structure', rlens: 'inputs', mode: 'single', measure: 'expenses',
    real: false, per100k: false, chart: false, active: 'a',
    a: { year: BASE_YEAR, path: [], drill: [] },
    b: { year: BASE_YEAR - 1, path: [], drill: [] },
  }
}

const SEP = '|'
const ALL_COLS = new Set<string>([...LEVELS.inputs, ...LEVELS.structure])

const encPath = (p: string[]) => p.join(SEP)
const decPath = (s: string | null) => (s ? s.split(SEP) : [])
const encDrill = (d: Step[]) => d.map(s => `${s.col}:${s.value}`).join(SEP)
const decDrill = (s: string | null): Step[] =>
  !s ? [] : s.split(SEP).map(x => {
    const i = x.indexOf(':')
    return { col: x.slice(0, i) as Col, value: x.slice(i + 1) }
  }).filter(x => ALL_COLS.has(x.col))

export function toQuery(s: State): string {
  const q = new URLSearchParams()
  const d = defaultState()
  if (s.lens !== d.lens) q.set('left', s.lens)
  if (s.rlens !== d.rlens) q.set('right', s.rlens)
  if (s.mode !== d.mode) q.set('mode', s.mode)
  if (s.measure !== d.measure) q.set('measure', s.measure)
  if (s.real) q.set('dollars', String(BASE_YEAR))
  if (s.per100k) q.set('per', '100000')
  if (s.chart) q.set('show', 'chart')
  if (s.a.year !== d.a.year) q.set('year', String(s.a.year))
  if (s.a.path.length) q.set('select', encPath(s.a.path))
  if (s.a.drill.length) q.set('drill', encDrill(s.a.drill))
  if (s.mode === 'compare') {
    if (s.active === 'b') q.set('selecting', 'b')
    q.set('year2', String(s.b.year))
    if (s.b.path.length) q.set('select2', encPath(s.b.path))
    if (s.b.drill.length) q.set('drill2', encDrill(s.b.drill))
  }
  const t = q.toString()
  return t ? '?' + t.replace(/%7C/g, '|').replace(/%3A/g, ':') : ''
}

const pick = <T extends string>(v: string | null, ok: readonly T[], dflt: T): T =>
  (ok as readonly string[]).includes(v ?? '') ? (v as T) : dflt

export function fromQuery(search: string, years: number[]): State {
  const q = new URLSearchParams(search)
  const d = defaultState()
  const year = (v: string | null, dflt: number) => {
    const n = Number(v)
    return years.includes(n) ? n : dflt
  }
  const s: State = {
    lens: pick(q.get('left'), ['inputs', 'structure'] as const, d.lens),
    rlens: pick(q.get('right'), ['inputs', 'structure'] as const, d.rlens),
    mode: pick(q.get('mode'), ['single', 'compare', 'trend'] as const, d.mode),
    measure: pick(q.get('measure'), ['expenses', 'revenues', 'transfers', 'net'] as const, d.measure),
    real: q.has('dollars'),
    per100k: q.get('per') === '100000',
    chart: q.get('show') === 'chart',
    active: q.get('selecting') === 'b' ? 'b' : 'a',
    a: { year: year(q.get('year'), d.a.year), path: decPath(q.get('select')), drill: decDrill(q.get('drill')) },
    b: { year: year(q.get('year2'), d.b.year), path: decPath(q.get('select2')), drill: decDrill(q.get('drill2')) },
  }
  if (s.mode === 'compare' && !q.has('year2')) {
    // A link that asks for a comparison without saying what B is: the same selection, the year before
    s.b = { year: years.includes(s.a.year - 1) ? s.a.year - 1 : s.a.year + 1, path: s.a.path, drill: s.a.drill }
  }
  if (s.mode !== 'compare') s.b = { ...s.b, path: s.a.path, drill: [] }
  return s
}
