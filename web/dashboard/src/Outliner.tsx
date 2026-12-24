// The left side: the selection. It drives the panels on the right and never follows them.

import { useMemo, useState } from 'react'
import type { YearData } from './data'
import type { Lens, Measure, Node } from './model'
import { ANY, children, display, isTypeLens, LENS_INFO, LEVELS, money } from './model'

const key = (p: string[]) => p.join('|')

interface Props {
  d: YearData
  lens: Lens
  measure: Measure
  selected: string[]
  factor: number
  rootName: string
  onSelect: (path: string[]) => void
  /** On a phone, a tap on a name only selects it: the arrow opens and closes it (cbrief-053). */
  arrowOnly?: boolean
}

export function Outliner({ d, lens, measure, selected, factor, rootName, onSelect, arrowOnly }: Props) {
  const [open, setOpen] = useState<Set<string>>(new Set())
  const [closed, setClosed] = useState<Set<string>>(new Set())
  // A selected item's parents are open unless the user has closed them
  const isOpen = (p: string[]) => {
    const k = key(p)
    if (closed.has(k)) return false
    return open.has(k) || (p.length < selected.length && key(selected.slice(0, p.length)) === k)
  }
  const toggle = (p: string[]) => {
    const k = key(p), now = isOpen(p)
    const o = new Set(open), c = new Set(closed)
    if (now) { o.delete(k); c.add(k) } else { o.add(k); c.delete(k) }
    setOpen(o); setClosed(c)
  }
  const cache = useMemo(() => new Map<string, Node[]>(), [d, lens, measure])
  const kids = (p: string[]) => {
    const k = key(p)
    let n = cache.get(k)
    if (!n) { n = children(d, lens, p, measure); cache.set(k, n) }
    return n
  }
  const top = kids([])
  const typeLens = isTypeLens(lens)
  const total = top.reduce((a, n) => a + (typeLens ? 0 : n.amount), 0)
  // A lens that looks programs up marks a placement that has a note with an asterisk; the note shows on hover
  const info = LENS_INFO[lens], def = info?.def
  const y = String(info?.restatedOf ? def?.restated?.year : d.year)
  // The node that first reaches the lens's code (its parent is above the program, or under By functions the service)
  // carries the mark
  const mark = (n: Node, from: number) => {
    const note = n.code && from <= info.keyAt ? def?.notes_by_code?.[y]?.[n.code] : undefined
    return note ? `${def?.ours?.[y]?.[n.code!] ? 'Our placement. ' : ''}${note}` : ''
  }

  const name = (from: number, n: Node) => {
    const levels = LEVELS[lens]
    // A level the outliner passes over (ANY) has no name
    const parts = n.full.slice(from).map((v, i) => (v === ANY ? '' : display(levels[from + i], v))).filter(v => v !== '')
    return parts.filter((v, i) => i === 0 || (v !== parts[i - 1] && v !== 'Not assigned')).join(' › ')
  }

  const render = (nodes: Node[], from: number): React.ReactNode => (
    <ul role="group">
      {nodes.map(n => {
        const k = key(n.path), on = key(selected) === k, opened = n.hasChildren && isOpen(n.path), note = mark(n, from)
        return (
          <li key={k} role="treeitem" aria-selected={on} aria-expanded={n.hasChildren ? opened : undefined}>
            <div className={'node' + (on ? ' on' : '')} style={{ paddingLeft: `${from * 0.9 + 0.25}rem` }}>
              {n.hasChildren
                ? <button className="twist" aria-label={opened ? 'Close' : 'Open'} onClick={() => toggle(n.path)}>{opened ? '▾' : '▸'}</button>
                : <span className="twist" />}
              <button className="pick" onClick={() => { onSelect(n.path); if (n.hasChildren && !arrowOnly) toggle(n.path) }} title={note ? `${name(from, n)}\n\n* ${note}` : name(from, n)}>
                <span className="nm">{name(from, n)}{note && <sup className="mark" aria-label=" (see note)">*</sup>}</span>
                <span className="amt">{money(n.amount * factor)}</span>
              </button>
            </div>
            {opened && render(kids(n.path), n.full.length)}
          </li>
        )
      })}
    </ul>
  )

  return (
    <div className="tree" role="tree" aria-label="Selection">
      <div className={'node root' + (selected.length === 0 ? ' on' : '')}>
        <span className="twist" />
        <button className="pick" onClick={() => onSelect([])}>
          <span className="nm">{rootName}</span>
          {!typeLens && <span className="amt">{money(total * factor)}</span>}
        </button>
      </div>
      {render(top, 0)}
      {def?.notes.filter(n => n.lens).map(n => <p key={n.id} className="lnote small">{n.text}</p>)}
    </div>
  )
}
