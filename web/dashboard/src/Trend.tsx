// Trends, 2019 to 2026: the statement's lines, or the groups of a lens that places programs by code.

import { useEffect, useState } from 'react'
import type { Common, YearData } from './data'
import { filtered, loadYear } from './data'
import type { View } from 'vega'
import type { Citation, Lens, Measure, Scale, Series } from './model'
import {
  BY_NAME, LENS_INFO, LENSES, LEVEL_NAMES, LEVELS, MAX_LINES, MEASURE_NAMES, chartedRows, display, factor, isTypeLens, labelTrend, listWords,
  lookupLensNames, money, pathName, retrieved, rowTrendSeries, scaleWords, tickRow, trendSeries, unitFor,
} from './model'
import { Lines, OTHER, SaveChart, SERIES } from './Chart'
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
  ticked: string[] | null    // trends with many rows: the rows charted (url.ts)
  onTick: (ticked: string[]) => void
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
  dash?: string          // the sentence on dashes, shown on screen but left out of the citation (038-4)
  head: string           // the first column's heading
  charted?: string[] | null  // with many rows, the rows charted beside Other; null otherwise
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

/** With many rows, which ones the chart shows: "Charted: A, B and C, and Other, the rest added up." */
function chartedWords(f: Foot): string {
  if (!f.charted) return ''
  return f.charted.length ? ` Charted: ${listWords(f.charted)}, and Other, the rest added up.` : ' Charted: Other, all the rows added up.'
}

function trendCitation(f: Foot): Citation {
  return {
    text: `Budgetpedia Toronto, Henrik Bechmann, pro forma normalized statements of the City of Toronto's approved operating budgets, ${span(f.c)}, ${revisions(f.c)}. ` +
      `${f.title}. ${f.sub}${chartedWords(f)} Statement base: ${f.c.statement_base}.${f.groupings ? ` ${f.groupings}.` : ''}`,
    url: location.href,
    after: retrieved(),
  }
}

