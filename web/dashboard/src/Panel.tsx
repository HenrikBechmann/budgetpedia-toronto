// A panel on the right: the selection broken down by the right lens.
// Clicking a row drills down; the trail steps back.

import { useState } from 'react'
import type { View } from 'vega'
import type { Breakdown, Citation, Step } from './model'
import { cents, CHARGES_NAME, display, LEVEL_NAMES, money, NO_SHARES, pct, unitFor } from './model'
import { VERSION_WORDS } from './version'
import { Bars, SaveChart } from './Chart'
import { CiteLine, download } from './Dialogs'

export type Unit = ReturnType<typeof unitFor>
export const unitWords = (u: Unit) => (u.suffix === 'M' ? 'Millions of dollars' : u.suffix === 'K' ? 'Thousands of dollars' : 'Dollars')

interface Props {
  tag?: string
  year: number
  years: number[]
  onYear: (y: number) => void
  selection: string
  measureName: string
  scaleText: string
  trail: Step[]
  onTrail: (n: number) => void
  bd: Breakdown
  factor: number
  unit: Unit
  chart: boolean
  domain: [number, number]
  shares: boolean   // false under net cost and internal transfers, where shares would mislead
  charges: number | null   // scaled: internal charges among the expenses, where there are any (One panel; Compare has them in its measurements)
  /** A sentence under the title, such as what net cost leaves out (One panel; Compare has it in its measurements). */
  note?: string
  onDrill: (s: Step) => void
  onRows: () => void
  onCite: () => void
  active?: boolean
  onActivate?: () => void
  notes: { mark: boolean; ours: boolean; text: string }[]
  groupings: string
  fileName: string      // without the extension: "-table.csv" or "-chart.png" is added
  citation: Citation | null
  /** Compare mode: the panel's colour, "a" (pale yellow) or "b" (pale blue). The frame and heading take it; the figures stay white. */
  tint?: 'a' | 'b'
}

