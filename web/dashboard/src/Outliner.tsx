// The left side: the selection. It drives the panels on the right and never follows them.

import { useMemo, useState } from 'react'
import type { YearData } from './data'
import type { Lens, Measure, Node } from './model'
import { children, display, LEVELS, money } from './model'

const key = (p: string[]) => p.join('|')

interface Props {
  d: YearData
  lens: Lens
  measure: Measure
  selected: string[]
  factor: number
  onSelect: (path: string[]) => void
}

export function Outliner({ d, lens, measure, selected, factor, onSelect }: Props) {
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
  const total = top.reduce((a, n) => a + (lens === 'inputs' ? 0 : n.amount), 0)

  const name = (from: number, n: Node) => {
    const levels = LEVELS[lens]
    const parts = n.path.slice(from).map((v, i) => display(levels[from + i], v))
    return parts.filter((v, i) => i === 0 || (v !== parts[i - 1] && v !== 'Not assigned')).join(' › ')
  }

  const render = (nodes: Node[], from: number): React.ReactNode => (
    <ul role="group">
      {nodes.map(n => {
        const k = key(n.path), on = key(selected) === k, opened = n.hasChildren && isOpen(n.path)
        return (
          <li key={k} role="treeitem" aria-selected={on} aria-expanded={n.hasChildren ? opened : undefined}>
            <div className={'node' + (on ? ' on' : '')} style={{ paddingLeft: `${from * 0.9 + 0.25}rem` }}>
              {n.hasChildren
                ? <button className="twist" aria-label={opened ? 'Close' : 'Open'} onClick={() => toggle(n.path)}>{opened ? '▾' : '▸'}</button>
                : <span className="twist" />}
              <button className="pick" onClick={() => onSelect(n.path)} title={name(from, n)}>
                <span className="nm">{name(from, n)}</span>
                <span className="amt">{money(n.amount * factor)}</span>
              </button>
            </div>
            {opened && render(kids(n.path), n.path.length)}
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
          <span className="nm">City of Toronto</span>
          {lens === 'structure' && <span className="amt">{money(total * factor)}</span>}
        </button>
      </div>
      {render(top, 0)}
    </div>
  )
}
