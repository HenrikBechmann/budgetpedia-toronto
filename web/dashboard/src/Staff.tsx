// One panel with Figures: Staffing (cbrief-042, cbrief-045): operating positions, average pay per position and average
// support per position for a whole program, a group of programs or the whole City, in place of the amounts table, with the
// estimate mark, the source and a citation. The year and the trail are the amounts panel's. Below the three figures is a
// list of the programs or groups in the selection, with the same measures; a row opens it (cbrief-058, part 5).

import { Away } from './Away'
import type { Common } from './data'
import type { Citation, Scale, Step } from './model'
import { display, listWords, pct, retrieved } from './model'
import type { StaffFigures, StaffList } from './staffing'
import { dollars, estimateWords, leftWords, partWords, perPosition, positionsText, scaledPositions, STAFF_AVERAGES, staffDollars, staffFileLink, STAFF_NAMES, STAFF_TERMS, staffName, tagsLine } from './staffing'
import { CiteLine, download } from './Dialogs'
import type { HeadProps } from './Head'
import { Gap, Head } from './Head'
import { MoveNotes } from './MoveNotes'
import { cap } from './Panel'
import { VERSION_WORDS } from './version'

/** The mark on an estimated figure, with the reason on hover. */
export function Est({ f }: { f: StaffFigures }) {
  const w = estimateWords(f)
  return w ? <abbr className="est" title={w}>*</abbr> : null
}

function staffCitation(c: Common, f: StaffFigures, selection: string, scale: Scale, groupings: string, moves: string[]): Citation {
  const p = perPosition(c, f, scale)
  const count = (n: number) => positionsText(scaledPositions(c, f.year, n, scale), scale)
  const what = scale.per100k ? 'operating positions per 100,000 population' : 'operating positions'
  const figures = f.n === null
    ? f.tags !== null ? `${count(f.tags)} ${what} in parking tag operations, with no figure per position` : 'no staffing measure'
    : `${count(f.n)} ${what}${f.estimated.length ? ' (partly estimated)' : ''}; average pay per position ${dollars(p.ppp ?? 0)} and average support per position ${dollars(p.spp ?? 0)}, ${staffDollars(c, f.year, scale)}` +
      (f.tags !== null ? `; ${tagsLine(c, f.year, f.tags, scale)}` : '')
  return {
    text: `Budgetpedia Toronto, Henrik Bechmann, staffing measures from the City of Toronto's ${f.year} approved operating budget. ` +
      `${selection}: ${figures}. From ${c.staffing.file} (${c.staffing.produced_on}), from the City's counts of positions and its detailed budget.` +
      [partWords(f), ...moves].filter(Boolean).map(n => ` ${n}`).join('') +
      `${groupings ? ` ${groupings}.` : ''} ${VERSION_WORDS}.`,
    url: location.href,
    after: retrieved(),
    revision: false,
  }
}

/** The reasons for the dashes in the list, with the rows that share one named together. said: what the notes above say already. */
function dashWords(list: StaffList, said: string[]): string[] {
  const by = new Map<string, string[]>()
  for (const r of list.rows) if ((r.f?.n ?? null) === null && r.why && !said.includes(r.why)) by.set(r.why, [...(by.get(r.why) ?? []), r.name])
  return [...by].map(([why, names]) => `${listWords(names)}: ${why}`)
}

const OTHERS = 'Whole programs in the groups with a dash'
const SHARED = 'In more than one group'

interface Props {
  c: Common
  f: StaffFigures
  /** The breadcrumb and the year's menu. */
  head: HeadProps
  selection: string
  trail: Step[]
  scale: Scale
  groupings: string
  list: StaffList
  /** Services that moved between programs in this year: for the selection or a row, and for the selection alone. */
  moves: string[]
  citeMoves: string[]
  fileName: string      // without the extension
  onDrill: (step: Step) => void
  onCite: (ct: Citation) => void
}

/** Staffing is chosen, and the selection has none (cbrief-061). head: in One panel. */
export function StaffGap({ head, why }: { head?: HeadProps; why: string }) {
  return <Gap head={head} title="Staffing" name="Staffing" why={why} instead="To see amounts instead, choose “Amounts” in Settings." />
}

