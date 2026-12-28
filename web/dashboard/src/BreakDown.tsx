// Further breakdown, by lens (Break down until 1.7.2): the lens that gives the parts of a selection. One panel, Compare and Trend all show the same buttons, in the
// same order, and grey out the ones that have nothing to show, with the reason (cbrief-065; Henrik, 2026-12-27).

import type { Lens } from './model'
import { baseOf, groupingsOf, LENS_INFO, LENSES, listWords } from './model'
import { Seg } from './Seg'

interface BreakDownProps {
  lens: Lens                              // the lens on, with its grouping
  onLens: (lens: Lens) => void
  /** The grouping that a lens's button brings back: the one last chosen for it. */
  kept: (base: Lens) => Lens
  reasons: Partial<Record<Lens, string>>  // the lenses greyed out, each with its reason
  /** Why the whole choice has no effect now. unsaid: the page says it elsewhere. */
  off?: string
  unsaid?: boolean
  /** With off: the lens that still works, as the way back (cbrief-068). */
  except?: Lens
  /** Why the grouping can't be changed here, while the buttons say their own reasons. */
  groupingOff?: string
  /** The choice of structure, beside the grouping, where the lens has one. */
  years?: React.ReactNode
  children?: React.ReactNode
}

export function BreakDown({ lens, onLens, kept, reasons, off, unsaid, except, groupingOff, years, children }: BreakDownProps) {
  const offLenses = LENSES.filter(l => reasons[l.id] !== undefined && l.base !== baseOf(lens)).map(l => l.id)
  // Lenses with the same reason share one sentence
  const said = new Map<string, string[]>()
  offLenses.forEach(id => said.set(reasons[id]!, [...(said.get(reasons[id]!) ?? []), LENS_INFO[id].label]))
  return (
    <div className="rhead">
      <Seg label="Further breakdown, by lens" name="breakdown" value={baseOf(lens)} onChange={v => v !== baseOf(lens) && onLens(kept(v))}
        options={LENSES.map(l => [l.id, l.label])} disabled={offLenses} reasons={reasons} off={off} except={except} />
      <Grouping lens={lens} onChange={onLens} off={off ?? groupingOff} />
      {years}
      {off ? !unsaid && <span className="soft small">{off}.</span>
        : [...said].map(([why, names]) => <span key={why} className="soft small">{listWords(names)}: {why}</span>)}
      <div className="under">{children}</div>
    </div>
  )
}

/** The menu of a lens's groupings, where it has two or more (cbrief-043). */
export function Grouping({ lens, onChange, off }: { lens: Lens; onChange: (lens: Lens) => void; off?: string }) {
  const options = groupingsOf(lens)
  if (!options.length) return null
  return (
    <label className="ctl">
      <span>Grouping</span>
      <select value={lens} disabled={!!off} title={off} onChange={e => onChange(e.target.value)}>
        {options.map(g => <option key={g.id} value={g.id}>{g.label}</option>)}
      </select>
    </label>
  )
}

/** As published, or in the last year's structure, for a trend's lens that places programs year by year. */
export function YearsSeg({ lens, restate, onRestate, off }: { lens: Lens; restate: boolean; onRestate: (v: boolean) => void; off?: string }) {
  const R = LENS_INFO[lens]?.restated && LENS_INFO[lens].def.restated
  if (!R) return null
  return (
    <Seg label="Years" value={restate ? 'restated' : 'published'} onChange={v => onRestate(v === 'restated')} off={off}
      options={[['published', 'As published'], ['restated', `In the ${R.year} structure`]]} />
  )
}