export function Panel(p: Props) {
  const { bd, factor, unit } = p
  const [view, setView] = useState<View | null>(null)
  const level = bd.level
  const groups = bd.groups.map(g => ({ ...g, scaled: g.amount * factor }))
  const total = bd.total * factor
  const levelName = level ? LEVEL_NAMES[level] ?? level : ''
  // "Toronto Public Health: expenses, by service". When the selection already names the
  // measure (under the inputs lens), it isn't said twice: "Expenses › Grants, by program".
  const crumbs = p.trail.map(s => display(s.col, s.value))
  const sel = [p.selection, ...crumbs].join(' › ')
  const m = p.measureName.replace(/ \(.*\)$/, '')
  const head = sel === m || sel.startsWith(`${m} › `) ? sel : `${sel}: ${m.toLowerCase()}`
  const titleLine = level ? `${head}, by ${levelName}` : head
  const tableCsv = () => {
    const q = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v)
    const head = [q(`# ${titleLine}. ${p.year} approved budget, ${p.scaleText}. Source: Budgetpedia Toronto, from City of Toronto budgets.${p.groupings ? ` ${p.groupings}.` : ''} ${VERSION_WORDS}. ${location.href}`)]
    const share = (v: number) => (p.shares ? [total ? (v / total).toFixed(6) : ''] : [])
    const lines = [cap(levelName), 'amount', ...(p.shares ? ['share'] : [])].join(',')
    const body = groups.map(g => [q(display(level!, g.value)), cents(g.scaled), ...share(g.scaled)].join(','))
    return [...head, lines, ...body, ['Total', cents(total), ...share(total)].join(','),
      ...(p.charges !== null ? [`# ${CHARGES_NAME}: ${cents(p.charges)}`] : [])].map(x => (x.startsWith('# ') ? q(x) : x)).join('\n') + '\n'
  }

  return (
    <section className={'panel' + (p.active ? ' active' : '') + (p.tint ? ` tinted tint-${p.tint}` : '')} onClick={p.onActivate} aria-label={p.tag ? `Panel ${p.tag}` : 'Analysis'}>
      <div className="phead">
        {p.tag && <span className="tag" title={p.active ? 'The outliner selects for this panel' : 'Click to select for this panel'}>{p.tag}</span>}
        <label className="year">
          <span className="sr">Year</span>
          <select value={p.year} onChange={e => p.onYear(Number(e.target.value))}>
            {p.years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </label>
        <div className="trail">
          <button className="crumb" disabled={p.trail.length === 0} onClick={e => { e.stopPropagation(); p.onTrail(0) }}>{p.selection}</button>
          {crumbs.map((c, i) => (
            <span key={i}> › <button className="crumb" disabled={i === crumbs.length - 1} onClick={e => { e.stopPropagation(); p.onTrail(i + 1) }}>{c}</button></span>
          ))}
        </div>
      </div>
      <div className="ptitle">
        <h2>{p.measureName}: <span className="big">{money(total, unit)}</span></h2>
        <p className="sub">{p.year} approved budget, {p.scaleText}.{level ? ` By ${levelName}; click a ${p.chart ? 'bar' : 'row'} to look inside it.` : ''}</p>
        {p.charges !== null && <p className="sub">{CHARGES_NAME}: {money(p.charges)}</p>}
        {p.note && <p className="sub">{p.note}</p>}
      </div>
      <div className="pbody">
      {p.notes.length > 0 && (
        <ul className="pnotes small">
          {p.notes.map(n => <li key={n.text}>{n.mark ? '* ' : ''}{n.ours ? 'Our placement. ' : ''}{n.text}</li>)}
        </ul>
      )}
      {!level && <p className="reason">{bd.reason}</p>}
      {level && !p.chart && (
        <table className="fig">
          <thead><tr><th>{cap(levelName)}</th><th className="n">Amount</th>{p.shares && <th className="n">Share</th>}</tr></thead>
          <tbody>
            {groups.map(g => (
              <tr key={g.value} className="click" onClick={e => { e.stopPropagation(); p.onDrill({ col: level, value: g.value }) }}>
                <td><button className="rowbtn">{display(level, g.value)}</button></td>
                <td className="n">{money(g.scaled, unit)}</td>
                {p.shares && <td className="n soft">{pct(total ? g.scaled / total : null)}</td>}
              </tr>
            ))}
          </tbody>
          <tfoot><tr><th>Total</th><td className="n">{money(total, unit)}</td>{p.shares && <td className="n soft">{pct(1, 0)}</td>}</tr></tfoot>
        </table>
      )}
      {level && !p.chart && !p.shares && <p className="small soft">{NO_SHARES}</p>}
      {level && p.chart && (
        <Bars
          title={titleLine}
          subtitle={[`${p.year} approved budget, ${p.scaleText}.`, 'Source: Budgetpedia Toronto, from City of Toronto budgets.']}
          bars={groups.map(g => ({ key: g.value, label: display(level, g.value), value: g.scaled / unit.div, text: money(g.scaled, unit) }))}
          domain={p.domain}
          unit={unitWords(unit)}
          onPick={v => p.onDrill({ col: level, value: v })}
          onView={setView}
        />
      )}
      </div>
      <div className="pfoot">
        <span className="soft">{bd.rows.idx.length.toLocaleString('en-CA')} rows</span>
        <button onClick={e => { e.stopPropagation(); p.onRows() }}>See the rows</button>
        {level && <button onClick={e => { e.stopPropagation(); download(`${p.fileName}-table.csv`, tableCsv()) }}>Download the table</button>}
        {level && p.chart && <SaveChart view={view} fileName={`${p.fileName}-chart`} />}
        {bd.rows.idx.length > 0 && <button onClick={e => { e.stopPropagation(); p.onCite() }}>Cite</button>}
      </div>
      {p.citation && <CiteLine c={p.citation} />}
    </section>
  )
}

export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
