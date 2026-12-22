// The measurements panel below a comparison: the same measures for both sides, and the difference.

import type { Group } from './model'
import type { Col } from './data'
import { display, money, pct, unitFor } from './model'
import type { Unit } from './Panel'
import { cap } from './Panel'

export interface SideFigures {
  tag: string
  title: string          // e.g. "2026, Toronto Public Health"
  amount: number         // in the chosen scale
  share: number | null   // of the City's total for the measure, same year
  per100k: number        // in the chosen dollars
  groups: Group[] | null // scaled
}

interface Props {
  a: SideFigures
  b: SideFigures
  unit: Unit
  level: Col | null
  levelName: string | null
  measureName: string
  hint?: string
  shareName?: string    // "Share of the City's total", or of the filter's programs
}

const diffPct = (a: number, b: number) => (b === 0 ? null : (a - b) / Math.abs(b))

export function Metrics({ a, b, unit, level, levelName, measureName, hint, shareName = "Share of the City's total" }: Props) {
  const small = unitFor(Math.max(Math.abs(a.per100k), Math.abs(b.per100k)))
  const rows: { name: string; av: string; bv: string; dv: string; pv: string }[] = [
    { name: measureName, av: money(a.amount, unit), bv: money(b.amount, unit), dv: money(a.amount - b.amount, unit), pv: pct(diffPct(a.amount, b.amount)) },
    {
      name: shareName, av: pct(a.share), bv: pct(b.share),
      dv: a.share !== null && b.share !== null ? `${a.share - b.share < 0 ? '−' : ''}${Math.abs((a.share - b.share) * 100).toFixed(1)} points` : '–', pv: '',
    },
    { name: 'Per 100,000 people', av: money(a.per100k, small), bv: money(b.per100k, small), dv: money(a.per100k - b.per100k, small), pv: pct(diffPct(a.per100k, b.per100k)) },
  ]
  let matched: { value: string; label: string; a: number | null; b: number | null }[] = []
  if (a.groups && b.groups && level) {
    // Matched by the label as shown, so that a stray space in one year doesn't split an item in two
    const m = new Map<string, { value: string; label: string; a: number | null; b: number | null }>()
    const shown = (v: string) => display(level, v).replace(/\s+/g, ' ').trim()
    for (const g of a.groups) m.set(shown(g.value), { value: shown(g.value), label: shown(g.value), a: g.amount, b: null })
    for (const g of b.groups) {
      const e = m.get(shown(g.value))
      if (e) e.b = g.amount
      else m.set(shown(g.value), { value: shown(g.value), label: shown(g.value), a: null, b: g.amount })
    }
    matched = [...m.values()].sort((x, y) => Math.abs((y.a ?? 0) - (y.b ?? 0)) - Math.abs((x.a ?? 0) - (x.b ?? 0)))
  }
  return (
    <section className="panel metrics" aria-label="Measurements">
      <h2>Measurements: A compared with B</h2>
      {hint && <p className="hint">{hint}</p>}
      <table className="fig">
        <thead>
          <tr><th></th><th className="n">A: {a.title}</th><th className="n">B: {b.title}</th><th className="n">A less B</th><th className="n">Change</th></tr>
        </thead>
        <tbody>
          {rows.map(r => <tr key={r.name}><th>{r.name}</th><td className="n">{r.av}</td><td className="n">{r.bv}</td><td className="n">{r.dv}</td><td className="n">{r.pv}</td></tr>)}
        </tbody>
      </table>
      {matched.length > 0 && (
        <>
          <h3>By {levelName}, largest differences first</h3>
          <p className="sub">Items are matched by name, so a renamed item shows up twice, once on each side.</p>
          <table className="fig">
            <thead><tr><th>{cap(levelName ?? '')}</th><th className="n">A</th><th className="n">B</th><th className="n">A less B</th><th className="n">Change</th></tr></thead>
            <tbody>
              {matched.map(x => (
                <tr key={x.value}>
                  <td>{x.label}</td>
                  <td className="n">{x.a === null ? '–' : money(x.a, unit)}</td>
                  <td className="n">{x.b === null ? '–' : money(x.b, unit)}</td>
                  <td className="n">{money((x.a ?? 0) - (x.b ?? 0), unit)}</td>
                  <td className="n">{x.a === null || x.b === null ? (x.a === null ? 'only in B' : 'only in A') : pct(diffPct(x.a, x.b))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </section>
  )
}
