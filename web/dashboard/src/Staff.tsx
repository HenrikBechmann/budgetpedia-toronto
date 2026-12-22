// The Staff block below One panel (cbrief-042): operating positions, pay per position and support per position for a
// whole program, a group of programs or the whole City, with the estimate mark, the source and a citation.

import type { Common } from './data'
import type { Citation, Scale } from './model'
import { retrieved } from './model'
import type { StaffFigures } from './staffing'
import { dollars, estimateWords, leftWords, perPosition, positions, staffDollars, staffFileLink, STAFF_TERMS, tagsLine } from './staffing'
import { CiteLine } from './Dialogs'
import { VERSION_WORDS } from './version'

/** The mark on an estimated figure, with the reason on hover. */
export function Est({ f }: { f: StaffFigures }) {
  const w = estimateWords(f)
  return w ? <abbr className="est" title={w}>*</abbr> : null
}

function staffCitation(c: Common, f: StaffFigures, selection: string, scale: Scale, groupings: string): Citation {
  const p = perPosition(c, f, scale)
  const figures = f.n === null
    ? f.tags !== null ? `${positions(f.tags)} operating positions in parking tag operations, with no figure per position` : 'no staffing measure'
    : `${positions(f.n)} operating positions${f.estimated.length ? ' (partly estimated)' : ''}, pay of ${dollars(p.ppp ?? 0)} and support of ${dollars(p.spp ?? 0)} per position, ${staffDollars(c, f.year, scale)}` +
      (f.tags !== null ? `; ${tagsLine(f.tags)}` : '')
  return {
    text: `Budgetpedia Toronto, Henrik Bechmann, staffing measures from the City of Toronto's ${f.year} approved operating budget. ` +
      `${selection}: ${figures}. From ${c.staffing.file} (${c.staffing.produced_on}), from the City's counts of positions and its detailed budget.` +
      `${groupings ? ` ${groupings}.` : ''} ${VERSION_WORDS}.`,
    url: location.href,
    after: retrieved(),
  }
}

interface Props {
  c: Common
  f: StaffFigures
  selection: string
  scale: Scale
  groupings: string
  onCite: (ct: Citation) => void
}

export function StaffBlock({ c, f, selection, scale, groupings, onCite }: Props) {
  const p = perPosition(c, f, scale)
  const citation = staffCitation(c, f, selection, scale, groupings)
  const notes = [estimateWords(f) && `* ${estimateWords(f)}`, ...f.notes, leftWords(f)].filter(Boolean)
  return (
    <section className="panel staff" aria-label="Staff">
      <h2>Staff, {f.year}: {selection}</h2>
      {f.n !== null && (
        <table className="fig">
          <tbody>
            <tr><th>Operating positions</th><td className="n">{positions(f.n)}<Est f={f} /></td></tr>
            <tr><th>Pay per position</th><td className="n">{dollars(p.ppp ?? 0)}<Est f={f} /></td></tr>
            <tr><th>Support per position</th><td className="n">{dollars(p.spp ?? 0)}<Est f={f} /></td></tr>
          </tbody>
        </table>
      )}
      {f.n !== null && f.tags !== null && <p className="small">{tagsLine(f.tags).replace(/^p/, 'P')}.</p>}
      {f.n === null && f.tags !== null && <p>{positions(f.tags)} operating positions in parking tag operations, with no figure per position.</p>}
      {f.n === null && f.tags === null && <p>No staffing measure here. {f.none}</p>}
      <ul className="notes small">
        {notes.map(n => <li key={n}>{n}</li>)}
        {f.n !== null && <li>Approved budgets, not actual staffing: positions the budget pays for, {staffDollars(c, f.year, scale)}. {STAFF_TERMS}{scale.per100k ? ' Per 100,000 population doesn\'t apply to these.' : ''}</li>}
        <li className="soft">Source: <a href={staffFileLink(c)}>{c.staffing.file}</a> ({c.staffing.produced_on}). About this dashboard explains the measures and their weak points.</li>
      </ul>
      <div className="pfoot">
        <span />
        <button onClick={() => onCite(citation)}>Cite</button>
      </div>
      <CiteLine c={citation} />
    </section>
  )
}
