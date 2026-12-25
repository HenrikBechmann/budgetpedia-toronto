// One panel with Figures: Staffing (cbrief-042, cbrief-045): operating positions, average pay per position and average
// support per position for a whole program, a group of programs or the whole City, in place of the amounts table, with the
// estimate mark, the source and a citation. The year and the trail are the amounts panel's.

import { Away } from './Away'
import type { Common } from './data'
import type { Citation, Scale, Step } from './model'
import { display, retrieved } from './model'
import type { StaffFigures } from './staffing'
import { dollars, estimateWords, leftWords, perPosition, positionsText, scaledPositions, STAFF_AVERAGES, staffDollars, staffFileLink, STAFF_NAMES, STAFF_TERMS, staffName, tagsLine } from './staffing'
import { CiteLine } from './Dialogs'
import { VERSION_WORDS } from './version'

/** The mark on an estimated figure, with the reason on hover. */
export function Est({ f }: { f: StaffFigures }) {
  const w = estimateWords(f)
  return w ? <abbr className="est" title={w}>*</abbr> : null
}

function staffCitation(c: Common, f: StaffFigures, selection: string, scale: Scale, groupings: string): Citation {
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
      `${groupings ? ` ${groupings}.` : ''} ${VERSION_WORDS}.`,
    url: location.href,
    after: retrieved(),
    revision: false,
  }
}

interface Props {
  c: Common
  f: StaffFigures
  years: number[]
  onYear: (y: number) => void
  selection: string
  trail: Step[]
  onTrail: (n: number) => void
  scale: Scale
  groupings: string
  onCite: (ct: Citation) => void
}

export function StaffPanel({ c, f, years, onYear, selection, trail, onTrail, scale, groupings, onCite }: Props) {
  const p = perPosition(c, f, scale)
  const crumbs = trail.map(s => display(s.col, s.value))
  const citation = staffCitation(c, f, [selection, ...crumbs].join(' › '), scale, groupings)
  const count = (n: number) => positionsText(scaledPositions(c, f.year, n, scale), scale)
  const notes = [estimateWords(f) && `* ${estimateWords(f)}`, ...f.notes, leftWords(f)].filter(Boolean)
  return (
    <section className="panel staff" aria-label="Staffing">
      <div className="phead">
        <label className="year">
          <span className="sr">Year</span>
          <select value={f.year} onChange={e => onYear(Number(e.target.value))}>
            {years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </label>
        <div className="trail">
          <button className="crumb" disabled={trail.length === 0} onClick={() => onTrail(0)}>{selection}</button>
          {crumbs.map((x, i) => (
            <span key={i}> › <button className="crumb" disabled={i === crumbs.length - 1} onClick={() => onTrail(i + 1)}>{x}</button></span>
          ))}
        </div>
      </div>
      <div className="ptitle">
        <h2>Staffing</h2>
        <p className="sub">{f.year} approved budget, {staffDollars(c, f.year, scale)}{scale.per100k ? ', positions per 100,000 population' : ''}.</p>
      </div>
      {f.n !== null && (
        <table className="fig">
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
      <ul className="notes small">
        {notes.map(n => <li key={n}>{n}</li>)}
        {f.n !== null && <li>Approved budgets, not actual staffing: positions the budget pays for, {staffDollars(c, f.year, scale)}. {STAFF_TERMS}</li>}
        <li className="soft">Source: <Away href={staffFileLink(c)}>{c.staffing.file}, on GitHub</Away> ({c.staffing.produced_on}). About this dashboard explains the measures and their weak points.</li>
      </ul>
      <div className="pfoot">
        <span />
        <button onClick={() => onCite(citation)}>Cite</button>
      </div>
      <CiteLine c={citation} />
    </section>
  )
}