/** Download the table (years as columns, with the same comment line as the other downloads), Save the chart, Cite. */
function TrendFoot(f: Foot) {
  const csv = () => {
    const q = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v)
    // With many rows, a last column says which ones are charted
    const mark = (s: Series, row: boolean) => (f.charted ? [row && f.charted.includes(s.name) ? 'yes' : ''] : [])
    const line = (s: Series, row = true) => [q(s.name), ...s.values.map(v => (v === null ? '' : v.toFixed(2))), ...mark(s, row)].join(',')
    // In the file a missing year is a blank cell, not a dash
    const blank = f.dash ? ` ${f.dash.replace('A dash means', 'A blank cell means')}` : ''
    return [
      q(`# ${f.title}. ${f.sub}${blank}${chartedWords(f)} Source: Budgetpedia Toronto, from City of Toronto budgets.${f.groupings ? ` ${f.groupings}.` : ''} ${location.href}`),
      [q(f.head), ...f.c.years, ...(f.charted ? ['charted'] : [])].join(','),
      ...f.rows.map(r => line(r)),
      ...(f.total ? [line(f.total, false)] : []),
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

export function Trend({ c, lens, path, measure, filter, rootName, scale, chart, ticked, onTick, onLens, groupings, fileName, onCite }: Props) {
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
          This list follows the names in each year's budget, which change, so it has no trends below the City's total: to follow a program
          over the years, select it by {listWords(lookupLensNames(), 'or')}. Services, categories and sub-categories aren't matched across years yet,
          and activities will come later.
        </p>
        <p>{others.map(l => <button key={l.id} onClick={() => onLens(l.id)} style={{ marginRight: '0.5rem' }}>Select {l.label.toLowerCase()} instead</button>)}</p>
      </section>
    )
  }
  if (ds === 'failed') return <p className="loading">Could not load the years.</p>
  if (byLookup) {
    if (!ds) return <p className="loading">Loading {span(c)}…</p>
    return <LensTrend c={c} ds={ds} lens={lens} path={path} measure={measure} rootName={rootName} scale={scale} chart={chart}
      ticked={ticked} onTick={onTick} foot={foot} />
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
  // A note shows with the lines it names, and with a selection below a line it names (inputs lens: path[1] is the line)
  const notes = c.trend_notes.filter(n => n.lines.some(l => series.some(s => s.name === l)) || (path.length >= 2 && n.below.includes(path[1])))
  const surplus = series.some(s => s.name === 'Operating surplus') ? ' The operating surplus is outside revenues less outside expenses.' : ''
  const sub = `Approved budgets, ${words}.${surplus}`
  // 038-5: dashes explained where there are any
  const dash = scaled.some(s => s.values.includes(null)) ? "A dash means the line isn't in that year's statement." : ''
  const cell = (v: number | null) => (v === null ? '–' : money(v, unit))
  const many = chart && !reason ? chartedRows(scaled, ticked) : null
  return (
    <section className="panel">
      {!(chart && !reason) && <div className="ptitle">
        <h2>{title}</h2>
        <p className="sub">{sub}{dash && ` ${dash}`}</p>
      </div>}
      {reason && <p className="reason">{reason}</p>}
      {reason && path.length > 2 && ds && <ByLabel c={c} ds={ds} lens={lens} path={path} measure="expenses" scale={scale} title={title} foot={foot} />}
      {many && (
        <ManyLines c={c} title={title} subtitle={[sub + (dash && !many.many ? ` ${dash}` : ''), 'Source: Budgetpedia Toronto, from City of Toronto budgets.']}
          rows={scaled} many={many} ticked={ticked} onTick={onTick} unit={unit} cell={cell} head="Statement line" dash={dash} onView={setView} />
      )}
      {!reason && !chart && (
        <div className="hscroll">
          <table className="fig">
            <thead><tr><th></th>{c.years.map(y => <th key={y} className="n">{y}</th>)}</tr></thead>
            <tbody>
              {scaled.map(s => (
                <tr key={s.name}><th>{s.name}</th>{s.values.map((v, i) => <td key={i} className="n">{cell(v)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <YearNotes c={c} notes={notes} />
      {!reason && <TrendFoot {...foot} title={title} sub={sub} dash={dash} head="Statement line" rows={scaled} view={chart ? view : undefined}
        charted={many?.many ? chartedNames(many) : null} />}
    </section>
  )
}

/** The notes on years that can't be compared simply (mappings/trend-notes.csv), with a link to their source. */
function YearNotes({ c, notes }: { c: Common; notes: Common['trend_notes'] }) {
  if (!notes.length) return null
  return (
    <ul className="notes">
      {notes.map(n => {
        const y = /(\d{4})-budget-restated/.exec(n.source)?.[1], link = y ? c.links[y]?.explanation : undefined
        return <li key={n.id}><strong>{n.years.join(', ')}:</strong> {n.text} {link && <span className="soft">Source: <a href={link}>the {y} explanation page</a>.</span>}</li>
      })}
    </ul>
  )
}

const chartedNames = (m: ReturnType<typeof chartedRows>) => m.slots.filter((s): s is Series => s !== null).map(s => s.name)

/**
 * A chart of a trend's rows. Up to six rows: a line each, named at its end. Seven or more: the rows ticked in the
 * table below the chart (at first, the five largest) and Other for the rest added up. A row keeps its colour
 * while others are ticked or unticked; Other is grey.
 */
function ManyLines({ c, title, subtitle, rows, many, ticked, onTick, unit, cell, head, dash, total, onView }: {
  c: Common; title: string; subtitle: string[]; rows: Series[]; many: ReturnType<typeof chartedRows>; ticked: string[] | null
  onTick: (t: string[]) => void; unit: ReturnType<typeof unitFor>; cell: (v: number | null) => string; head: string; dash: string
  total?: Series; onView: (v: View | null) => void
}) {
  const line = (s: Series, color: string) => ({
    name: s.name, color, values: s.values.map((v, i) => ({ year: c.years[i], value: v === null ? null : v / unit.div, text: cell(v) })),
  })
  const lines = [
    ...many.slots.flatMap((s, i) => (s ? [line(s, SERIES[i])] : [])),
    ...(many.other ? [line(many.other, OTHER)] : []),
  ]
  const colourOf = (name: string) => { const i = many.slots.findIndex(s => s?.name === name); return i >= 0 ? SERIES[i] : null }
  const full = many.slots.filter(Boolean).length >= MAX_LINES
  return (
    <>
      <Lines title={title} subtitle={subtitle} lines={lines} unit={unitWords(unit)} onView={onView} />
      {many.many && (
        <>
          <p className="sub manynote">
            {ticked === null
              ? 'Too many items to read in one chart. It shows the five largest, and adds up the rest as Other. Tick rows in the table to choose others.'
              : 'Other adds up the rows not ticked.'}
            {dash && ` ${dash}`}
          </p>
          <div className="hscroll">
            <table className="fig ticks">
              <thead><tr><th className="tick"><span className="sr">Charted</span></th><th>{head}</th>{c.years.map(y => <th key={y} className="n">{y}</th>)}</tr></thead>
              <tbody>
                {rows.map(r => {
                  const colour = colourOf(r.name), off = !colour && full
                  return (
                    <tr key={r.name}>
                      <td className="tick">
                        <input type="checkbox" checked={!!colour} disabled={off} aria-label={`Chart ${r.name}`}
                          title={off ? `Up to ${MAX_LINES} rows can be charted. Untick one first.` : undefined}
                          onChange={() => onTick(tickRow(rows, ticked, r.name))} />
                        {colour && <span className="swatch" style={{ background: colour }} aria-hidden="true" />}
                      </td>
                      <th>{r.name}</th>
                      {r.values.map((v, i) => <td key={i} className="n">{cell(v)}</td>)}
                    </tr>
                  )
                })}
              </tbody>
              {(many.other || total) && (
                <tfoot>
                  {many.other && (
                    <tr className="other">
                      <td className="tick"><span className="swatch" style={{ background: OTHER }} aria-hidden="true" /></td>
                      <th>{many.other.name}, the rows not charted</th>
                      {many.other.values.map((v, i) => <td key={i} className="n">{cell(v)}</td>)}
                    </tr>
                  )}
                  {total && <tr><td className="tick" /><th>Total</th>{total.values.map((v, i) => <td key={i} className="n">{cell(v)}</td>)}</tr>}
                </tfoot>
              )}
            </table>
          </div>
        </>
      )}
    </>
  )
}

/**
 * Trends under a lens that places programs by code: the selection's groups year by year.
 * Charts go down to the last level matched by a code (programs); below it, a table. More than six lines: the five
 * largest, or the rows ticked, and Other.
 * As published, each year is under its own placement; restated, under the last year's placement of each code.
 */
type FootBase = Pick<Foot, 'c' | 'groupings' | 'fileName' | 'onCite'>

function LensTrend({ c, ds, lens, path, measure, rootName, scale, chart, ticked, onTick, foot }: {
  c: Common; ds: YearData[]; lens: Lens; path: string[]; measure: Measure; rootName: string; scale: Scale; chart: boolean
  ticked: string[] | null; onTick: (t: string[]) => void; foot: FootBase
}) {
  const [view, setView] = useState<View | null>(null)
  const info = LENS_INFO[lens], R = info.restatedOf ? info.def.restated : undefined
  const { level, total, parts } = labelTrend(ds, lens, path, measure)
  const sc = (s: Series) => ({ name: s.name, values: s.values.map((v, i) => (v === null ? null : v * factor(c, c.years[i], scale))) })
  const col = level ?? 'org_group'
  const sum = sc(total), rows = parts.map(s => ({ ...sc(s), name: display(col, s.name) }))
  const max = Math.max(0, ...[sum, ...rows].flatMap(r => r.values.map(v => Math.abs(v ?? 0))))
  const unit = unitFor(max)
  const cell = (v: number | null) => (v === null ? '–' : money(v, unit))
  const words = scaleWords(c, scale)
  const levelName = level ? LEVEL_NAMES[level] ?? level : ''
  const name = pathName(lens, path, rootName)
  const title = `${name}: ${MEASURE_NAMES[measure].replace(/ \(.*\)$/, '').toLowerCase()}${level ? `, by ${levelName}` : ''}, ${span(c)}`
  const how = R
    ? `In the ${R.year} structure: each year's figures under the ${R.year} placement of their program's code.`
    : `As published: each year's figures under that year's own placement.`
  const sub = `Approved budgets, ${words}. ${how}`
  // 038-5: dashes explained, in both ways of placing the years, where there are any
  const dash = rows.some(r => r.values.includes(null))
    ? R ? `A dash means that no program placed there in the ${R.year} structure had a budget that year.` : `A dash means the ${levelName || 'group'} wasn't there that year.`
    : ''
  // Charted wherever the rows are matched across years by a code: the looked-up levels and the programs (cbrief-039, item 5)
  const byCode = !!level && LEVELS[lens].indexOf(level) <= info.lookups
  const charted = chart && byCode
  const many = charted ? chartedRows(rows, ticked) : null
  return (
    <section className="panel">
      {!charted && <div className="ptitle"><h2>{title}</h2><p className="sub">{sub}{dash && ` ${dash}`}</p></div>}
      {chart && level && !charted && <p className="reason">{BY_NAME.programs}</p>}
      {many && (
        <ManyLines c={c} title={title} subtitle={[sub + (dash && !many.many ? ` ${dash}` : ''), 'Source: Budgetpedia Toronto, from City of Toronto budgets.']}
          rows={rows} many={many} ticked={ticked} onTick={onTick} unit={unit} cell={cell} head={cap(levelName)} dash={dash} total={{ ...sum, name: 'Total' }}
          onView={setView} />
      )}
      {!charted && (
        <div className="hscroll">
          <table className="fig">
            <thead><tr><th>{level ? cap(levelName) : ''}</th>{c.years.map(y => <th key={y} className="n">{y}</th>)}</tr></thead>
            <tbody>
              {level && rows.map(r => (
                <tr key={r.name}><th>{r.name}</th>{r.values.map((v, i) => <td key={i} className="n">{cell(v)}</td>)}</tr>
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
                “{R.missing}”: {R.gone.map(g => `${g.names.map(n => `“${n}”`).join(', ')} (${g.years.join(', ')})`).join('; ')}.{' '}
                {R.gone.length === 1 ? 'This unit has' : 'These units have'} no place in the {R.year} structure.
              </li>
            )}
          </>
        ) : (
          <li>
            Each year is grouped as that year's summary table of net expenditures groups it. An asterisk in the list marks a placement with a note.
            A few are placements of our own, and their notes say so.
          </li>
        )}
      </ul>
      <TrendFoot {...foot} title={title} sub={sub} dash={dash} head={level ? cap(levelName) : ''}
        rows={level ? rows : []} total={{ ...sum, name: 'Total' }}
        view={charted ? view : undefined} charted={many?.many ? chartedNames(many) : null} />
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
        sub={`Approved budgets, ${scaleWords(c, scale)}. As each year's detailed budget labels it.`} dash="A dash means the label isn't in that year's budget." 
        rows={rows.map(r => ({ ...r, name: display(col, r.name) }))} total={{ ...sum, name: display(col, sum.name) }} />
    </>
  )
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const plural = (s: string) => (/y$/.test(s) ? s.slice(0, -1) + 'ies' : /s$/.test(s) ? s : s + 's')
