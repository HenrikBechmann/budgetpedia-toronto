// Trends: the statement's lines for the whole City, 2019 to 2026.

import { useEffect, useState } from 'react'
import type { Common, YearData } from './data'
import { loadYear } from './data'
import type { Scale, Series } from './model'
import { LEVEL_NAMES, display, factor, labelTrend, money, pathName, scaleWords, trendSeries, unitFor } from './model'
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
  const surplus = series.some(s => s.name === 'Operating surplus') ? ' The operating surplus is outside revenues less outside expenses.' : ''
  return (
    <section className="panel">
      {!(chart && !reason) && <div className="ptitle">
        <h2>{name === 'City of Toronto' ? 'City of Toronto: revenues, expenses and operating surplus' : name}, {c.years[0]} to {c.years[c.years.length - 1]}</h2>
        <p className="sub">Approved budgets, {words}.{surplus}</p>
      </div>}
      {reason && <p className="reason">{reason}</p>}
      {reason && path.length > 2 && <ByLabel c={c} path={path} scale={scale} />}
      {!reason && chart && (
        <Lines
          title={`${name === 'City of Toronto' ? 'City of Toronto: revenues, expenses and operating surplus' : name}, ${c.years[0]} to ${c.years[c.years.length - 1]}`}
          subtitle={[`Approved budgets, ${words}.${surplus}`, `Source: Budgetpedia Toronto, from City of Toronto budgets.`]}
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
          {notes.map(n => {
            const y = /(\d{4})-budget-restated/.exec(n.source)?.[1], link = y ? c.links[y]?.explanation : undefined
            return <li key={n.text}><strong>{n.years.join(', ')}:</strong> {n.text} {link && <span className="soft">Source: <a href={link}>the {y} explanation page</a>.</span>}</li>
          })}
        </ul>
      )}
    </section>
  )
}

/**
 * Below the statement's lines there is no chart: the City's categories change between years.
 * The table shows what each year's detailed budget has under the same labels, and a dash where a label is missing.
 */
function ByLabel({ c, path, scale }: { c: Common; path: string[]; scale: Scale }) {
  const [ds, setDs] = useState<YearData[] | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let live = true
    Promise.all(c.years.map(loadYear)).then(v => { if (live) setDs(v) }, () => { if (live) setFailed(true) })
    return () => { live = false }
  }, [c])
  if (failed) return <p className="loading">Could not load the years.</p>
  if (!ds) return <p className="loading">Loading {c.years[0]} to {c.years[c.years.length - 1]}…</p>
  const { level, total, parts } = labelTrend(ds, path)
  const scaled = (s: Series) => ({ name: s.name, values: s.values.map((v, i) => (v === null ? null : v * factor(c, c.years[i], scale))) })
  const sum = scaled(total), rows = parts.map(scaled)
  const max = Math.max(0, ...[sum, ...rows].flatMap(r => r.values.map(v => Math.abs(v ?? 0))))
  const unit = unitFor(max)
  const cell = (v: number | null) => (v === null ? '–' : money(v, unit))
  const col = level ?? 'category'
  return (
    <>
      <p className="sub">
        As each year's detailed budget labels it. A dash means the label isn't in that year's budget: the amount may be
        under another name{level ? `, and the list of ${plural(LEVEL_NAMES[level] ?? level)} changes too` : ''}.
      </p>
      <div className="hscroll">
        <table className="fig">
          <thead><tr><th>{level ? cap(LEVEL_NAMES[level] ?? level) : ''}</th>{c.years.map(y => <th key={y} className="n">{y}</th>)}</tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.name}><th>{display(col, r.name)}</th>{r.values.map((v, i) => <td key={i} className="n">{cell(v)}</td>)}</tr>
            ))}
          </tbody>
          <tfoot>
            <tr><th>{display(col, sum.name)}</th>{sum.values.map((v, i) => <td key={i} className="n">{cell(v)}</td>)}</tr>
          </tfoot>
        </table>
      </div>
    </>
  )
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const plural = (s: string) => (/y$/.test(s) ? s.slice(0, -1) + 'ies' : /s$/.test(s) ? s : s + 's')
