// Trends, 2019 to 2026: the statement's lines, or a selection's lines below them, followed by code where the level has one.

import { useEffect, useState } from 'react'
import type { Common, TrendNote, YearData } from './data'
import { filtered, loadYear } from './data'
import type { View } from 'vega'
import type { Citation, Lens, Measure, Scale, Series } from './model'
import {
  LENS_INFO, LEVEL_NAMES, MAX_LINES, MEASURE_NAMES, OTHER_NAME, cents, chartedRows, codeCol, codeTrend, factor, isTypeLens, listWords,
  money, pathName, retrieved, rowTrendSeries, scaleWords, tickRow, trendSeries, unitFor, yearsWords,
} from './model'
import { Lines, OTHER, SaveChart, SERIES } from './Chart'
import { CiteLine, download } from './Dialogs'
import { unitWords } from './Panel'
import { VERSION_WORDS } from './version'
import type { StaffFigures, StaffLine, StaffMeasure } from './staffing'
import { dollars, METHOD_WORDS, positions, STAFF_NAMES, STAFF_TERMS, staffPathOk, staffTrend, staffValues } from './staffing'

interface Props {
  c: Common
  year: number       // the year shown: a coded selection is the codes this year has under it
  lens: Lens
  path: string[]
  measure: Measure
  filter: string
  rootName: string   // the filter's name, or ''
  scale: Scale
  chart: boolean
  ticked: string[] | null    // trends with many rows: the rows charted (url.ts)
  onTick: (ticked: string[]) => void
  groupings: string      // "Groupings as of …", or '' when none are used
  fileName: string       // without the extension
  onCite: (c: Citation) => void
  staff: StaffMeasure | null           // a staffing measure, or null for amounts (cbrief-042)
  onStaff: (m: StaffMeasure | null) => void
}

/** What a trend's footer needs: the table as shown, in dollars (not rounded to the unit), and how to name it. */
interface Foot {
  c: Common
  title: string
  sub: string            // the sentences under the title
  dash?: string          // the sentence on dashes, shown on screen but left out of the citation (038-4)
  head: string           // the first column's heading
  charted?: string[] | null  // with many rows, the rows charted beside Other; null otherwise
  other?: string         // the name of the rest added up, when it isn't Other (model.ts, OTHER_NAME)
  rows: Series[]
  total?: Series
  view?: View | null     // the chart, when one is shown
  groupings: string
  fileName: string
  onCite: (c: Citation) => void
  staffing?: boolean     // the staffing measures: another source and citation (cbrief-042)
  extra?: string[]       // more comment lines at the end of the downloaded table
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
  const other = f.other ?? OTHER_NAME
  return f.charted.length ? ` Charted: ${listWords(f.charted)}, and ${other}, the rest added up.` : ` Charted: ${other}, all the rows added up.`
}

/** "Development Review (2019 to 2021)": the names a line has in the years whose budget names it otherwise. */
const publishedWords = (s: Series) => (s.published ?? []).map(p => `${p.name} (${yearsWords(p.years)})`).join('; ')

/** A line's name, with the names each year's budget publishes it under where they differ. */
function LineName({ s }: { s: Series }) {
  const w = publishedWords(s)
  return <>{s.name}{w && <span className="published">Published as {w}</span>}</>
}

function trendCitation(f: Foot): Citation {
  if (f.staffing) {
    return {
      text: `Budgetpedia Toronto, Henrik Bechmann, staffing measures from the City of Toronto's approved operating budgets, ${span(f.c)}. ` +
        `${f.title}. ${f.sub}${chartedWords(f)} From ${f.c.staffing.file} (${f.c.staffing.produced_on}), from the City's counts of positions and its detailed budgets.` +
        `${f.groupings ? ` ${f.groupings}.` : ''} ${VERSION_WORDS}.`,
      url: location.href,
      after: retrieved(),
    }
  }
  return {
    text: `Budgetpedia Toronto, Henrik Bechmann, pro forma normalized statements of the City of Toronto's approved operating budgets, ${span(f.c)}, ${revisions(f.c)}. ` +
      `${f.title}. ${f.sub}${chartedWords(f)} Statement base: ${f.c.statement_base}.${f.groupings ? ` ${f.groupings}.` : ''} ${VERSION_WORDS}.`,
    url: location.href,
    after: retrieved(),
  }
}