export function StaffPanel({ c, f, head, selection, trail, scale, groupings, list, moves, citeMoves, fileName, onDrill, onCite }: Props) {
  const p = perPosition(c, f, scale)
  const crumbs = trail.map(s => display(s.col, s.value))
  const citation = staffCitation(c, f, [selection, ...crumbs].join(' › '), scale, groupings, citeMoves)
  const count = (n: number) => positionsText(scaledPositions(c, f.year, n, scale), scale)
  const { level } = list
  const rowNotes = level ? [list.sharedWords, ...dashWords(list, f.notes), ...list.rows.flatMap(r => (r.f?.n != null ? r.f.notes : []))] : []
  const notes = [...new Set([estimateWords(f) && `* ${estimateWords(f)}`, ...f.notes, leftWords(f), ...rowNotes])].filter(Boolean)
  const share = (x: StaffFigures | null) => (f.n && x?.n != null ? x.n / f.n : null)
  // The lines below the rows, so that the list adds up to the figures above
  const extra = ([[SHARED, list.shared], [OTHERS, list.others]] as [string, StaffFigures | null][]).flatMap(([name, x]) => (x?.n != null ? [{ name, f: x }] : []))
  const cells = (x: StaffFigures | null) => {
    const q = x?.n != null ? perPosition(c, x, scale) : null
    return q && x ? (
      <>
        <td className="n">{count(x.n!)}<Est f={x} /></td>
        <td className="n soft">{pct(share(x))}</td>
        <td className="n">{dollars(q.ppp ?? 0)}<Est f={x} /></td>
        <td className="n">{dollars(q.spp ?? 0)}<Est f={x} /></td>
      </>
    ) : <><td className="n">–</td><td className="n soft">–</td><td className="n">–</td><td className="n">–</td></>
  }
  const listCsv = () => {
    const q = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v)
    const row = (name: string, x: StaffFigures | null) => {
      if (x?.n == null) return [q(name), '', '', '', '', ''].join(',')
      const v = perPosition(c, x, scale)
      return [q(name), Number(scaledPositions(c, f.year, x.n, scale).toFixed(4)), share(x)?.toFixed(6) ?? '', (v.ppp ?? 0).toFixed(2), (v.spp ?? 0).toFixed(2), x.estimated.length ? 'yes' : ''].join(',')
    }
    return [
      q(`# ${[selection, ...crumbs].join(' › ')}: staffing. ${f.year} approved budget, ${staffDollars(c, f.year, scale)}. From ${c.staffing.file} (${c.staffing.produced_on}), from the City's counts of positions and its detailed budget.${groupings ? ` ${groupings}.` : ''} ${VERSION_WORDS}. ${location.href}`),
      [cap(list.levelName), staffName('positions', scale), 'Share of positions', STAFF_NAMES.pay, STAFF_NAMES.support, 'Estimated count'].map(q).join(','),
      ...list.rows.map(r => row(r.name, r.f)), ...extra.map(x => row(x.name, x.f)), row('Total', f),
      ...[partWords(f), f.tags !== null ? `${tagsLine(c, f.year, f.tags, scale).replace(/^p/, 'P')}.` : '', ...notes, scale.per100k ? STAFF_AVERAGES : '', STAFF_TERMS, ...moves].filter(Boolean).map(n => q(`# ${n}`)),
    ].join('\n') + '\n'
  }
  return (
    <section className="panel staff" aria-label="Staffing">
      <Head {...head} heading="Staffing">
        <p className="sub">{f.year} approved budget, {staffDollars(c, f.year, scale)}{scale.per100k ? ', positions per 100,000 population' : ''}.</p>
      </Head>
      {f.n !== null && (
        <table className="fig three">
          <tbody>
            <tr><th>{staffName('positions', scale)}</th><td className="n">{count(f.n)}<Est f={f} /></td></tr>
            <tr><th>{STAFF_NAMES.pay}</th><td className="n">{dollars(p.ppp ?? 0)}<Est f={f} /></td></tr>
            <tr><th>{STAFF_NAMES.support}</th><td className="n">{dollars(p.spp ?? 0)}<Est f={f} /></td></tr>
          </tbody>
        </table>
      )}
      {f.n !== null && scale.per100k && <p className="small">{STAFF_AVERAGES}</p>}
      {f.n !== null && f.tags !== null && <p className="small">{tagsLine(c, f.year, f.tags, scale).replace(/^p/, 'P')}.</p>}
      {f.n === null && f.tags !== null && <p>{count(f.tags)} operating positions{scale.per100k ? ' per 100,000 population' : ''} in parking tag operations, with no figure per position.</p>}
      {f.n === null && f.tags === null && <p>No staffing measure here. {f.none}</p>}
      {f.parts.length > 0 && <p className="small">{partWords(f)}</p>}
      {!level && f.n !== null && <p className="reason">{list.why}</p>}
      {level && f.n !== null && (
        <>
          <p className="sub">By {list.levelName}; click a row to look inside it.</p>
          <div className="hscroll"><table className="fig slist">
            <thead><tr><th>{cap(list.levelName)}</th><th className="n">{scale.per100k ? 'Positions per 100,000' : 'Positions'}</th><th className="n">Share</th><th className="n">Average pay</th><th className="n">Average support</th></tr></thead>
            <tbody>
              {list.rows.map(r => (r.f
                ? <tr key={r.value} className="click" onClick={() => onDrill({ col: level, value: r.value })}><td><button className="rowbtn">{r.name}</button></td>{cells(r.f)}</tr>
                : <tr key={r.value}><td title={r.why}>{r.name}</td>{cells(null)}</tr>
              ))}
              {extra.map(x => <tr key={x.name} className="other"><th>{x.name}</th>{cells(x.f)}</tr>)}
            </tbody>
            <tfoot><tr><th>Total</th>{cells(f)}</tr></tfoot>
          </table></div>
        </>
      )}
      <ul className="notes small">
        {notes.map(n => <li key={n}>{n}</li>)}
        {f.n !== null && <li>Approved budgets, not actual staffing: positions the budget pays for, {staffDollars(c, f.year, scale)}. {STAFF_TERMS}</li>}
        <li className="soft">Source: <Away href={staffFileLink(c)}>{c.staffing.file}, on GitHub</Away> ({c.staffing.produced_on}). About this dashboard explains the measures and their weak points.</li>
      </ul>
      <MoveNotes notes={moves} year={f.year} />
      <div className="pfoot">
        <span />
        {level && f.n !== null && <button onClick={() => download(`${fileName}.csv`, listCsv())}>Download the table</button>}
        <button onClick={() => onCite(citation)}>Cite</button>
      </div>
      <CiteLine c={citation} />
    </section>
  )
}
