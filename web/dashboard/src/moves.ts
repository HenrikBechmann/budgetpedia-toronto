// Notes where a service moved from one program to another (cbrief-058, part 8). The moves are the ones in
// mappings/program-scope-changes.csv; scripts/export_dashboard.py adds the names that each budget used and the service's
// expenses on both sides, and writes them into common.json. The words are here.

import type { Col, Common, Move, TrendNote, YearData } from './data'
import { label } from './data'
import type { Lens, Step } from './model'
import { ANY, codeCol, LENS_INFO, LEVELS } from './model'
import { measuredTogether } from './staffing'

/** What a note is shown with: amounts, staffing alone, or both (the measurements of Compare). */
export type MoveView = 'amounts' | 'staffing' | 'both'

/** "$83.0 million", with one decimal, as the notes give every amount. */
const million = (v: number) => `$${(v / 1e6).toLocaleString('en-CA', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} million`

/**
 * What a move means for the staffing figures. The files don't show where the staff went, so this doesn't say that they
 * moved too (Henrik, 2026-12-25). Where the counts are from before the move and the dollars from after it, the two
 * programs are measured together.
 */
function staffWords(c: Common, m: Move): string {
  const pair = measuredTogether(c, m.year), together = pair.includes(m.from) && pair.includes(m.to)
  return together
    ? `The City doesn't count staff by service. Council's ${m.year} staff counts are from before this move, and the detailed budget's pay is from after most of it, so the ${m.year} averages are for the two programs together. The two programs' staffing figures can't be compared across the change.`
    : "The City doesn't count staff by service, so the two programs' staffing figures can't be compared across the change."
}

/** "Urban Forestry moved from … to … in 2026. Its expenses were $83.0 million in 2025 and $81.5 million in 2026." */
export const moveText = (c: Common, m: Move, view: MoveView): string =>
  [moveWords(m, view), ...(view === 'amounts' ? [] : [staffWords(c, m)])].join(' ')

/** The move itself, without what it means for staffing. */
function moveWords(m: Move, view: MoveView): string {
  const part = m.stayed > 0
  const name = part ? `${m.after > m.stayed ? 'Most' : 'Part'} of ${m.old_service}` : m.old_service
  // The Office of Emergency Management is both the program and the service, so its name is there already
  const renamed = m.new_service === m.old_service || m.new_service === m.to_name ? '' : `, where it is called ${m.new_service}`
  const words = [`${name} moved from ${m.from_name} to ${m.to_name} in ${m.year}${renamed}.`]
  if (view !== 'staffing') {
    words.push(part
      ? `The service's expenses were ${million(m.before)} in ${m.year - 1}. In ${m.year} they are ${million(m.after)} in ${m.to_name} and ${million(m.stayed)} in ${m.stay_name ?? m.from_name}.`
      : `Its expenses were ${million(m.before)} in ${m.year - 1} and ${million(m.after)} in ${m.year}.`)
  }
  return words.join(' ')
}

/**
 * The programs or services that a view shows: the selection, where it's a program or a service, and its rows or lines,
 * where they are. A group is neither, whatever it holds: a move between two of its programs changes nothing in it.
 * rows: the selection's rows in each year shown.
 */
export function unitsShown(rows: { d: YearData; idx: number[] }[], lens: Lens, path: string[], drill: Step[] = [], level: Col | null = null): Set<string> {
  const at = [...LEVELS[lens].slice(0, path.length).filter((_c, i) => path[i] !== ANY), ...drill.map(s => s.col)].map(codeCol)
  const codes = (cc: Col) => {
    const out = new Set<string>()
    for (const { d, idx } of rows) for (const r of idx) out.add(label(d, cc, r))
    return out
  }
  const services = codes('service_code'), programs = codes('program_code'), out = new Set<string>()
  const add = (s: Set<string>) => s.forEach(k => out.add(k))
  // A selection with one service, or one program, is that one, whatever its level is called
  if (at.includes('service_code') || services.size === 1) add(services)
  if (!at.includes('service_code') && (at.includes('program_code') || (programs.size === 1 && LENS_INFO[lens]?.def.key_level !== 'service'))) add(programs)
  const lc = codeCol(level)
  if (lc === 'service_code') add(services)
  if (lc === 'program_code') add(programs)
  return out
}

/** The moves of some programs or services. when: whether the years shown have the move between them. */
export const movesOf = (c: Common, units: Set<string>, when: (m: Move) => boolean): Move[] =>
  c.moves.filter(m => when(m) && (units.has(m.service) || units.has(m.from) || units.has(m.to)))

/** Whether a note on years, shown on the same screen, already describes a move: a break between its two years, on its service. */
const told = (m: Move, notes: TrendNote[]) =>
  notes.some(n => n.kind === 'break' && Math.min(...n.years) === m.year - 1 && Math.max(...n.years) === m.year && n.codes?.includes(m.service))

/** The notes on years shown that take the place of a move's own note: a citation and a download carry them instead (cbrief-065). */
export const tellers = (moves: Move[], shown: TrendNote[]): TrendNote[] => shown.filter(n => moves.some(m => told(m, [n])))

export const MOVE_ID = 'move-'
/** The moves as notes on years, without the ones that another note shown already describes. */
export const moveNotes = (c: Common, moves: Move[], view: MoveView, shown: TrendNote[] = []): TrendNote[] =>
  moves.filter(m => !told(m, shown)).map(m => ({
    id: `${MOVE_ID}${m.service}-${m.year}`, kind: 'break', years: [m.year - 1, m.year], lines: [], below: [], codes: [m.service], text: moveText(c, m, view), source: '',
  }))

/**
 * The moves in a citation, without the ones that another note shown already describes. Two services that moved between the
 * same two programs in the same year share one explanation about staffing, after both (cbrief-063, part 3).
 */
export function movesCited(c: Common, moves: Move[], view: MoveView, shown: TrendNote[] = []): string[] {
  const left = moves.filter(m => !told(m, shown))
  if (view === 'amounts') return left.map(m => moveText(c, m, view))
  const same = new Map<string, Move[]>()
  for (const m of left) {
    const k = `${m.from} ${m.to} ${m.year}`
    same.set(k, [...(same.get(k) ?? []), m])
  }
  return [...same.values()].map(ms => [...ms.map(m => moveWords(m, view)), staffWords(c, ms[0])].join(' '))
}

/** More notes than this are folded under one line, so that they don't bury the others. */
export const MOVES_OPEN = 3
export const movesSummary = (n: number, when: string) => `${n} services moved between programs ${when}`
