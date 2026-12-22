// Trends, 2019 to 2026: the statement's lines, or the groups of a lens that places programs by code.

import { useEffect, useState } from 'react'
import type { Common, YearData } from './data'
import { filtered, loadYear } from './data'
import type { View } from 'vega'
import type { Citation, Lens, Measure, Scale, Series } from './model'
import {
  LENS_INFO, LENSES, LEVEL_NAMES, MEASURE_NAMES, display, factor, isTypeLens, labelTrend, listWords, lookupLensNames, money, pathName, retrieved,
  rowTrendSeries, scaleWords, trendSeries, unitFor,
} from './model'
import { Lines, SaveChart, SERIES } from './Chart'
import { CiteLine, download } from './Dialogs'
import { unitWords } from './Panel'

interface Props {
  c: Common
  lens: Lens
  path: string[]
  measure: Measure
  filter: string
  rootName: string   // the filter's name, or ''
  scale: Scale
  chart: boolean
  onLens: (lens: Lens) => void
  groupings: string      // "Groupings as of …", or '' when none are used
  fileName: string       // without the extension
  onCite: (c: Citation) => void
}

/** What a trend's footer needs: the table as shown, in dollars (not rounded to the unit), and how to name it. */
interface Foot {
  c: Common
  title: string
  sub: string            // the sentences under the title
  head: string           // the first column's heading
  rows: Series[]
  total?: Series
  view?: View | null     // the chart, when one is shown
  groupings: string
  fileName: string
  onCite: (c: Citation) => void
}

/** "revision 3 (2019 to 2025) and revision 4 (2026)": the published revision of each year's figures. */
function revisions(c: Common): string {
  const runs: { rev: string; years: number[] }[] = []
  for (const y of c.years) {
    const rev = String(c.revision[String(y)] ?? '')
    const last = runs[runs.length - 1]
    if (last && last.rev === rev) last.years.push(y)
    else runs.push({ rev, years: [y] })
  }
  const yrs = (ys: number[]) => (ys.length > 1 ? `${ys[0]} to ${ys[ys.length - 1]}` : String(ys[0]))
  if (runs.length === 1) return `revision ${runs[0].rev}`
  return listWords(runs.map(r => `revision ${r.rev} (${yrs(r.years)})`))
}

function trendCitation(f: Foot): Citation {
  return {
    text: `Budgetpedia Toronto, Henrik Bechmann, pro forma normalized statements of the City of Toronto's approved operating budgets, ${span(f.c)}, ${revisions(f.c)}. ` +
      `${f.title}. ${f.sub} Statement base: ${f.c.statement_base}.${f.groupings ? ` ${f.groupings}.` : ''}`,
    url: location.href,
    after: retrieved(),
  }
}

/** Download the table (years as columns, with the same comment line as the other downloads), Save the chart, Cite. */
function TrendFoot(f: Foot) {
  const csv = () => {
    const q = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v)
    const line = (s: Series) => [q(s.name), ...s.values.map(v => (v === null ? '' : v.toFixed(2)))].join(',')
    return [
      // In the file a missing year is a blank cell, not a dash
      q(`# ${f.title}. ${f.sub.replace('A dash means', 'A blank cell means')} Source: Budgetpedia Toronto, from City of Toronto budgets.${f.groupings ? ` ${f.groupings}.` : ''} ${location.href}`),
      [q(f.head), ...f.c.years].join(','),
      ...f.rows.map(line),
      ...(f.total ? [line(f.total)] : []),
    ].join('\n') + '\n'
  }
  const citation = trendCitation(f)
  return (
    <>
      <div className="pfoot">
        <span />
        <button onClick={() => download(`${f.fileName}-table.csv`, csv())}>Download the table</button>
        {f.view !== undefined && <SaveChart view={f.view} fileName={`${f.fileName}-chart`} />}
        <button onClick={() => f.onCite(citation)}>Cite</button>
      </div>
      <CiteLine c={citation} />
    </>
  )
}

/** All the years, after the filter, or null while they load. */
function useYears(c: Common, filter: string, needed: boolean): YearData[] | null | 'failed' {
  const [got, setGot] = useState<{ filter: string; ds: YearData[] | 'failed' } | null>(null)
  useEffect(() => {
    if (!needed) return
    let live = true
    Promise.all(c.years.map(loadYear)).then(v => { if (live) setGot({ filter, ds: v.map(d => filtered(d, filter)) }) },
      () => { if (live) setGot({ filter, ds: 'failed' }) })
    return () => { live = false }
  }, [c, filter, needed])
  // Years loaded for another filter are never shown
  return needed && got?.filter === filter ? got.ds : null
}

const span = (c: Common) => `${c.years[0]} to ${c.years[c.years.length - 1]}`