/** Download the table (years as columns, with the same comment line as the other downloads), Save the chart, Cite. */
function TrendFoot(f: Foot) {
  const csv = () => {
    const q = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v)
    // With many rows, a column says which ones are charted
    const mark = (s: Series, row: boolean) => (f.charted ? [row && f.charted.includes(s.name) ? 'yes' : ''] : [])
    // Where any line is published under other names, a last column gives them
    const pub = f.rows.some(r => r.published?.length)
    const names = (s: Series) => (pub ? [q(publishedWords(s))] : [])
    const line = (s: Series, row = true) => [q(s.name), ...s.values.map(v => (v === null ? '' : cents(v))), ...mark(s, row), ...names(s)].join(',')
    // In the file a missing year is a blank cell, not a dash
    const blank = f.dash ? ` ${f.dash.replace('A dash means', 'A blank cell means')}` : ''
    const source = f.staffing ? `Source: Budgetpedia Toronto, ${f.c.staffing.file} (${f.c.staffing.produced_on}).` : 'Source: Budgetpedia Toronto, from City of Toronto budgets.'
    return [
      q(`# ${f.title}. ${f.sub}${blank}${chartedWords(f)} ${source}${f.groupings ? ` ${f.groupings}.` : ''} ${VERSION_WORDS}. ${location.href}`),
      [q(f.head), ...f.c.years, ...(f.charted ? ['charted'] : []), ...(pub ? ['published names'] : [])].join(','),
      ...f.rows.map(r => line(r)),
      ...(f.total ? [line(f.total, false)] : []),
      ...(f.extra ?? []).map(x => q(`# ${x}`)),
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

/**
 * A trend: amounts, or where the selection is a whole program, a group of programs or the whole City, a choice of
 * staffing measures instead (cbrief-042).
 */
export function Trend(p: Props) {
  const { c, lens, path, filter, staff, onStaff } = p
  const ok = staffPathOk(lens, path)
  const ds = useYears(c, filter, ok && staff !== null)
  const choice = ok && (
    <div className="rhead">
      <Choice label="Chart" value={staff ? 'staff' : 'amounts'} onChange={v => onStaff(v === 'staff' ? staff ?? 'positions' : null)}
        options={[['amounts', 'Amounts'], ['staff', 'Staffing']]} />
      {staff && (
        <Choice label="Staffing" value={staff} onChange={onStaff}
          options={(Object.keys(STAFF_NAMES) as StaffMeasure[]).map(m => [m, STAFF_NAMES[m]])} />
      )}
    </div>
  )
  if (!ok || !staff) return <>{choice}<AmountsTrend {...p} /></>
  if (ds === 'failed') return <>{choice}<p className="loading">Could not load the years.</p></>
  if (!ds) return <>{choice}<p className="loading">Loading {span(c)}…</p></>
  return <>{choice}<StaffTrendView {...p} m={staff} ds={ds} /></>
}

/** A segmented choice, as in the settings bar. */
function Choice<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <div className="ctl seg" role="radiogroup" aria-label={label}>
      <span>{label}</span>
      <div>
        {options.map(([v, text]) => (
          <button key={v} role="radio" aria-checked={v === value} className={v === value ? 'on' : ''} onClick={() => onChange(v)}>{text}</button>
        ))}
      </div>
    </div>
  )
}

