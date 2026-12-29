// Trends, 2019 to 2026: the statement's lines, or a selection's lines below them, followed by code where the level has one.

import { useEffect, useMemo, useState } from 'react'
import { Away } from './Away'
import { BreakDown, YearsSeg } from './BreakDown'
import { breakableName } from './breakable'
import type { Col, Common, Move, TrendNote, YearData } from './data'
import { filtered, loadYear } from './data'
import type { View } from 'vega'
import type { Citation, Lens, Measure, Moved, Open, Scale, Series, Step } from './model'
import type { Flow } from './allmoney'
import { flowNotes, flowTrend, noteFor, PART_FROM, PARTS } from './allmoney'
import { BarsSeg, Columns, FlowGap, flowLine, Legend, WORKED_OUT } from './Money'
import {
  FLOW_NAMES, LENS_INFO, LEVEL_NAMES, MAX_LINES, LENSES, MEASURE_NAMES, NET_NOTE, OTHER_NAME, PARTS_OF_ITS_OWN, atOrAboveProgram, baseOf, cents, chartedRows, codeCol, effectiveMeasure, factor, filterOverlapNote, holderWords, isTypeLens, listWords,
  money, movedPointer, noteHolds, pathName, pathNames, pct, placedBy, publishedLens, publishedWords, retrieved, rowTrendSeries, scaleWords, select, selectionWords, shortName, tickRow, trendBy, trendOff, trendSeries, unitFor, yearsWords,
} from './model'
import { Lines, OTHER, SaveChart, SERIES } from './Chart'
import { CiteLine, download } from './Dialogs'
import { unitWords } from './Panel'
import { PHONE } from './phone'
import type { MoveView } from './moves'
import { MOVE_ID, moveNotes, MOVES_OPEN, movesCited, movesOf, movesSummary, tellers, unitsShown } from './moves'
import { VERSION_WORDS } from './version'
import { Seg } from './Seg'
import { StaffGap } from './Staff'
import type { TrailProps } from './Head'
import { Trail } from './Head'
import type { StaffChoice, StaffFigures, StaffLine, StaffMeasure, StaffTrend } from './staffing'
import {
  METHOD_WORDS, partPrograms, positions, positionsText, reasonsByYears, scaledPositions, STAFF_AVERAGES, STAFF_BY_FUNCTIONS, STAFF_BY_INPUTS, STAFF_CHARTED, STAFF_NO_PARTS, STAFF_OWN_LENS, STAFF_NAMES, STAFF_TERMS, STAFF_TOTAL_TERMS, STAFF_TREND_GAPS, staffIndex, staffNoteFor, staffName, staffText, staffTrend, staffValues,
} from './staffing'

interface Props {
  c: Common
  year: number       // the year shown: a coded selection is the codes this year has under it
  lens: Lens
  path: string[]
  drill: Step[]      // the steps inside the selection that the year shown has (cbrief-069)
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
  staff: StaffChoice | null            // the staffing measure charted, or all three; null for amounts (cbrief-045)
  staffGap: string                     // staffing is chosen, and the selection has none in any year: why
  onStaff: (m: StaffChoice) => void
  by: Lens                             // the lens that gives the lines: lens itself, or another (cbrief-065)
  onBy: (lens: Lens) => void
  keptBy: (base: Lens) => Lens         // the grouping that a lens's button brings back
  restate: boolean                     // a lens's structure of its last year, on either side
  onRestate: (v: boolean) => void
  flow: Flow | null                    // one of the two measures of all the money (cbrief-055)
  flowGap: string                      // it is chosen, and the selection can't have it: why
  percent: boolean                     // its columns as percents of each year's total
  onPercent: (v: boolean) => void
  onOpen: (open: Open) => void         // a line's name was clicked: select it on the left (cbrief-061), or step inside it (cbrief-069)
  trail: TrailProps                    // the breadcrumb: the way back up (Henrik, 2026-12-28)
}