export function Trend({ c, lens, path, measure, filter, rootName, scale, chart, onLens, groupings, fileName, onCite }: Props) {
  const info = LENS_INFO[lens]
  const byLookup = !!info?.lookups
  const ds = useYears(c, filter, byLookup || !!filter || path.length > 2)
  const [view, setView] = useState<View | null>(null)
  const foot = { c, groupings, fileName, onCite }
  if (!byLookup && !isTypeLens(lens) && path.length > 0) {
    const others = LENSES.filter(l => l.id !== lens)
    return (
      <section className="panel">
        <h2>Trends</h2>
        <p className="reason">
          Trends follow the statement's lines, or the groups of a lens that places each program by its code, such as {listWords(lookupLensNames(), 'or')}.
          Trends by program name come later: program names and structures change between years, and they need to be matched first.
        </p>
        <p>{others.map(l => <button key={l.id} onClick={() => onLens(l.id)} style={{ marginRight: '0.5rem' }}>Select {l.label.toLowerCase()} instead</button>)}</p>
      </section>
    )
  }
  if (ds === 'failed') return <p className="loading">Could not load the years.</p>
  if (byLookup) {
    if (!ds) return <p className="loading">Loading {span(c)}…</p>
    return <LensTrend c={c} ds={ds} lens={lens} path={path} measure={measure} rootName={rootName} scale={scale} chart={chart} foot={foot} />
  }
  if (filter && !ds) return <p className="loading">Loading {span(c)}…</p>
  const { series, reason } = filter && ds
    ? (path.length > 2 ? trendSeries(c, path) : { series: rowTrendSeries(ds, path), reason: undefined })
    : trendSeries(c, path)
  const scaled = series.map(s => ({ name: s.name, values: s.values.map((v, i) => (v === null ? null : v * factor(c, c.years[i], scale))) }))
  const max = Math.max(0, ...scaled.flatMap(s => s.values.map(v => Math.abs(v ?? 0))))
  const unit = unitFor(max)
  const words = scaleWords(c, scale)
  const root = rootName || 'City of Toronto'
  const name = pathName(lens, path, rootName)
  const title = `${name === root ? `${root}: revenues, expenses and operating surplus` : name}, ${span(c)}`
  const notes = c.trend_notes.filter(n => n.lines.some(l => series.some(s => s.name === l)))
  const surplus = series.some(s => s.name === 'Operating surplus') ? ' The operating surplus is outside revenues less outside expenses.' : ''
  return (
    <section className="panel">
      {!(chart && !reason) && <div className="ptitle">
        <h2>{title}</h2>
        <p className="sub">Approved budgets, {words}.{surplus}</p>
      </div>}
      {reason && <p className="reason">{reason}</p>}
      {reason && path.length > 2 && ds && <ByLabel c={c} ds={ds} lens={lens} path={path} measure="expenses" scale={scale} title={title} foot={foot} />}
      {!reason && chart && (
        <Lines
          title={title}
          subtitle={[`Approved budgets, ${words}.${surplus}`, `Source: Budgetpedia Toronto, from City of Toronto budgets.`]}
          lines={scaled.map(s => ({ name: s.name, values: s.values.map((v, i) => ({ year: c.years[i], value: v === null ? null : v / unit.div, text: v === null ? '–' : money(v, unit) })) }))}
          unit={unitWords(unit)}
          onView={setView}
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
      {!reason && <TrendFoot {...foot} title={title} sub={`Approved budgets, ${words}.${surplus}`} head="Statement line" rows={scaled} view={chart ? view : undefined} />}
    </section>
  )
}

/**
 * Trends under a lens that places programs by code: the selection's groups year by year.
 * Charts go down to the second level (the areas); below it, and with more lines than colours, a table.
 * As published, each year is under its own placement; restated, under the last year's placement of each code.
 */
type FootBase = Pick<Foot, 'c' | 'groupings' | 'fileName' | 'onCite'>

function LensTrend({ c, ds, lens, path, measure, rootName, scale, chart, foot }: {
  c: Common; ds: YearData[]; lens: Lens; path: string[]; measure: Measure; rootName: string; scale: Scale; chart: boolean; foot: FootBase
}) {
  const [view, setView] = useState<View | null>(null)
  const info = LENS_INFO[lens], R = info.restatedOf ? info.def.restated : undefined
  const { level, total, parts } = labelTrend(ds, lens, path, measure)
  const sc = (s: Series) => ({ name: s.name, values: s.values.map((v, i) => (v === null ? null : v * factor(c, c.years[i], scale))) })
  const sum = sc(total), rows = parts.map(sc)
  const max = Math.max(0, ...[sum, ...rows].flatMap(r => r.values.map(v => Math.abs(v ?? 0))))
  const unit = unitFor(max)
  const cell = (v: number | null) => (v === null ? '–' : money(v, unit))
  const words = scaleWords(c, scale)
  const levelName = level ? LEVEL_NAMES[level] ?? level : ''
  const name = pathName(lens, path, rootName)
  const title = `${name}: ${MEASURE_NAMES[measure].replace(/ \(.*\)$/, '').toLowerCase()}${level ? `, by ${levelName}` : ''}, ${span(c)}`
  const how = R
    ? `In the ${R.year} structure: each year's figures under the ${R.year} placement of their program's code.`
    : `As published: each year's figures under that year's own placement. A dash means the ${levelName || 'group'} wasn't there that year.`
  const sub = `Approved budgets, ${words}. ${how}`
  const charted = chart && level && path.length < 2 && rows.length <= SERIES.length
  const col = level ?? 'org_group'
  return (
    <section className="panel">
      {!charted && <div className="ptitle"><h2>{title}</h2><p className="sub">{sub}</p></div>}
      {chart && level && !charted && (
        <p className="reason">{path.length >= 2
          ? `Charts go down to the ${LEVEL_NAMES[LENS_INFO[lens].def.levels[1].column]}s. Here is a table.`
          : `There are more than ${SERIES.length} lines, too many to tell apart by colour. Here is a table.`}</p>
      )}
      {charted && (
        <Lines
          title={title}
          subtitle={[sub, 'Source: Budgetpedia Toronto, from City of Toronto budgets.']}
          lines={rows.map(s => ({ name: display(col, s.name), values: s.values.map((v, i) => ({ year: c.years[i], value: v === null ? null : v / unit.div, text: cell(v) })) }))}
          unit={unitWords(unit)}
          onView={setView}
        />
      )}
      {!charted && (
        <div className="hscroll">
          <table className="fig">
            <thead><tr><th>{level ? cap(levelName) : ''}</th>{c.years.map(y => <th key={y} className="n">{y}</th>)}</tr></thead>
            <tbody>
              {level && rows.map(r => (
                <tr key={r.name}><th>{display(col, r.name)}</th>{r.values.map((v, i) => <td key={i} className="n">{cell(v)}</td>)}</tr>
              ))}
            </tbody>
            <tfoot>
              <tr><th>Total</th>{sum.values.map((v, i) => <td key={i} className="n">{cell(v)}</td>)}</tr>
            </tfoot>
          </table>
        </div>
      )}
      <ul className="notes">
        {R ? (
          <>
            <li>
              Placing earlier years in the {R.year} structure works by unit: each program code is placed where the {R.year} structure has it. Services that moved
              from one unit to another stay with the unit that had them that year: they are not moved back.
              <details><summary>The {R.moves.length} moves between units recorded so far</summary>
                <ul>{R.moves.map((m, i) => <li key={i}>{m.year}: {m.service}, from {m.from} to {m.to}</li>)}</ul>
              </details>
            </li>
            {R.gone.length > 0 && (
              <li>
                “{R.missing}”: {R.gone.map(g => `${g.names.map(n => `“${n}”`).join(', ')} (${g.years.join(', ')})`).join('; ')}.
                These units have no place in the {R.year} structure.
              </li>
            )}
          </>
        ) : (
          <li>Each year is grouped as that year's summary tables of net expenditures group it, with a few placements of our own, marked * in the tree.</li>
        )}
      </ul>
      <TrendFoot {...foot} title={title} sub={sub} head={level ? cap(levelName) : ''}
        rows={level ? rows.map(r => ({ ...r, name: display(col, r.name) })) : []} total={{ ...sum, name: 'Total' }}
        view={charted ? view : undefined} />
    </section>
  )
}

/**
 * Below the statement's lines there is no chart: the City's categories change between years.
 * The table shows what each year's detailed budget has under the same labels, and a dash where a label is missing.
 */
function ByLabel({ c, ds, lens, path, measure, scale, title, foot }: {
  c: Common; ds: YearData[]; lens: Lens; path: string[]; measure: Measure; scale: Scale; title: string; foot: FootBase
}) {
  const { level, total, parts } = labelTrend(ds, lens, path, measure)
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
      <TrendFoot {...foot} title={title} head={level ? cap(LEVEL_NAMES[level] ?? level) : ''}
        sub={`Approved budgets, ${scaleWords(c, scale)}. As each year's detailed budget labels it. A dash means the label isn't in that year's budget.`}
        rows={rows.map(r => ({ ...r, name: display(col, r.name) }))} total={{ ...sum, name: display(col, sum.name) }} />
    </>
  )
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const plural = (s: string) => (/y$/.test(s) ? s.slice(0, -1) + 'ies' : /s$/.test(s) ? s : s + 's')
