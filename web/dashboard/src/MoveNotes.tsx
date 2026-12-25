// The notes on services that moved between programs, in One panel in the year of the move (moves.ts; cbrief-058, part 8).

import { MOVES_OPEN, movesSummary } from './moves'

export function MoveNotes({ notes, year }: { notes: string[]; year: number }) {
  if (!notes.length) return null
  const list = <ul className="notes small moves">{notes.map(n => <li key={n}>{n}</li>)}</ul>
  return notes.length > MOVES_OPEN
    ? <details className="small moves" onClick={e => e.stopPropagation()}><summary>{movesSummary(notes.length, `in ${year}`)}</summary>{list}</details>
    : list
}