/**
 * Staffing measures over the years: operating positions, pay per position or support per position, for the
 * selection's programs or groups of programs, ranked by positions, by the rule of five; a group adds up first, then
 * divides. A count we estimated is marked * and explained.
 */
function StaffTrendView({ c, ds, year, lens, path, rootName, scale, chart, groupings, fileName, onCite, m }: Props & { m: StaffMeasure; ds: YearData[] }) {
  const [view, setView] = useState<View | null>(null)
  const t = staffTrend(c, ds, year, lens, path)
  // Lenses with an “In the 2026 structure” choice
  const R = LENS_INFO[lens]?.def.restated
  const many = t.parts.length > 1
  const name = pathName(lens, path, rootName)
  const title = `${name}: ${STAFF_NAMES[m].toLowerCase()}${many ? `, by ${t.levelName}` : ''}, ${span(c)}`
  const money = m !== 'positions'
  const fmt = money ? dollars : positions
  const sub = `Approved budgets: the positions they pay for, not actual staffing.${money ? ` Per position, ${scale.real ? `in ${c.base_year} dollars` : 'in dollars of each year'}. ${STAFF_TERMS}` : " A group adds up its programs' positions."}`
  const est = (f: StaffFigures) => f.n !== null && f.estimated.length > 0
  const vals = (l: StaffLine) => staffValues(c, l, m, scale)
  const cell = (l: StaffLine, i: number) => {
    const v = vals(l)[i], f = l.figs[i]
    return v === null ? '–' : <>{fmt(v)}{est(f) && <abbr className="est" title={estimateOf(f)}>*</abbr>}</>
  }
  const line = (l: StaffLine, color: string, rest = false) => ({
    name: l.name, color, rest,
    values: vals(l).map((v, i) => ({ year: c.years[i], value: v, text: v === null ? '–' : `${fmt(v)}${est(l.figs[i]) ? ' (count partly estimated)' : ''}` })),
  })
  // A part with no measure in any year, such as the corporate accounts, has no line; the table still lists it
  const lines = (many
    ? [...t.charted.map((l, i) => line(l, SERIES[i])), ...(t.rest ? [line(t.rest, OTHER, true)] : [])]
    : [line(t.total, SERIES[0])]).filter(l => l.values.some(v => v.value !== null))
  const anyValue = lines.length > 0
  const tags = m === 'positions' && t.total.figs.some(f => f.tags !== null)
  const dash = t.total.figs.some(f => f.n === null) || t.parts.some(l => l.figs.some(f => f.n === null))
    ? 'A dash means no measure that year: the reasons are in the notes.' : ''

  // The notes: estimated counts, programs left out, how a figure is given, and why nothing shows, each with its years
  const gather = (pick: (f: StaffFigures) => string[]) => {
    const by = new Map<string, number[]>()
    t.total.figs.forEach(f => pick(f).forEach(k => by.set(k, [...(by.get(k) ?? []), f.year])))
    return [...by].map(([text, years]) => ({ text, years }))
  }
  const estimated = gather(f => f.estimated.map(e => `${e.name}: ${e.note || METHOD_WORDS[e.method] || e.method}`))
  const left = gather(f => f.left.map(x => `${x.name}: ${x.reason}`))
  const how = gather(f => f.notes)
  const none = gather(f => (f.n === null && f.tags === null && f.none ? [f.none] : []))
  const tagNote = tags ? 'Parking tag operations (Non-Program Expenditures) have positions but no figures per position, so they are left out of the totals and shown on a line of their own.' : ''
  const notes = codeNotes(c, lens, path, t.codes)
  const extra = [
    ...(tags ? [`Plus parking tag operations, which have no measure: ${t.total.figs.map(f => `${f.year} ${f.tags ?? '–'}`).join('; ')}`] : []),
    ...estimated.map(e => `Estimated count, ${yearsWords(e.years)}: ${e.text}`),
    ...left.map(e => `Left out of both the positions and the dollars, ${yearsWords(e.years)}: ${e.text}`),
    ...how.map(e => `${yearsWords(e.years)}: ${e.text}`),
  ]
  const head = many ? cap(t.levelName) : ''
  const series = (l: StaffLine): Series => ({ name: l.name, values: vals(l) })
  const charted = many && t.rest ? t.charted.map(l => l.name) : null
  return (
    <section className="panel">
      {(!chart || !anyValue) && <div className="ptitle"><h2>{title}</h2><p className="sub">{sub}{dash && ` ${dash}`}</p></div>}
      {chart && anyValue && (
        <Lines title={title} subtitle={[sub, `Source: Budgetpedia Toronto, ${c.staffing.file}.`]} lines={lines}
          unit={money ? 'Dollars per position' : 'Operating positions'} onView={setView} />
      )}
      {chart && t.rest && (
        <p className="sub manynote">Too many items to read in one chart. It shows the five with the most positions in any year, and {t.rest.name.toLowerCase()} added up first, then divided.</p>
      )}
      <div className="hscroll">
        <table className="fig">
          <thead><tr><th>{head}</th>{c.years.map(y => <th key={y} className="n">{y}</th>)}</tr></thead>
          <tbody>
            {many && t.parts.map(l => <tr key={l.name}><th>{l.name}</th>{c.years.map((_y, i) => <td key={i} className="n">{cell(l, i)}</td>)}</tr>)}
          </tbody>
          <tfoot>
            <tr><th>{many ? 'Total' : name}</th>{c.years.map((_y, i) => <td key={i} className="n">{cell(t.total, i)}</td>)}</tr>
            {tags && (
              <tr className="other"><th>Plus parking tag operations, which have no measure</th>
                {t.total.figs.map((f, i) => <td key={i} className="n">{f.tags === null ? '–' : positions(f.tags)}</td>)}</tr>
            )}
          </tfoot>
        </table>
      </div>
      <ul className="notes">
        {estimated.length > 0 && <li>* Estimated counts: {estimated.map(e => `${e.text} (${yearsWords(e.years)})`).join(' ')}</li>}
        {left.length > 0 && <li>Left out of both the positions and the dollars, with no measure: {left.map(e => `${e.text} (${yearsWords(e.years)})`).join(' ')}</li>}
        {how.map(e => <li key={e.text}><strong>{yearsWords(e.years)}:</strong> {e.text}</li>)}
        {none.map(e => <li key={e.text}><strong>No staffing measure, {yearsWords(e.years)}:</strong> {e.text}</li>)}
        {tagNote && <li>{tagNote}</li>}
        {money && scale.per100k && <li>Per 100,000 population doesn't apply to figures per position.</li>}
      </ul>
      <YearNotes c={c} notes={notes} />
      {(notes.length > 0 || R) && (
        <ul className="notes">
          {notes.length > 0 && <li>Staff counts follow each program's code. Where a note above says that services moved between units, their positions moved with them.</li>}
          {R && <li>Staff counts are by program, so “As published” and “In the {R.year} structure” give the same line for each program; a group's line changes only where a program moved between groups.</li>}
        </ul>
      )}
      <TrendFoot c={c} groupings={groupings} fileName={`${fileName}-staffing-${m}`} onCite={onCite} staffing extra={extra}
        title={title} sub={sub} dash={dash} head={head} rows={many ? t.parts.map(series) : []} total={{ ...series(t.total), name: many ? 'Total' : name }}
        view={chart && anyValue ? view : undefined} charted={charted} other={t.rest?.name} />
    </section>
  )
}

/** Why a figure is marked: each program estimated and how. */
function estimateOf(f: StaffFigures): string {
  return f.estimated.map(e => `${e.name}, ${positions(e.n)} positions: ${e.note || METHOD_WORDS[e.method] || e.method}`).join(' ')
}

function AmountsTrend({ c, year, lens, path, measure, filter, rootName, scale, chart, ticked, onTick, groupings, fileName, onCite }: Props) {
  // The statement's lines: for the City as a whole and for each type, under the type lens. Everything else follows codes.
  const statement = isTypeLens(lens) && path.length < 2
  const ds = useYears(c, filter, !statement || !!filter)
  const [view, setView] = useState<View | null>(null)
  const foot = { c, groupings, fileName, onCite }
  if (ds === 'failed') return <p className="loading">Could not load the years.</p>
  if (!statement) {
    if (!ds) return <p className="loading">Loading {span(c)}…</p>
    return <CodeTrend c={c} ds={ds} year={year} lens={lens} path={path} measure={measure} rootName={rootName} scale={scale} chart={chart}
      ticked={ticked} onTick={onTick} foot={foot} />
  }
  if (filter && !ds) return <p className="loading">Loading {span(c)}…</p>
  const series = filter && ds ? rowTrendSeries(ds, path) : trendSeries(c, path).series
  const scaled = series.map(s => ({ name: s.name, values: s.values.map((v, i) => (v === null ? null : v * factor(c, c.years[i], scale))) }))
  const max = Math.max(0, ...scaled.flatMap(s => s.values.map(v => Math.abs(v ?? 0))))
  const unit = unitFor(max)
  const words = scaleWords(c, scale)
  const root = rootName || 'City of Toronto'
  const name = pathName(lens, path, rootName)
  const title = `${name === root ? `${root}: revenues, expenses and operating surplus` : name}, ${span(c)}`
  // A note shows with the lines it names. A note on codes only shows below the statement's lines.
  const notes = byYear(c.trend_notes.filter(n => n.lines.some(l => series.some(s => s.name === l))))
  const surplus = series.some(s => s.name === 'Operating surplus') ? ' The operating surplus is outside revenues less outside expenses.' : ''
  const sub = `Approved budgets, ${words}.${surplus}`
  // 038-5: dashes explained where there are any
  const dash = scaled.some(s => s.values.includes(null)) ? "A dash means the line isn't in that year's statement." : ''
  const cell = (v: number | null) => (v === null ? '–' : money(v, unit))
  const many = chart ? chartedRows(scaled, ticked) : null
  return (
    <section className="panel">
      {!chart && <div className="ptitle">
        <h2>{title}</h2>
        <p className="sub">{sub}{dash && ` ${dash}`}</p>
      </div>}
      {many && (
        <ManyLines c={c} title={title} subtitle={[sub + (dash && !many.many ? ` ${dash}` : ''), 'Source: Budgetpedia Toronto, from City of Toronto budgets.']}
          rows={scaled} many={many} ticked={ticked} onTick={onTick} unit={unit} cell={cell} head="Statement line" dash={dash} onView={setView} />
      )}
      {!chart && (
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
      <TrendFoot {...foot} title={title} sub={sub} dash={dash} head="Statement line" rows={scaled} view={chart ? view : undefined}
        charted={many?.many ? chartedNames(many) : null} other={many?.other?.name} />
    </section>
  )
}

/** The notes on years that can't be compared simply (mappings/trend-notes.csv), with a link to their source. */
function YearNotes({ c, notes }: { c: Common; notes: TrendNote[] }) {
  if (!notes.length) return null
  return (
    <ul className="notes">
      {notes.map(n => {
        const y = /(\d{4})-budget-restated/.exec(n.source)?.[1], link = y ? c.links[y]?.explanation : undefined
        // A break falls between two years; a period keeps its years (cbrief-039 review, follow-up 7)
        const when = n.kind === 'break' ? `Between ${n.years[0]} and ${n.years[1]}` : n.years.join(', ')
        return <li key={n.id}><strong>{when}:</strong> {n.text} {link && <span className="soft">Source: <a href={link}>the {y} explanation page</a>.</span>}</li>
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
    ...(many.other ? [{ ...line(many.other, OTHER), rest: true }] : []),
  ]
  const colourOf = (name: string) => { const i = many.slots.findIndex(s => s?.name === name); return i >= 0 ? SERIES[i] : null }
  const full = many.slots.filter(Boolean).length >= MAX_LINES
  const other = many.other?.name ?? OTHER_NAME
  return (
    <>
      <Lines title={title} subtitle={subtitle} lines={lines} unit={unitWords(unit)} onView={onView} />
      {many.many && (
        <>
          <p className="sub manynote">
            {ticked === null
              ? <>Too many items to read in one chart. It shows the five largest in any year shown, and adds up the rest as {other}.<span className="noprint"> Tick rows in the table to choose others.</span></>
              : `${other} adds up the rows not ticked.`}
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
                      <th><LineName s={r} /></th>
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
                      <th>{many.other.name === OTHER_NAME ? 'Other, the rows not charted' : many.other.name}</th>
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

type FootBase = Pick<Foot, 'c' | 'groupings' | 'fileName' | 'onCite'>

/**
 * The notes on a trend below the statement's lines: those on the statement line selected (type lens), and those on the
 * codes of the selection or of its lines. A note on codes that repeats a statement note also shown (its id ends
 * "-codes") is left out.
 */
function codeNotes(c: Common, lens: Lens, path: string[], codes: string[]): TrendNote[] {
  const line = isTypeLens(lens) ? path[1] : undefined
  const has = new Set(codes)
  const shown = c.trend_notes.filter(n => (line !== undefined && (n.lines.includes(line) || n.below.includes(line))) || (n.codes ?? []).some(k => has.has(k)))
  const ids = new Set(shown.map(n => n.id))
  return byYear(shown.filter(n => !(n.id.endsWith('-codes') && ids.has(n.id.replace(/-codes$/, '')))))
}

/** Notes in the order of their years, earliest first, whatever their kind or file row (cbrief-041, item 7). */
const byYear = (ns: TrendNote[]) => [...ns].sort((a, b) => a.years[0] - b.years[0] || (a.years[1] ?? a.years[0]) - (b.years[1] ?? b.years[0]))

/**
 * Trends below the statement's lines, and under the lenses that don't start with them: the selection's lines year by
 * year. A coded level is charted, a line for each code, and so are the levels a lens places by program code: up to six
 * lines, or the five largest, or the rows ticked, and Other. Activities and commitment items aren't matched across
 * years, so they are a table. Under the Organization lens as published, each year is under its own placement;
 * restated, under the last year's placement of each code.
 */
function CodeTrend({ c, ds, year, lens, path, measure, rootName, scale, chart, ticked, onTick, foot }: {
  c: Common; ds: YearData[]; year: number; lens: Lens; path: string[]; measure: Measure; rootName: string; scale: Scale; chart: boolean
  ticked: string[] | null; onTick: (t: string[]) => void; foot: FootBase
}) {
  const [view, setView] = useState<View | null>(null)
  const info = LENS_INFO[lens], R = info?.restatedOf ? info.def.restated : undefined
  const t = codeTrend(c, ds, year, lens, path, measure)
  const level = t.level
  const sc = (s: Series): Series => ({ ...s, values: s.values.map((v, i) => (v === null ? null : v * factor(c, c.years[i], scale))) })
  const sum = { ...sc(t.total), name: 'Total' }, rows = t.parts.map(sc)
  const max = Math.max(0, ...[sum, ...rows].flatMap(r => r.values.map(v => Math.abs(v ?? 0))))
  const unit = unitFor(max)
  const cell = (v: number | null) => (v === null ? '–' : money(v, unit))
  const words = scaleWords(c, scale)
  const levelName = level ? LEVEL_NAMES[level] ?? level : ''
  const name = pathName(lens, t.named, rootName)
  // Under the type lens the selection already names the measure: Expenses › …
  const what = isTypeLens(lens) ? '' : `: ${MEASURE_NAMES[measure].replace(/ \(.*\)$/, '').toLowerCase()}`
  const title = `${name}${what}${level ? `, by ${levelName}` : ''}, ${span(c)}`
  const coded = !!codeCol(level)
  // A lens with groupings places each service code the same way in every year: as published and restated are the same (cbrief-043, item 7)
  const grouped = !!info?.def.grouping
  const how = !info?.lookups ? ''
    : grouped ? ` Each service is in the same place in every year, so there is no choice of structure here.`
    : R ? ` In the ${R.year} structure: each year's figures under the ${R.year} placement of their program's code.` : ` As published: each year's figures under that year's own placement.`
  const follow = coded ? ` Each ${levelName} is one line for all years, under its latest name.` : level && !t.charted ? " As each year's detailed budget labels it." : ''
  const sub = `Approved budgets, ${words}.${how}${follow}`
  // 038-5: dashes explained where there are any
  const dash = !rows.some(r => r.values.includes(null)) ? ''
    : R && !coded ? `A dash means that no program placed there in the ${R.year} structure had a budget that year.`
    : t.charted ? `A dash means the ${levelName} isn't in that year's budget.`
    : `A dash means the label isn't in that year's budget: the amount may be under another name, and the list of ${plural(levelName)} changes too.`
  const charted = chart && t.charted
  const many = charted ? chartedRows(rows, ticked) : null
  const notes = codeNotes(c, lens, path, t.codes)
  const head = level ? cap(levelName) : ''
  const renamed = rows.filter(r => r.published?.length)
  return (
    <section className="panel">
      {!charted && <div className="ptitle"><h2>{title}</h2><p className="sub">{sub}{dash && ` ${dash}`}</p></div>}
      {chart && t.reason && <p className="reason">{t.reason}</p>}
      {many && (
        <ManyLines c={c} title={title} subtitle={[sub + (dash && !many.many ? ` ${dash}` : ''), 'Source: Budgetpedia Toronto, from City of Toronto budgets.']}
          rows={rows} many={many} ticked={ticked} onTick={onTick} unit={unit} cell={cell} head={head} dash={dash} total={sum}
          onView={setView} />
      )}
      {many && !many.many && renamed.length > 0 && (
        <ul className="notes">{renamed.map(r => <li key={r.name}>{r.name}: published as {publishedWords(r)}.</li>)}</ul>
      )}
      {!charted && (
        <div className="hscroll">
          <table className="fig">
            <thead><tr><th>{head}</th>{c.years.map(y => <th key={y} className="n">{y}</th>)}</tr></thead>
            <tbody>
              {level && rows.map(r => (
                <tr key={r.name}><th><LineName s={r} /></th>{r.values.map((v, i) => <td key={i} className="n">{cell(v)}</td>)}</tr>
              ))}
            </tbody>
            <tfoot>
              <tr><th>Total</th>{sum.values.map((v, i) => <td key={i} className="n">{cell(v)}</td>)}</tr>
            </tfoot>
          </table>
        </div>
      )}
      <YearNotes c={c} notes={notes} />
      {info?.lookups ? (
        <ul className="notes">
          {grouped ? (
            <li>
              {info.def.grouping_label}: each service is placed by its code, the same way in every year. An earlier year's service sits with the
              service that took its place, or in a place of our own. An asterisk in the list marks a placement of our own, and its note gives the reason.
            </li>
          ) : R ? (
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
      ) : null}
      <TrendFoot {...foot} title={title} sub={sub} dash={dash} head={head}
        rows={level ? rows : []} total={sum}
        view={charted ? view : undefined} charted={many?.many ? chartedNames(many) : null} other={many?.other?.name} />
    </section>
  )
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const plural = (s: string) => (/y$/.test(s) ? s.slice(0, -1) + 'ies' : /s$/.test(s) ? s : s + 's')
