// Trends: the statement's lines for the whole City, 2019 to 2026.

import type { Common } from './data'
import type { Scale } from './model'
import { factor, money, pathName, scaleWords, trendSeries, unitFor } from './model'
import { Lines } from './Chart'
import { unitWords } from './Panel'

interface Props {
  c: Common
  path: string[]
  scale: Scale
  chart: boolean
  onInputs?: () => void
}

export function Trend({ c, path, scale, chart, onInputs }: Props) {
  if (onInputs) {
    return (
      <section className="panel">
        <h2>Trends</h2>
        <p className="reason">
          Trends follow the statement's lines for the whole City. Trends for programs come later:
          program names and structures change between years, and they need to be matched first.
        </p>
        <p><button onClick={onInputs}>Select by inputs instead</button></p>
      </section>
    )
  }
  const { series, reason } = trendSeries(c, path)
  const scaled = series.map(s => ({ name: s.name, values: s.values.map((v, i) => (v === null ? null : v * factor(c, c.years[i], scale))) }))
  const max = Math.max(0, ...scaled.flatMap(s => s.values.map(v => Math.abs(v ?? 0))))
  const unit = unitFor(max)
  const words = scaleWords(c, scale)
  const name = pathName('inputs', path)
  const notes = c.trend_notes.filter(n => n.lines.some(l => series.some(s => s.name === l)))
  return (
    <section className="panel">
      {!(chart && !reason) && <div className="ptitle">
        <h2>{name === 'City of Toronto' ? 'City of Toronto: revenues, expenses and operating surplus' : name}, {c.years[0]} to {c.years[c.years.length - 1]}</h2>
        <p className="sub">Approved budgets, {words}. The operating surplus is outside revenues less outside expenses.</p>
      </div>}
      {reason && <p className="reason">{reason}</p>}
      {!reason && chart && (
        <Lines
          title={`${name === 'City of Toronto' ? 'City of Toronto: revenues, expenses and operating surplus' : name}, ${c.years[0]} to ${c.years[c.years.length - 1]}`}
          subtitle={[`Approved budgets, ${words}. The operating surplus is outside revenues less outside expenses.`, `Source: Budgetpedia Toronto, from City of Toronto budgets.`]}
          lines={scaled.map(s => ({ name: s.name, values: s.values.map((v, i) => ({ year: c.years[i], value: v === null ? null : v / unit.div, text: v === null ? '–' : money(v, unit) })) }))}
          unit={unitWords(unit)}
        />
      )}
      {!reason && !chart && (
        <div className="hscroll">
          <table className="fig">
            <thead><tr><th></th>{c.years.map(y => <th key={y} className="n">{y}</th>)}</tr></thead>
            <tbody>
              {scaled.map(s => (
                <tr key={s.name}><th>{s.name}</th>{s.values.map((v, i) => <td key={i} className="n">{v === null ? '–' : money(v, unit)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {notes.length > 0 && (
        <ul className="notes">
          {notes.map(n => <li key={n.text}><strong>{n.years.join(', ')}:</strong> {n.text}</li>)}
        </ul>
      )}
    </section>
  )
}
