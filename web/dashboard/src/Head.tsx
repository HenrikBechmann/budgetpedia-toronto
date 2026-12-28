// The top of a panel on the right (cbrief-058): the breadcrumb on a line of its own, with the A or B tag in Compare, then
// the year's menu beside the figure. Built once, for the amounts, the two measures of all the money, and staffing. A trend
// has the breadcrumb alone, because it shows every year (Henrik, 2026-12-28).

import { useEffect, useRef } from 'react'
import type { Level, Step } from './model'
import { display } from './model'

type Which = 'a' | 'b'

/**
 * What the next drawing of a panel's top does, once: put the focus back (the link clicked is gone, or the panel was taken
 * away while a year loaded), and pulse the breadcrumb's border. It's kept out of the components because a click can swap
 * one kind of panel for another. Nothing is asked for when the page opens, or by the Select panel, Back or Forward.
 */
let next: { side: Which; focus: 'here' | 'year'; pulse: boolean } | null = null
/** A click in a panel changed its breadcrumb. */
export const trailChanged = (side: Which) => { next = { side, focus: 'here', pulse: true } }
/** A panel's year was changed. */
export const yearChanged = (side: Which) => { next = { side, focus: 'year', pulse: false } }
/** Something else changed the view: ask for nothing. */
export const nothingChanged = () => { next = null }

export interface TrailProps {
  side: Which
  /** "A" or "B", in Compare. */
  tag?: string
  active?: boolean
  /** The selection, as the levels of the breadcrumb: the whole City or the filter's programs first (trailLevels). */
  levels: Level[]
  onLevel: (path: string[]) => void
  /** The breakdown's steps after it. A trend has none. */
  steps: Step[]
  onStep: (n: number) => void
}

export interface HeadProps extends TrailProps {
  year: number
  years: number[]
  onYear: (y: number) => void
}

/**
 * What was chosen has nothing to show for the selection: the reason, and no other figures in its place, so that a reader
 * never has to work out what the page shows (cbrief-061). head: in One panel and Compare; trail: in a trend.
 */
export function Gap({ head, trail, title, name, why, instead, tint, onActivate }: {
  head?: HeadProps
  trail?: TrailProps
  title: string
  /** What isn't available, as a sentence names it; '' where the reason says it all. */
  name: string
  why: string
  /** How to see something else. */
  instead?: string
  tint?: 'a' | 'b'
  onActivate?: () => void
}) {
  return (
    <section className={'panel' + (head?.active ? ' active' : '') + (tint ? ` tinted tint-${tint}` : '')} onClick={onActivate} aria-label={head?.tag ? `Panel ${head.tag}` : title}>
      {head ? <Head {...head} heading={title} /> : <>{trail && <Trail {...trail} />}<div className="ptitle"><h2>{title}</h2></div></>}
      <div className="pbody">
        <p>{name && `${name} isn't available here. `}{why}</p>
        {instead && <p className="soft">{instead}</p>}
      </div>
    </section>
  )
}

/** The breadcrumb, with the A or B tag in Compare. menu: the year's menu, where there is one, to give the focus back to. */
export function Trail({ side, tag, active, levels, onLevel, steps, onStep, menu }: TrailProps & { menu?: React.RefObject<HTMLSelectElement | null> }) {
  const trail = useRef<HTMLElement>(null)
  useEffect(() => {
    if (next?.side !== side) return
    const { focus, pulse } = next
    next = null
    // Only if the focus is nowhere: a reader who has moved on keeps their place
    if (!document.activeElement || document.activeElement === document.body) {
      const el = focus === 'year' ? menu?.current : trail.current?.querySelector<HTMLElement>('[aria-current]')
      el?.focus({ preventScroll: true })
    }
    const el = trail.current
    if (pulse && el && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.remove('pulse')
      void el.offsetWidth   // so that a second click soon after starts it again
      el.classList.add('pulse')
    }
  })
  const names = [
    ...levels.map(l => ({ name: l.name, bold: true, go: () => onLevel(l.path) })),
    ...steps.map((s, i) => ({ name: display(s.col, s.value), bold: false, go: () => onStep(i + 1) })),
  ]
  return (
    <div className="phead">
      {tag && <span className="tag" title={active ? 'The outliner selects for this panel' : 'Click to select for this panel'}>{tag}</span>}
      <nav className="trail" aria-label="Where you are" ref={trail} onAnimationEnd={e => e.currentTarget.classList.remove('pulse')}>
        {names.map((n, i) => (
          <span key={i} className={n.bold ? 'sel' : undefined}>
            {i > 0 && <span className="sep"> › </span>}
            {i === names.length - 1
              ? <span className="here" aria-current="location" tabIndex={-1}>{n.name}</span>
              : <button className="crumb" onClick={e => { e.stopPropagation(); n.go() }}>{n.name}</button>}
          </span>
        ))}
      </nav>
    </div>
  )
}

/** heading: what is shown, and its figure. children: the lines under it. */
export function Head({ year, years, onYear, heading, children, ...trail }: HeadProps & { heading: React.ReactNode; children?: React.ReactNode }) {
  const menu = useRef<HTMLSelectElement>(null)
  return (
    <>
      <Trail {...trail} menu={menu} />
      <div className="ptitle">
        <div className="yearline">
          <label className="year">
            <span className="sr">Year</span>
            <select ref={menu} value={year} onChange={e => onYear(Number(e.target.value))}>
              {years.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </label>
          <h2>{heading}</h2>
        </div>
        {children}
      </div>
    </>
  )
}