/** What a trend's footer needs: the table as shown, in dollars (not rounded to the unit), and how to name it. */
interface Foot {
  c: Common
  title: string
  sub: string            // the sentences under the title
  dash?: string          // the sentence on dashes, shown on screen but left out of the citation (038-4)
  head: string           // the first column's heading
  charted?: string[] | null  // with many rows, the rows charted beside Other; null otherwise
  rest?: Series          // the rest added up, as a row of its own before the total (cbrief-058, part 10)
  other?: string         // the name of the rest added up, when it isn't Other (model.ts, OTHER_NAME)
  rows: Series[]
  total?: Series
  view?: View | null     // the chart, when one is shown
  groupings: string
  fileName: string
  onCite: (c: Citation) => void
  staffing?: boolean     // the staffing measures: another source and citation (cbrief-042)
  index?: Series[]       // the rows of an index, after the real figures, in the downloaded table
  extra?: string[]       // more comment lines at the end of the downloaded table
  moved?: string[]       // where the selection itself is a program or a service that moved: the notes, for the citation (cbrief-058)
  shares?: boolean       // the rows are shown as shares of each year's total, so the file has them so too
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

/** A line's name, with the names each year's budget publishes it under where they differ. */
function LineName({ s, onOpen }: { s: Series; onOpen?: () => void }) {
  const w = publishedWords(s.published)
  return <><RowName name={s.name} onOpen={onOpen} />{w && <span className="published">Published as {w}</span>}</>
}

/** Below the title or the chart, on the page only: how to see the years that the trend leaves out, where its unit moved (cbrief-071). */
function MovedPointer({ shown, moved }: { shown: Lens[]; moved: Moved | null }) {
  const words = movedPointer(shown, moved)
  return words ? <p className="sub manynote noprint">{words}</p> : null
}

/** The names' column is narrow on a phone, so long words can be divided there. */
const onPhone = (name: string) => (PHONE ? breakableName(name) : name)

/** A row's name: a button where the row can be looked inside (cbrief-061). */
function RowName({ name, onOpen }: { name: string; onOpen?: () => void }) {
  return onOpen ? <button type="button" className="rowbtn" onClick={onOpen}>{onPhone(name)}</button> : <>{onPhone(name)}</>
}

interface YearRow {
  key: string
  name: React.ReactNode
  /** One for each year, and one more where the table has a last column of its own. */
  cells: React.ReactNode[]
  /** The colour of the row's line, where the chart above draws it. */
  dot?: string | null
  /** The box that charts the row, where the table has them; the dot is then beside the box, not the name. */
  tick?: React.ReactNode
  other?: boolean      // the rows not charted, added up: in a softer colour
}

/**
 * The table of a trend: a row for each line, a column for each year (cbrief-059). Every trend has it, below its chart where
 * there is one, so the exact figures are always on the page. On a phone it scrolls sideways in a frame of its own,
 * with the names staying in view (index.css).
 */
function YearTable({ c, head, rows, foot = [], ticks = false, last, opens }: {
  c: Common; head: string; rows: YearRow[]; foot?: YearRow[]; ticks?: boolean; last?: string
  /** Some of its names open: in the table alone, or in the chart above it too. */
  opens?: 'table' | 'both'
}) {
  const dot = (color: string) => <span className="swatch" style={{ background: color }} aria-hidden="true" />
  // Where some rows have a line, the names of the others line up with theirs
  const dotted = !ticks && rows.some(r => r.dot)
  const row = (r: YearRow, inBody: boolean) => {
    const name = typeof r.name === 'string' ? onPhone(r.name) : r.name
    const beside = !ticks && (r.dot || (dotted && inBody))
    return (
      <tr key={r.key} className={r.other ? 'other' : undefined}>
        {ticks && <td className="tick">{r.tick}{r.dot && dot(r.dot)}</td>}
        <th><span className={'rowname' + (beside ? ' dotted' : '')}>{beside ? <>{dot(r.dot ?? 'transparent')}<span>{name}</span></> : name}</span></th>
        {r.cells.map((x, i) => <td key={i} className="n">{x}</td>)}
      </tr>
    )
  }
  const hint = PHONE ? `Tap a name in the table to look inside it${opens === 'both' ? ', or in the chart to highlight its line' : ''}.` : `Click a name${opens === 'both' ? ', in the chart or the table,' : ''} to look inside it.`
  return (
    <>
    {opens && <p className="sub manynote noprint">{hint}</p>}
    <div className="hscroll">
      <table className={'fig years' + (ticks ? ' ticks' : '')}>
        <thead>
          <tr>
            {ticks && <th className="tick"><span className="sr">Charted</span></th>}
            <th><span className="rowname">{head}</span></th>
            {c.years.map(y => <th key={y} className="n">{y}</th>)}
            {last && <th className="n">{last}</th>}
          </tr>
        </thead>
        <tbody>{rows.map(r => row(r, true))}</tbody>
        {foot.length > 0 && <tfoot>{foot.map(r => row(r, false))}</tfoot>}
      </table>
    </div>
    </>
  )
}

function trendCitation(f: Foot): Citation {
  const moved = f.moved?.length ? ` ${f.moved.join(' ')}` : ''
  if (f.staffing) {
    return {
      text: `Budgetpedia Toronto, Henrik Bechmann, staffing measures from the City of Toronto's approved operating budgets, ${span(f.c)}. ` +
        `${f.title}. ${f.sub}${chartedWords(f)} From ${f.c.staffing.file} (${f.c.staffing.produced_on}), from the City's counts of positions and its detailed budgets.${moved}` +
        `${f.groupings ? ` ${f.groupings}.` : ''} ${VERSION_WORDS}.`,
      url: location.href,
      after: retrieved(),
      revision: false,
    }
  }
  return {
    text: `Budgetpedia Toronto, Henrik Bechmann, pro forma normalized statements of the City of Toronto's approved operating budgets, ${span(f.c)}, ${revisions(f.c)}. ` +
      `${f.title}. ${f.sub}${chartedWords(f)} Statement base: ${f.c.statement_base}.${moved}${f.groupings ? ` ${f.groupings}.` : ''} ${VERSION_WORDS}.`,
    url: location.href,
    after: retrieved(),
    revision: true,
  }
}

/** Download the table (years as columns, with the same comment line as the other downloads), Save the chart, Cite. */
function TrendFoot(f: Foot) {
  const csv = () => {
    const q = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v)
    // With many rows, a column says which ones are charted
    const mark = (s: Series, row: boolean, rest: boolean) => (f.charted ? [rest || row && f.charted.includes(s.name) ? 'yes' : ''] : [])
    // Where any line is published under other names, a last column gives them
    const pub = f.rows.some(r => r.published?.length)
    const names = (s: Series) => (pub ? [q(publishedWords(s.published))] : [])
    // Shown as shares of each year's total: the rows are shares in the file too, and the total stays in dollars
    const val = (v: number, i: number, row: boolean) => (f.shares && row ? (f.total?.values[i] ? (v / f.total.values[i]!).toFixed(6) : '') : cents(v))
    const line = (s: Series, row = true, rest = false) => [q(s.name), ...s.values.map((v, i) => (v === null ? '' : val(v, i, row))), ...mark(s, row, rest), ...names(s)].join(',')
    // In the file a missing year is a blank cell, not a dash
    const blank = f.dash ? ` ${f.dash.replace('A dash means', 'A blank cell means')}` : ''
    const source = f.staffing ? `Source: Budgetpedia Toronto, ${f.c.staffing.file} (${f.c.staffing.produced_on}).` : 'Source: Budgetpedia Toronto, from City of Toronto budgets.'
    return [
      q(`# ${f.title}. ${f.sub}${blank}${chartedWords(f)} ${source}${f.groupings ? ` ${f.groupings}.` : ''} ${VERSION_WORDS}. ${location.href}`),
      [q(f.head), ...f.c.years, ...(f.charted ? ['charted'] : []), ...(pub ? ['published names'] : [])].join(','),
      ...f.rows.map(r => line(r)),
      ...(f.rest ? [line(f.rest, false, true)] : []),
      ...(f.total ? [line(f.total, false)] : []),
      ...(f.index ?? []).map(r => line(r)),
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
 * A trend's heading (shortName). Under the inputs lens, a name below Expenses or Revenues says which it is: "Grants: revenues".
 * steps: the names of the steps inside the selection.
 */
function headName(lens: Lens, path: string[], rootName: string, steps: string[]): { short: string; within: string[] } {
  const names = pathNames(lens, path, rootName), { short, within } = shortName([...names, ...steps])
  return { short: isTypeLens(lens) && path.length > 0 && path.length + steps.length > 1 ? `${short}: ${names[rootName ? 1 : 0].toLowerCase()}` : short, within }
}

/** A trend's selection in full, with the steps inside it. */
const fullName = (lens: Lens, path: string[], rootName: string, steps: string[]) => [pathName(lens, path, rootName), ...steps].join(' › ')

/**
 * A trend: amounts, or with Figures: Staffing, a staffing measure of a whole program, a group of programs or the whole
 * City, or all three measures as an index. The settings bar holds the choice (cbrief-045).
 */
export function Trend(p: Props) {
  const { c, year, lens, path, drill, measure, filter, staff, staffGap, onStaff } = p
  const ds = useYears(c, filter, staff !== null)
  if (!staff) return p.flow ? <FlowTrend {...p} flow={p.flow} /> : <AmountsTrend {...p} />
  const t = ds && ds !== 'failed' && !staffGap ? staffTrend(c, ds, year, lens, path, measure, drill) : null
  return (
    <>
      {/* A staffing trend has only the selection's own lens */}
      <BreakDown lens={publishedLens(lens)} onLens={p.onBy} kept={p.keptBy} off={staffGap ? STAFF_NO_PARTS : undefined} groupingOff={STAFF_OWN_LENS}
        reasons={Object.fromEntries(LENSES.map(l => [l.id, isTypeLens(l.id) ? `${STAFF_BY_INPUTS}.` : STAFF_OWN_LENS]))}>
        <Seg label="Staffing" value={staff} onChange={onStaff} options={[...STAFF_CHARTED.map((m): [StaffChoice, string] => [m, STAFF_NAMES[m]]), ['all', 'All three']]} />
      </BreakDown>
      {staffGap ? <StaffGap why={staffGap} trail={p.trail} />
        : ds === 'failed' ? <p className="loading">Could not load the years.</p>
        : !t ? <p className="loading">Loading {span(c)}…</p>
        : staff === 'all' ? <StaffIndexView {...p} t={t} /> : <StaffTrendView {...p} m={staff} t={t} />}
    </>
  )
}

/**
 * Staffing measures over the years: operating positions, or average pay, support or total per position, for the
 * selection's programs or groups of programs, ranked by positions, by the rule of five; a group adds up first, then
 * divides. A count we estimated is marked * and explained.
 */
function StaffTrendView({ c, trail, lens, path, drill, rootName, scale, chart, groupings, fileName, onCite, onOpen, m, t }: Props & { m: StaffMeasure; t: StaffTrend }) {
  const [view, setView] = useState<View | null>(null)
  const many = t.parts.length > 1
  const name = fullName(lens, t.named, rootName, t.steps)
  const what = staffName(m, scale)
  const { short, within } = headName(lens, t.named, rootName, t.steps)
  const titled = (n: string) => `${n}: ${what.toLowerCase()}${many ? `, by ${t.levelName}` : ''}, ${span(c)}`
  const title = titled(name), heading = titled(short)
  const money = m !== 'positions'
  const fmt = (v: number) => staffText(m, v, scale)
  const sub = `Approved budgets: the positions they pay for, not actual staffing.${money ? ` Averages, ${scale.real ? `in ${c.base_year} dollars` : 'in dollars of each year'}. ${STAFF_TERMS}${m === 'total' ? ` ${STAFF_TOTAL_TERMS}` : ''}` : ` A group adds up its programs' positions.${scale.per100k ? " Each year's count is divided by the City's population that year, times 100,000." : ''}`}${selectionWords(t)}`
  const est = (f: StaffFigures) => f.n !== null && f.estimated.length > 0
  const vals = (l: StaffLine) => staffValues(c, l, m, scale)
  const cell = (l: StaffLine, i: number) => {
    const v = vals(l)[i], f = l.figs[i]
    return v === null ? '–' : <>{fmt(v)}{est(f) && <abbr className="est" title={estimateOf(f)}>*</abbr>}</>
  }
  const line = (l: StaffLine, color: string, rest = false) => ({
    name: l.name, color, rest, onOpen: opener(l.open, onOpen),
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

  const drawn = chart && anyValue
  const dotOf = (l: StaffLine) => (drawn ? lines.find(x => x.name === l.name)?.color : null)
  const row = (l: StaffLine, label = l.name): YearRow => ({ key: label, name: <RowName name={label} onOpen={opener(l.open, onOpen)} />, dot: dotOf(l), cells: c.years.map((_y, i) => cell(l, i)) })
  const { extra } = staffNotes(c, t, tags, scale)
  const moved = trendMoves(c, t.sel, lens, path, drill, t.level, 'staffing', staffYearNotes(c, lens, path, drill, t))
  const head = many ? cap(t.levelName) : ''
  const series = (l: StaffLine): Series => ({ name: l.name, values: vals(l) })
  const charted = many && t.rest ? t.charted.map(l => l.name) : null
  // Where the chart draws "The rest", its figures are a row too, in the table and the download, as Other is for dollars
  const rest = drawn && t.rest && lines.some(l => l.rest) ? { line: t.rest, name: `${t.rest.name}, the rows not charted` } : null
  return (
    <section className="panel">
      <Trail {...trail} />
      {!drawn && <div className="ptitle"><h2>{heading}</h2><p className="sub">{sub}{dash && ` ${dash}`}</p></div>}
      {drawn && (
        <Lines title={heading} subtitle={[...within, sub, `Source: Budgetpedia Toronto, ${c.staffing.file}.`]} lines={lines}
          unit={money ? 'Average dollars per position' : what} onView={setView} />
      )}
      <MovedPointer shown={[lens]} moved={t.moved} />
      {drawn && (t.rest || dash) && (
        <p className="sub manynote">
          {t.rest && `Too many items to read in one chart. It shows the five with the most positions in any year, and ${t.rest.name.toLowerCase()} added up first, then divided. `}{dash}
        </p>
      )}
      <YearTable c={c} head={head} opens={many && t.parts.some(l => l.open) ? drawn ? 'both' : 'table' : undefined} rows={many ? t.parts.map(l => row(l)) : []} foot={[
        ...(rest ? [{ ...row(rest.line, rest.name), other: true }] : []),
        row(t.total, many ? 'Total' : name),
        ...(tags ? [{
          key: 'tags', name: 'Plus parking tag operations, which have no measure', other: true,
          cells: t.total.figs.map(f => (f.tags === null ? '–' : positionsText(scaledPositions(c, f.year, f.tags, scale), scale))),
        }] : []),
      ]} />
      <StaffNotes c={c} t={t} lens={lens} path={path} drill={drill} scale={scale}>
        {tags && <li>Parking tag operations (Non-Program Expenditures) have positions but no figures per position, so they are left out of the totals and shown on a line of their own.</li>}
      </StaffNotes>
      <TrendFoot c={c} groupings={groupings} fileName={`${fileName}-staffing-${m}`} onCite={onCite} staffing extra={[...extra, ...moved.extra]} moved={moved.own}
        title={title} sub={sub} dash={dash} head={head} rows={many ? t.parts.map(series) : []} total={{ ...series(t.total), name: many ? 'Total' : name }}
        rest={rest ? { ...series(rest.line), name: rest.name } : undefined}
        view={drawn ? view : undefined} charted={charted} other={t.rest?.name} />
    </section>
  )
}

/** The notes on a staffing trend: estimated counts, programs left out, how a figure is given, and why nothing shows, each with its years. */
function staffNotes(c: Common, t: StaffTrend, tags: boolean, scale: Scale, whole = false) {
  const gather = (pick: (f: StaffFigures) => string[]) => {
    const by = new Map<string, number[]>()
    t.total.figs.forEach(f => pick(f).forEach(k => by.set(k, [...(by.get(k) ?? []), f.year])))
    return [...by].map(([text, years]) => ({ text, years }))
  }
  const estimated = gather(f => f.estimated.map(e => `${e.name}: ${e.note || METHOD_WORDS[e.method] || e.method}`))
  // Each program left out once, with its years (cbrief-052, item 4)
  const leftOut = new Map<string, { name: string; reasons: { year: number; reason: string }[] }>()
  t.total.figs.forEach(f => f.left.forEach(x => {
    const p = leftOut.get(x.code) ?? { name: x.name, reasons: [] }
    p.reasons.push({ year: f.year, reason: x.reason })
    leftOut.set(x.code, p)
  }))
  const left = [...leftOut.values()].map(p =>
    `${p.name}, ${reasonsByYears(p.reasons).map(r => `${yearsWords(r.years)}: ${r.text}`).join(' ')}`)
  const how = gather(f => f.notes)
  // Not where a program left out already gives the same reason for the same year (cbrief-053, item 8)
  const none = gather(f => (f.n === null && f.tags === null && f.none && !f.left.some(x => x.reason === f.none) ? [f.none] : []))
  // For several programs, the estimated counts by method: the full reasons would be one very long block (cbrief-048, item 5)
  const methods = new Map<string, Map<string, number[]>>()
  if (t.total.figs.some(f => f.n !== null && !f.single)) {
    t.total.figs.forEach(f => f.estimated.forEach(e => {
      const by = methods.get(e.method) ?? new Map<string, number[]>()
      methods.set(e.method, by.set(e.name, [...(by.get(e.name) ?? []), f.year]))
    }))
  }
  const byMethod = [...methods].map(([m, by]) => `${cap(METHOD_WORDS[m] ?? m)}: ${[...by].map(([n, ys]) => `${n} (${yearsWords(ys)})`).join(', ')}`)
  // whole: the view shows only the selection as a whole, so only its own dashes need the note (cbrief-048, item 6)
  const part = partPrograms(whole ? { ...t, parts: [] } : t)
  // The same notes as comment lines, for the downloaded table
  const extra = [
    ...(part ? [`${STAFF_BY_FUNCTIONS} ${STAFF_TREND_GAPS}`] : []),
    ...(tags ? [`Plus parking tag operations, which have no measure${scale.per100k ? ' (per 100,000 population)' : ''}: ${t.total.figs.map(f => `${f.year} ${f.tags === null ? '–' : positionsText(scaledPositions(c, f.year, f.tags, scale), scale)}`).join('; ')}`] : []),
    ...estimated.map(e => `Estimated count, ${yearsWords(e.years)}: ${e.text}`),
    ...left.map(x => `Left out of both the positions and the dollars: ${x}`),
    ...how.map(e => `${yearsWords(e.years)}: ${e.text}`),
  ]
  return { estimated, byMethod, left, how, none, part, extra }
}

/** Those notes as shown below a staffing trend, then the notes on years that can't be compared. children: the view's own. */
function StaffNotes({ c, t, lens, path, drill, scale, whole, children }: { c: Common; t: StaffTrend; lens: Lens; path: string[]; drill: Step[]; scale: Scale; whole?: boolean; children?: React.ReactNode }) {
  const { estimated, byMethod, left, how, none, part } = staffNotes(c, t, false, scale, whole)
  const own = staffYearNotes(c, lens, path, drill, t, whole)
  const moved = trendMoves(c, t.sel, lens, path, drill, whole ? null : t.level, 'staffing', own).all
  const notes = byYear([...own, ...moved])
  // Lenses with an “In the 2026 structure” choice
  const R = LENS_INFO[lens]?.def.restated
  return (
    <>
      <ul className="notes">
        {part && <li>{STAFF_BY_FUNCTIONS} {STAFF_TREND_GAPS}</li>}
        {byMethod.length > 0 && (
          <li>
            * Some counts are our estimates:
            <ul>{byMethod.map(x => <li key={x}>{x}.</li>)}</ul>
            Choose one program to see why its count is an estimate. The downloaded table has every reason.
          </li>
        )}
        {!byMethod.length && estimated.length > 0 && <li>* Estimated counts: {estimated.map(e => `${e.text} (${yearsWords(e.years)})`).join(' ')}</li>}
        {left.length > 0 && (
          <li>
            Left out of both the positions and the dollars, with no measure:
            <ul>{left.map(x => <li key={x}>{x}</li>)}</ul>
          </li>
        )}
        {how.map(e => <li key={e.text}><strong>{yearsWords(e.years)}:</strong> {e.text}</li>)}
        {none.map(e => <li key={e.text}><strong>No staffing measure, {yearsWords(e.years)}:</strong> {e.text}</li>)}
        {children}
      </ul>
      <YearNotes c={c} notes={notes} />
      {(notes.length > 0 || R) && (
        <ul className="notes">
          {own.length > 0 && <li>Staff counts follow each program's code. Where a note above says that services moved between units, those units' staffing figures can't be compared across the move.</li>}
          {R && <li>Staff counts are by program, so “As published” and “In the {R.year} structure” give the same line for each program; a group's line changes only where a program moved between groups.</li>}
        </ul>
      )}
    </>
  )
}

/**
 * All three staffing measures of one selection on one axis, each starting at 100 in the first year that has all three
 * (cbrief-045, item 6). The table keeps the real figures.
 */
function StaffIndexView({ c, trail, lens, path, drill, rootName, scale, chart, groupings, fileName, onCite, t }: Props & { t: StaffTrend }) {
  const [view, setView] = useState<View | null>(null)
  const x = staffIndex(c, t.total, scale)
  const name = fullName(lens, t.named, rootName, t.steps)
  const drawn = chart && x.base !== null
  const at = x.base === null ? '' : `${x.base} = 100`
  const { short, within } = headName(lens, t.named, rootName, t.steps)
  const titled = (n: string) => `${n}: positions, pay and support${at ? `, ${at}` : ''}, ${span(c)}`
  const title = titled(name), heading = titled(short)
  const settings = `Average pay and average support per position are ${scale.real ? `in ${c.base_year} dollars` : 'in dollars of each year'}; operating positions are ${scale.per100k ? 'per 100,000 population' : 'as counted'}.`
  const what = x.base === null ? '' : ` The index: each measure divided by its own figure in ${x.base}, times 100.`
  const sub = `Approved budgets: the positions they pay for, not actual staffing. ${settings}${selectionWords(t)}`
  const figs = t.total.figs
  const est = (f: StaffFigures) => f.n !== null && f.estimated.length > 0
  const dash = figs.some(f => f.n === null) ? 'A dash means no measure that year: the reasons are in the notes.' : ''
  const n1 = (v: number) => v.toLocaleString('en-CA', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
  const lines = x.lines.map((l, j) => ({
    name: staffName(l.m, scale), color: SERIES[j],
    values: l.index.map((v, i) => ({
      year: c.years[i], value: v,
      text: v === null ? '' : `${n1(v)} (${staffText(l.m, l.real[i]!, scale)}${est(figs[i]) ? ', count partly estimated' : ''})`,
    })),
  }))
  // The change from the starting year to the last year that has the measure
  const change = (l: (typeof x.lines)[number]) => {
    if (x.base === null) return null
    const to = l.index.reduce<number>((a, v, i) => (v === null ? a : i), x.baseAt)
    return to === x.baseAt ? null : { v: l.index[to]! / 100 - 1, to: c.years[to] }
  }
  const lastYear = c.years[c.years.length - 1]
  const signed = (v: number) => (v > 0 && pct(v) !== pct(0) ? '+' : '') + pct(v)
  const words = staffNotes(c, t, false, scale, true)
  const tags = figs.some(f => f.tags !== null)
  const moved = trendMoves(c, t.sel, lens, path, drill, null, 'staffing', staffYearNotes(c, lens, path, drill, t, true))
  const series = (l: (typeof x.lines)[number]): Series => ({ name: staffName(l.m, scale), values: l.real })
  return (
    <section className="panel">
      <Trail {...trail} />
      {!drawn && <div className="ptitle"><h2>{heading}</h2><p className="sub">{sub} {STAFF_TERMS}{dash && ` ${dash}`}</p></div>}
      {x.reason && <p className="reason">{x.reason}</p>}
      <MovedPointer shown={[lens]} moved={t.moved} />
      {drawn && (
        <>
          <Lines title={heading} subtitle={[...within, `${sub}${what}`, `Source: Budgetpedia Toronto, ${c.staffing.file}.`]} lines={lines} unit={at} base={100} onView={setView} />
          <p className="sub manynote">Each line starts at 100 in {x.base}, so the chart compares changes, not sizes.{dash && ` ${dash}`}</p>
        </>
      )}
      <YearTable c={c} head="" last={x.base === null ? undefined : `Change from ${x.base}`} rows={x.lines.map((l, j) => {
        const ch = change(l)
        return {
          key: l.m, name: staffName(l.m, scale), dot: drawn ? SERIES[j] : null,
          cells: [
            ...l.real.map((v, i) => (v === null ? '–' : <>{staffText(l.m, v, scale)}{est(figs[i]) && <abbr className="est" title={estimateOf(figs[i])}>*</abbr>}</>)),
            ...(x.base === null ? [] : [ch ? `${signed(ch.v)}${ch.to !== lastYear ? ` (to ${ch.to})` : ''}` : '–']),
          ],
        }
      })} />
      <StaffNotes c={c} t={t} lens={lens} path={path} drill={drill} scale={scale} whole>
        {drawn && <li>{STAFF_TERMS}</li>}
        {tags && <li>Parking tag operations (Non-Program Expenditures) have positions but no figures per position, so they are left out.</li>}
        {scale.per100k && <li>{STAFF_AVERAGES}</li>}
      </StaffNotes>
      <TrendFoot c={c} groupings={groupings} fileName={`${fileName}-staffing-all-three`} onCite={onCite} staffing
        extra={[STAFF_TERMS, ...words.extra, ...moved.extra]} moved={moved.own}
        title={title} sub={`${sub}${what}`} dash={dash} head="" rows={x.lines.map(series)}
        index={x.base === null ? undefined : x.lines.map(l => ({ name: `${staffName(l.m, scale)}, index, ${at}`, values: l.index }))}
        view={drawn ? view : undefined} />
    </section>
  )
}

/** Why a figure is marked: each program estimated and how. */
function estimateOf(f: StaffFigures): string {
  return f.estimated.map(e => `${e.name}, ${positions(e.n)} positions: ${e.note || METHOD_WORDS[e.method] || e.method}`).join(' ')
}

function AmountsTrend({ c, trail, year, lens, path, drill, measure, filter, rootName, scale, chart, ticked, onTick, groupings, fileName, onCite, by, onBy, keptBy, restate, onRestate, onOpen }: Props) {
  // The statement's lines: for the City as a whole and for each type, under the type lens. Everything else follows codes.
  const statement = isTypeLens(lens) && by === lens && path.length < 2 && !drill.length
  const ds = useYears(c, filter, !statement || !!filter)
  const [view, setView] = useState<View | null>(null)
  const foot = { c, groupings, fileName, onCite }
  const off = useMemo(() => (ds && ds !== 'failed' ? trendOff(c, ds, year, lens, path, measure, by, restate, drill) : {}), [c, ds, year, lens, path, measure, by, restate, drill])
  // The Years choice is on the left for the selection's own lens
  const split = (
    <BreakDown lens={publishedLens(by)} onLens={onBy} kept={keptBy} reasons={off}
      years={baseOf(by) !== baseOf(lens) && <YearsSeg lens={publishedLens(by)} restate={restate} onRestate={onRestate} />} />
  )
  if (ds === 'failed') return <p className="loading">Could not load the years.</p>
  if (!statement) {
    if (!ds) return <>{split}<p className="loading">Loading {span(c)}…</p></>
    return <>{split}<CodeTrend c={c} trail={trail} ds={ds} year={year} lens={lens} path={path} drill={drill} measure={measure} rootName={rootName} scale={scale} chart={chart}
      ticked={ticked} onTick={onTick} foot={foot} by={by} onOpen={onOpen} /></>
  }
  if (filter && !ds) return <>{split}<p className="loading">Loading {span(c)}…</p></>
  const series = filter && ds ? rowTrendSeries(ds, path) : trendSeries(c, path).series
  // The operating surplus is worked out from the other two, so there is nothing to look inside
  const at = c.years.indexOf(year)
  const openTo = (s: Series) => (s.values[at] === null || s.name === 'Operating surplus' ? undefined : path.length ? [path[0], s.name] : [s.name === 'Revenues' ? 'revenue' : 'expense'])
  const scaled: Series[] = series.map(s => ({ name: s.name, open: openTo(s), values: s.values.map((v, i) => (v === null ? null : v * factor(c, c.years[i], scale))) }))
  const max = Math.max(0, ...scaled.flatMap(s => s.values.map(v => Math.abs(v ?? 0))))
  const unit = unitFor(max)
  const words = scaleWords(c, scale)
  const root = rootName || 'City of Toronto'
  const name = pathName(lens, path, rootName)
  const { short, within } = headName(lens, path, rootName, [])
  const titled = (n: string) => `${name === root ? `${root}: revenues, expenses and operating surplus` : n}, ${span(c)}`
  const title = titled(name), heading = titled(short)
  // A note shows with the lines it names. A note on codes only shows below the statement's lines.
  // With a filter on, one on certain programs or services shows only where the filter keeps one of them.
  const notes = byYear(c.trend_notes.filter(n => noteFor(n, measure) && n.lines.some(l => series.some(s => s.name === l)) &&
    (!filter || !ds || noteHolds(n, ds.map(d => ({ d, s: select(d, lens, path, effectiveMeasure(lens, path, measure)) }))))))
  const surplus = series.some(s => s.name === 'Operating surplus') ? ' The operating surplus is outside revenues less outside expenses.' : ''
  const sub = `Approved budgets, ${words}.${surplus}`
  // 038-5: dashes explained where there are any
  const dash = scaled.some(s => s.values.includes(null)) ? "A dash means the line isn't in that year's statement." : ''
  const cell = (v: number | null) => (v === null ? '–' : money(v, unit))
  const many = chart ? chartedRows(scaled, ticked) : null
  return (
    <>
    {split}
    <section className="panel">
      <Trail {...trail} />
      {!chart && <div className="ptitle">
        <h2>{heading}</h2>
        <p className="sub">{sub}{dash && ` ${dash}`}</p>
      </div>}
      {many && (
        <ManyLines c={c} title={heading} subtitle={[...within, sub + (dash && !many.many ? ` ${dash}` : ''), 'Source: Budgetpedia Toronto, from City of Toronto budgets.']}
          many={many} ticked={ticked} unit={unit} cell={cell} dash={dash} onView={setView} onOpen={onOpen} />
      )}
      <AmountsTable c={c} head={many?.many ? 'Statement line' : ''} rows={scaled} many={many} ticked={ticked} onTick={onTick} cell={cell} onOpen={onOpen} />
      <YearNotes c={c} notes={notes} />
      <TrendFoot {...foot} title={title} sub={sub} dash={dash} head="Statement line" rows={scaled} view={chart ? view : undefined}
        charted={many?.many ? chartedNames(many) : null} other={many?.other?.name} />
    </section>
    </>
  )
}

/**
 * A trend of one of the two measures of all the money (cbrief-055): one selection at a time, as a stacked column for
 * each year with its total above it, and the table of its parts by year. The bars are drawn by the page, not by the
 * charting library, so there is no chart to save; some fills are pale, so the table always shows with them.
 */
function FlowTrend({ c, trail, year, lens, path, drill, filter, rootName, scale, groupings, fileName, onCite, flow, flowGap, percent, onPercent, by, onBy, keptBy }: Props & { flow: Flow }) {
  const ds = useYears(c, filter, !flowGap)
  // Selected by inputs, the whole City's own trend sets the measure aside, and any other lens brings this one back. By inputs
  // then stays on offer, as the way back: the page can't leave the reader with nothing to choose (cbrief-068)
  const split = (
    <BreakDown lens={publishedLens(by)} onLens={onBy} kept={keptBy} reasons={{}} off={PARTS_OF_ITS_OWN} except={isTypeLens(lens) ? baseOf(lens) : undefined}>
      <BarsSeg percent={percent} onChange={onPercent} />
    </BreakDown>
  )
  if (flowGap) return <>{split}<FlowGap flow={flow} why={flowGap} trail={trail} /></>
  if (ds === 'failed') return <p className="loading">Could not load the years.</p>
  if (!ds) return <>{split}<p className="loading">Loading {span(c)}…</p></>
  const city = !path.length && !drill.length && !filter
  const t = flowTrend(c, ds, year, lens, path, city, drill)
  const factors = c.years.map(y => factor(c, y, scale))
  const all = PARTS[flow]
  const vals = t.all.map(a => (a ? a[flow] : null))
  // The parts that some year has
  const shown = all.map((_, i) => i).filter(i => vals.some(v => v && v[i] >= PART_FROM)), parts = shown.map(i => all[i])
  const rows: Series[] = shown.map(i => ({ name: all[i].name, values: vals.map((v, j) => (v ? v[i] * factors[j] : null)) }))
  const sum: Series = { name: 'Total', values: t.all.map((a, j) => (a ? a.total * factors[j] : null)) }
  const unit = unitFor(Math.max(0, ...sum.values.map(v => v ?? 0)))
  const cell = (v: number | null) => (v === null ? '–' : money(v, unit))
  const part = (v: number | null, j: number) => (v === null ? '–' : percent ? pct(sum.values[j] ? v / sum.values[j]! : null) : money(v, unit))
  // The lenses that place the selection's programs: its own, and those that a step is a group of
  const placing = placers(path.length ? [lens] : [], drill), info = LENS_INFO[placing[0]], R = info?.restatedOf ? info.def.restated : undefined
  const how = !placing.length ? '' : placing.length > 1 ? placing.map(l => placingWords(l, false, true)).join('')
    : R ? ` In the ${R.year} structure: each year's figures under the ${R.year} placement of their program's code.` : ' As published: each year\'s figures under that year\'s own placement.'
  const name = fullName(lens, t.named, rootName, t.steps)
  const { short } = headName(lens, t.named, rootName, t.steps)
  const titled = (n: string) => `${n}: ${FLOW_NAMES[flow].toLowerCase()}, ${span(c)}`
  const title = titled(name), heading = titled(short)
  // With a filter on and nothing selected: a note below the table, and a comment line at the end of the download
  const overlap = filter && !path.length && !drill.length ? filterOverlapNote(c, filter) : ''
  const sub = `Approved budgets, ${scaleWords(c, scale)}. ${flowLine(flow, city)}${percent ? " Each part is a share of its year's total, and the totals are in dollars." : ''}${how}${selectionWords(t)} ${WORKED_OUT}`
  const dash = sum.values.includes(null) ? "A dash means that the selection has nothing in that year's budget." : ''
  const own = flowNotes(c, flow, t.sel)
  const moved = trendMoves(c, t.sel.map(x => ({ d: x.d, idx: x.s.idx })), lens, path, drill, null, 'amounts', own)
  const notes = byYear([...own, ...moved.all])
  const several = t.all.some(a => a && a.codes.length > 1)
  return (
    <>
      {split}
      <section className="panel money">
        <Trail {...trail} />
        <div className="ptitle">
          <h2>{heading}</h2>
          <p className="sub">{sub}{dash && ` ${dash}`}</p>
        </div>
        <MovedPointer shown={[lens]} moved={t.moved} />
        <Legend parts={parts} />
        <Columns years={c.years} parts={parts} values={vals.map(v => v && shown.map(i => v[i]))} factors={factors} unit={unit} percent={percent}
          name={`${FLOW_NAMES[flow]}, ${name}`} />
        <YearTable c={c} head={percent ? "Share of each year's total" : 'Part'}
          rows={rows.map((r, k) => ({ key: r.name, name: <><span className="msw" style={{ background: parts[k].fill }} />{r.name}</>, cells: r.values.map(part) }))}
          foot={[{ key: 'Total', name: 'Total', cells: sum.values.map(v => cell(v)) }]} />
        {several && <p className="small soft mnote">This follows the selection as a whole. To follow each of its programs, choose “{MEASURE_NAMES.net}”.</p>}
        {overlap && <p className="small soft mnote">{overlap}</p>}
        <YearNotes c={c} notes={notes} />
        <TrendFoot c={c} groupings={groupings} fileName={fileName} onCite={onCite} title={title} sub={sub} dash={dash} head="Part" rows={rows} total={sum} shares={percent}
          extra={[...(overlap ? [overlap] : []), ...moved.extra]} moved={moved.own} />
      </section>
    </>
  )
}

/** The notes on years that can't be compared simply (mappings/trend-notes.csv), with a link to their source. */
function YearNotes({ c, notes }: { c: Common; notes: TrendNote[] }) {
  if (!notes.length) return null
  // Many services that moved are folded under one line (cbrief-058, part 8)
  const moves = notes.filter(n => n.id.startsWith(MOVE_ID)), fold = moves.length > MOVES_OPEN
  return (
    <ul className="notes">
      {fold && (
        <li>
          <details><summary>{movesSummary(moves.length, `between ${Math.min(...moves.map(n => n.years[0]))} and ${Math.max(...moves.map(n => n.years[1]))}`)}</summary>
            <ul>{moves.map(n => <li key={n.id}>{n.text}</li>)}</ul>
          </details>
        </li>
      )}
      {notes.filter(n => !fold || !moves.includes(n)).map(n => {
        const y = /(\d{4})-budget-restated/.exec(n.source)?.[1], link = y ? c.links[y]?.explanation : undefined
        // A break falls between two years; a period keeps its years (cbrief-039 review, follow-up 7)
        const when = n.kind === 'break' ? `Between ${n.years[0]} and ${n.years[1]}` : n.years.join(', ')
        return <li key={n.id}><strong>{when}:</strong> {n.text} {link && <span className="soft">Source: <Away href={link}>the {y} explanation page, on GitHub</Away>.</span>}</li>
      })}
    </ul>
  )
}

const chartedNames = (m: ReturnType<typeof chartedRows>) => m.slots.filter((s): s is Series => s !== null).map(s => s.name)

/**
 * A chart of a trend's rows. Up to six rows: a line each, named at its end. Seven or more: the rows ticked in the
 * table below the chart (at first, the five largest) and Other for the rest added up.
 */
function ManyLines({ c, title, subtitle, many, ticked, unit, cell, dash, onView, onOpen }: {
  c: Common; title: string; subtitle: string[]; many: ReturnType<typeof chartedRows>; ticked: string[] | null
  unit: ReturnType<typeof unitFor>; cell: (v: number | null) => string; dash: string; onView: (v: View | null) => void
  onOpen: (open: Open) => void
}) {
  const line = (s: Series, color: string) => ({
    name: s.name, color, onOpen: opener(s.open, onOpen), values: s.values.map((v, i) => ({ year: c.years[i], value: v === null ? null : v / unit.div, text: cell(v) })),
  })
  const lines = [
    ...many.slots.flatMap((s, i) => (s ? [line(s, SERIES[i])] : [])),
    ...(many.other ? [{ ...line(many.other, OTHER), rest: true }] : []),
  ]
  const other = many.other?.name ?? OTHER_NAME
  return (
    <>
      <Lines title={title} subtitle={subtitle} lines={lines} unit={unitWords(unit)} onView={onView} />
      {many.many && (
        <p className="sub manynote">
          {ticked === null
            ? <>Too many items to read in one chart. It shows the five largest in any year shown, and adds up the rest as {other}.<span className="noprint"> Tick rows in the table to choose others.</span></>
            : `${other} adds up the rows not ticked.`}
          {dash && ` ${dash}`}
        </p>
      )}
    </>
  )
}

/**
 * The table of an amounts trend, the same as a table and below its chart (cbrief-059). many: the rows as the chart draws
 * them, or null where there is no chart. Up to six rows have a dot of their line's colour. With seven or more, each has a
 * box that charts it, and the rows not charted are added up at the foot. A row keeps its colour while others are ticked or
 * unticked; Other is grey.
 */
function AmountsTable({ c, head, rows, many, ticked, onTick, cell, total, onOpen }: {
  c: Common; head: string; rows: Series[]; many: ReturnType<typeof chartedRows> | null; ticked: string[] | null
  onTick: (t: string[]) => void; cell: (v: number | null) => string; total?: Series
  onOpen: (open: Open) => void
}) {
  const ticks = !!many?.many, other = many?.other
  const colourOf = (name: string): string | null => { const i = many ? many.slots.findIndex(s => s?.name === name) : -1; return i >= 0 ? SERIES[i] : null }
  const full = !!many && many.slots.filter(Boolean).length >= MAX_LINES
  const cells = (s: Series) => s.values.map(v => cell(v))
  return (
    <YearTable c={c} head={head} ticks={ticks} opens={rows.some(r => r.open) ? rows.some(r => r.open && colourOf(r.name)) || ticks ? 'both' : 'table' : undefined}
      rows={rows.map(r => {
        const dot = colourOf(r.name), off = !dot && full
        return {
          key: r.name, name: <LineName s={r} onOpen={opener(r.open, onOpen)} />, cells: cells(r), dot,
          tick: ticks && (
            <input type="checkbox" checked={!!dot} disabled={off} aria-label={`Chart ${r.name}`}
              title={off ? `Up to ${MAX_LINES} rows can be charted. Untick one first.` : undefined}
              onChange={() => onTick(tickRow(rows, ticked, r.name))} />
          ),
        }
      })}
      foot={[
        ...(ticks && other ? [{ key: 'other', name: other.name === OTHER_NAME ? 'Other, the rows not charted' : other.name, cells: cells(other), dot: OTHER, other: true }] : []),
        ...(total ? [{ key: 'total', name: 'Total', cells: cells(total), dot: colourOf(total.name) }] : []),
      ]} />
  )
}

type FootBase = Pick<Foot, 'c' | 'groupings' | 'fileName' | 'onCite'>

/**
 * The notes on a trend below the statement's lines: those on the statement line selected (type lens, or a step), and those on the
 * codes of the selection or of its lines. A note on codes that repeats a statement note also shown (its id ends
 * "-codes") is left out. shownLines: the statement lines charted, whose notes show as they do with the whole statement.
 */
function codeNotes(c: Common, lens: Lens, path: string[], drill: Step[], codes: string[], shownLines: string[] = [], holds: (n: TrendNote) => boolean = () => true): TrendNote[] {
  const line = (isTypeLens(lens) ? path[1] : undefined) ?? drill.find(s => s.col === 'line')?.value
  const has = new Set(codes)
  // A note for one of the two measures of all the money shows only under it (allmoney.ts, flowNotes)
  const shown = c.trend_notes.filter(n => !n.measures?.length).filter(n => (((line !== undefined && (n.lines.includes(line) || n.below.includes(line))) || n.lines.some(l => shownLines.includes(l))) && holds(n)) || (n.codes ?? []).some(k => has.has(k)))
  const ids = new Set(shown.map(n => n.id))
  return byYear(shown.filter(n => !(n.id.endsWith('-codes') && ids.has(n.id.replace(/-codes$/, '')))))
}

/** The notes on years for a staffing trend: the ones on its codes, and the ones for staffing alone that a line is about. whole: only the selection's own line shows. */
function staffYearNotes(c: Common, lens: Lens, path: string[], drill: Step[], t: StaffTrend, whole = false): TrendNote[] {
  const lines = [t.total, ...(whole ? [] : t.parts)]
  return byYear([...codeNotes(c, lens, path, drill, t.codes), ...c.trend_notes.filter(n => staffNoteFor(n, lines.flatMap(l => l.figs)))])
}

/**
 * The services that moved between programs in the years of a trend: all, for the selection and its lines, and own, the
 * words for the selection itself, which its citation gives too. extra: the words that end the downloaded table. shown: the other notes on years, which may tell the same.
 */
function trendMoves(c: Common, rows: { d: YearData; idx: number[] }[], lens: Lens, path: string[], drill: Step[], level: Col | null, view: MoveView, shown: TrendNote[]) {
  const inside = (m: Move) => c.years.includes(m.year - 1) && c.years.includes(m.year)
  const moves = (lv: Col | null) => movesOf(c, unitsShown(rows, lens, path, drill, lv), inside)
  // A note shown in place of a move's own stands for it in the citation and the download too (cbrief-065)
  const own = moves(null), every = moves(level), all = moveNotes(c, every, view, shown)
  return {
    all, own: [...tellers(own, shown).map(n => n.text), ...movesCited(c, own, view, shown)],
    extra: byYear([...tellers(every, shown), ...all]).map(n => n.text),
  }
}

/** Notes in the order of their years, earliest first, whatever their kind or file row (cbrief-041, item 7). */
const byYear = (ns: TrendNote[]) => [...ns].sort((a, b) => a.years[0] - b.years[0] || (a.years[1] ?? a.years[0]) - (b.years[1] ?? b.years[0]))

/**
 * Trends below the statement's lines, and under the lenses that don't start with them: the selection's lines year by
 * year. A coded level is charted, a line for each code, and so are the levels a lens places by program code: up to six
 * lines, or the five largest, or the rows ticked, and Other. Commitment items aren't matched across years,
 * so they are a table. From a service down, the trend follows the service to whichever program has it, and says so. Under the Organization lens as published, each year is under its own placement;
 * restated, under the last year's placement of each code.
 */
function CodeTrend({ c, trail, ds, year, lens, path, drill, measure, rootName, scale, chart, ticked, onTick, foot, by, onOpen }: {
  c: Common; trail: TrailProps; ds: YearData[]; year: number; lens: Lens; path: string[]; drill: Step[]; measure: Measure; rootName: string; scale: Scale; chart: boolean
  ticked: string[] | null; onTick: (t: string[]) => void; foot: FootBase; by: Lens
  onOpen: (open: Open) => void
}) {
  const [view, setView] = useState<View | null>(null)
  // The lines are by the selection's own lens, below it, or by another (cbrief-065)
  const own = by === lens
  const t = trendBy(c, ds, year, lens, path, measure, by, drill)
  const level = t.level
  // Our statement's lines; inside one of them are the City's categories (cbrief-069)
  const inputs = level === 'type' || level === 'line'
  // The lens that places the lines, and its structure
  const info = LENS_INFO[by], R = info?.restatedOf ? info.def.restated : undefined
  const sc = (s: Series): Series => ({ ...s, values: s.values.map((v, i) => (v === null ? null : v * factor(c, c.years[i], scale))) })
  const sum = { ...sc(t.total), name: 'Total' }, rows = t.parts.map(sc)
  const max = Math.max(0, ...[sum, ...rows].flatMap(r => r.values.map(v => Math.abs(v ?? 0))))
  const unit = unitFor(max)
  const cell = (v: number | null) => (v === null ? '–' : money(v, unit))
  const words = scaleWords(c, scale)
  const levelName = level === 'line' ? 'statement line' : level === 'type' ? 'revenues and expenses' : level ? LEVEL_NAMES[level] ?? level : ''
  const name = fullName(lens, t.named, rootName, t.steps)
  // Under the type lens the selection already names the measure: Expenses › …
  const what = isTypeLens(lens) && path.length ? '' : `: ${MEASURE_NAMES[measure].replace(/ \(.*\)$/, '').toLowerCase()}`
  const { short, within } = headName(lens, t.named, rootName, t.steps)
  const titled = (n: string) => `${n}${what}${level ? `, by ${levelName}` : ''}, ${span(c)}`
  const title = titled(name), heading = titled(short)
  const coded = !!codeCol(level)
  // The lenses that place programs or services: the selection's, its steps', and the lines' (cbrief-065). The whole City doesn't
  // depend on where a lens places a program, so there only the lines' lens counts
  const placing = placers(own || path.length ? [lens] : [], drill, !own && level ? [by] : [])
  const how = placing.map(l => placingWords(l, l === lens && t.followed, placing.length > 1)).join('')
  const follow = inputs
    ? level === 'line' ? ` The lines are our statement's, not the City's categories.${rows.length === 1 ? ` All of it is in one line: ${rows[0].name}.` : ''}` : level === 'type' ? ' Net operating is revenues less expenses, so expenses are negative here.' : ''
    : coded ? ` Each ${levelName} is one line for all years, under its latest name.` : level && !t.charted ? " As each year's detailed budget labels it." : ''
  const net = effectiveMeasure(lens, path, measure) === 'net' ? ` ${NET_NOTE}` : ''
  const sub = `Approved budgets, ${words}.${net}${how}${follow}${selectionWords(t)}${holderWords(t.holders)}`
  // Services and activities can move between programs. A grouping of services keeps each one in its place, so there a
  // missing one isn't elsewhere (cbrief-064's review, finding 3)
  const services = LENS_INFO[lens]?.def.key_level === 'service'
  const elsewhere = ((path.length > 0 && !services && (own || !isTypeLens(lens))) || drill.some(s => atOrAboveProgram(s.col))) && ['service_code', 'activity_code'].includes(codeCol(level) ?? '')
  // A dash in a year that the trend leaves out isn't another program's: the unit is in another area (cbrief-071)
  const others = elsewhere && rows.some(r => r.values.some((v, i) => v === null && !t.moved?.years.includes(c.years[i])))
  // 038-5: dashes explained where there are any
  const dash = !rows.some(r => r.values.includes(null)) ? ''
    : inputs || (!own && level !== null && !coded && t.charted) ? 'A dash means that the selection had nothing there in that year\'s budget.'
    : R && !coded ? `A dash means that no program placed there in the ${R.year} structure had a budget that year.`
    : t.charted ? `A dash means the ${levelName} isn't in this selection's budget that year.${others ? ' Another program may have had it.' : ''}`
    : `A dash means the label isn't in that year's budget: the amount may be under another name, and the list of ${plural(levelName)} changes too.`
  // Where nothing splits, or the lines can't be followed, the chart draws the total as one line (cbrief-065)
  const alone = !t.charted && sum.values.some(v => v !== null)
  const charted = chart && (t.charted || alone)
  // That chart's own words leave out the table's parts; the page says them below it (cbrief-065's review, finding 2)
  const lone = charted && alone
  const many = !charted ? null : alone ? chartedRows([sum], null) : chartedRows(rows, ticked)
  const yearly = codeNotes(c, lens, path, drill, t.codes, inputs ? rows.map(r => r.name) : [],
    n => noteHolds(n, t.sel.map(({ d, idx }) => ({ d, s: { idx, val: [] } }))))
  const moved = trendMoves(c, t.sel, lens, path, drill, level, 'amounts', yearly)
  const notes = byYear([...yearly, ...moved.all])
  const head = level === 'type' ? '' : level ? cap(levelName) : ''
  return (
    <section className="panel">
      <Trail {...trail} />
      {!charted && <div className="ptitle"><h2>{heading}</h2><p className="sub">{sub}{dash && ` ${dash}`}</p></div>}
      {t.none && <p className="reason">{t.none}</p>}
      {chart && t.reason && <p className="reason">{t.reason}</p>}
      {many && (
        <ManyLines c={c} title={lone ? `${short}${what}, ${span(c)}` : heading}
          subtitle={[...within, lone ? `Approved budgets, ${words}.${net}${how}${selectionWords(t)}${holderWords(t.holders)}` : sub + (dash && !many.many ? ` ${dash}` : ''), 'Source: Budgetpedia Toronto, from City of Toronto budgets.']}
          many={many} ticked={ticked} unit={unit} cell={cell} dash={dash} onView={setView} onOpen={onOpen} />
      )}
      {lone && dash && <p className="sub manynote">{dash}</p>}
      <MovedPointer shown={[lens, by]} moved={t.moved} />
      <AmountsTable c={c} head={head} rows={level ? rows : []} many={many} ticked={ticked} onTick={onTick} cell={cell} total={sum} onOpen={onOpen} />
      <YearNotes c={c} notes={notes} />
      {placing.filter(l => LENS_INFO[l].def.grouping || l !== lens || !t.followed).map(l => <PlacingNotes key={l} lens={l} />)}
      <TrendFoot {...foot} title={title} sub={sub} dash={dash} head={head}
        rows={level ? rows : []} total={sum} extra={moved.extra} moved={moved.own}
        view={charted ? view : undefined} charted={many?.many ? chartedNames(many) : null} other={many?.other?.name} />
    </section>
  )
}

/** The lenses that place a trend's programs or services: before and after are the page's own, and between them those that a step is a group of. */
const placers = (before: Lens[], drill: Step[], after: Lens[] = []): Lens[] =>
  [...new Set([...before, ...drill.flatMap(s => placedBy(s) ?? []), ...after])].filter(l => LENS_INFO[l]?.lookups)

/** How a lens places the programs or services of a trend, in its subtitle. named: more than one lens does, so each is named. */
function placingWords(lens: Lens, followed: boolean, named: boolean): string {
  const info = LENS_INFO[lens], def = info.def, R = info.restatedOf ? def.restated : undefined
  // A lens with groupings places each code the same way in every year: as published and restated are the same (cbrief-043,
  // item 7). The code is a program's or a service's (cbrief-058, part 4)
  if (def.grouping) {
    const same = `ach ${def.key_level === 'program' ? 'program' : 'service'} is in the same place in every year`
    return named ? ` ${def.label} (${def.grouping_label}): e${same}.` : ` E${same}, so there is no choice of structure here.`
  }
  if (followed) return " The service is followed through every year, wherever that year's structure places it."
  const words = R ? `n the ${R.year} structure: each year's figures under the ${R.year} placement of their program's code.` : "s published: each year's figures under that year's own placement."
  return named ? ` ${def.label}, ${R ? 'i' : 'a'}${words}` : ` ${R ? 'I' : 'A'}${words}`
}

/** The notes on how a lens places the programs or services of a trend. */
function PlacingNotes({ lens }: { lens: Lens }) {
  const info = LENS_INFO[lens], R = info.restatedOf ? info.def.restated : undefined
  const grouped = !!info.def.grouping, byProgram = grouped && info.def.key_level === 'program'
  return (
    <ul className="notes">
      {byProgram ? (
        <li>
          {info.def.grouping_label}: each program is whole, in one group, the same one in every year. An asterisk in the list marks a placement of
          our own, and its note gives the reason.
        </li>
      ) : grouped ? (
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
  )
}

/** A click on a line's name, where there is something to open. */
const opener = (open: Open | undefined, onOpen: (open: Open) => void) => (open ? () => onOpen(open) : undefined)

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const plural = (s: string) => (/y$/.test(s) ? s.slice(0, -1) + 'ies' : /s$/.test(s) ? s : s + 's')
