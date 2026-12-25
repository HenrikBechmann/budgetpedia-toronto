// The two measures of all the money (cbrief-055): "Where all the money comes from" and "Where all the money goes".
// Stacked bars of equal length with every amount positive, each beside its table. The arithmetic is in allmoney.ts.
// Some fills are pale, so a table is always shown with a chart: the figures never depend on the colours.

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { BookNet } from './data'
import type { AllMoney, Flow, Kid, ListRow, Part } from './allmoney'
import { comparison, PART_FROM, PARTS, subLines, TO } from './allmoney'
import type { Citation, Step } from './model'
import { cents, display, FLOW_NAMES, money, pct } from './model'
import { FONT, textWidth } from './Chart'
import { CiteLine, download } from './Dialogs'
import type { Unit } from './Panel'
import { cap, unitWords } from './Panel'
import { PHONE } from './phone'
import { Seg } from './Seg'
import { VERSION_WORDS } from './version'
import { YearBox } from './YearBox'

const INK = '#1c2733'
const FLOWS: Flow[] = ['from', 'to']

// The words of the brief's part 4. None may say that a given tax pays for a given program.
const LINE: Record<Flow, [string, string]> = {
  from: ['Revenues, plus money from reserves, from other City programs, and from taxes and general revenue.', 'Revenues, plus money from reserves.'],
  to: ['Expenses, plus money for reserves and capital, borrowing repaid, and costs and money passed on to other City programs.',
    'Expenses, plus money for reserves and capital, and borrowing repaid.'],
}
/** What a bar counts. The whole City has no other City programs outside it. */
export const flowLine = (flow: Flow, city: boolean) => LINE[flow][city ? 1 : 0]
export const POOL = "Most taxes go into one pool, so this doesn't say that a given tax pays for a given program."
export const WORKED_OUT = "Taxes and general revenue is Budgetpedia's calculation."
export const ALL_ROWS = "These are all of the selection's rows: revenue, expense and transfer. “Taxes and general revenue” is worked out from them, and has no rows of its own in a program."
const NOTHING = "There is nothing to show: the selection's costs and the amounts taken off them add up to zero."

/**
 * What to say about the remainder. Only one program can be held against the City's budget book, and only where
 * mappings/program-book-net.csv says how it compares (book).
 */
export function remainderWords(a: AllMoney, book: BookNet | undefined): string[] {
  const out: string[] = []
  const one = a.scope === 'program' ? book : undefined
  if (a.scope !== 'city' && a.remainder >= PART_FROM) {
    out.push('Taxes and general revenue is what a program needs once its other money is counted. ' + (
      one === 'matches' ? "We work it out, and it matches the program's net budget in the City's budget book."
        : one === 'subsidy' ? "We work it out. The City's budget book lists the subsidy to Toronto Community Housing on a line of its own, and we count it here."
          : one === 'subsidy together' ? "We work it out. In 2022 this program alone doesn't match the City's budget book. The Housing Secretariat and Shelter together do, once the subsidy to Toronto Community Housing, which the book lists on a line of its own, is added."
            : 'We work it out.'))
  }
  if (a.scope !== 'city' && a.to[TO.gen] >= PART_FROM) {
    out.push('To general revenue is what a program has left once everything that it uses is counted. ' + (
      one === 'matches' ? "We work it out, and it matches the program's net budget in the City's budget book." : 'We work it out.'))
  }
  out.push(POOL)
  return out
}

const roundsToZero = (v: number, u: Unit) => Number((v / u.div).toFixed(u.digits)) === 0
/** Money in the panel's unit, or in its own where it would show as zero there. */
const inUnit = (v: number, u: Unit) => (roundsToZero(v, u) && Math.abs(v) >= 0.5 ? money(v) : money(v, u))
/** A bare number in the panel's unit, for a table whose heading names the unit: a dash where it rounds to zero. */
const plain = (v: number, u: Unit) => {
  if (roundsToZero(v, u)) return '–'
  const n = Number((v / u.div).toFixed(u.digits))
  return `${n < 0 ? '−' : ''}${Math.abs(n).toLocaleString('en-CA', { minimumFractionDigits: u.digits, maximumFractionDigits: u.digits })}`
}
/** A total in a table of bare numbers: never a dash for something that is there. */
const plainTotal = (v: number, u: Unit) => (roundsToZero(v, u) && v >= 0.5 ? `<${(10 ** -u.digits).toFixed(u.digits)}` : plain(v, u))
const share = (s: number) => (s > 0 && s < 0.0005 ? '<0.1%' : pct(s))
const wholePct = (s: number) => (s > 0 && s < 0.005 ? '<1%' : `${Math.round(s * 100)}%`)
/** A short figure for the top of a narrow column: "18.6B", "612M", "4.2M", "310K". */
export function compact(v: number): string {
  const a = Math.abs(v), s = v < 0 ? '−' : ''
  if (a >= 1e9) return `${s}${(a / 1e9).toFixed(1)}B`
  if (a >= 1e8) return `${s}${Math.round(a / 1e6)}M`
  if (a >= 1e6) return `${s}${(a / 1e6).toFixed(1)}M`
  if (a >= 1e3) return `${s}${Math.round(a / 1e3)}K`
  return `${s}${Math.round(a)}`
}
const q = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v)
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1)

export interface Piece { name: string; fill: string; dark: boolean; value: number }

/** The parts of a bar that have something in them, scaled. */
export const segsOf = (parts: Part[], v: number[], f: number): Piece[] =>
  parts.map((x, i) => ({ name: x.name, fill: x.fill, dark: x.dark, value: v[i] * f, raw: v[i] })).filter(s => s.raw >= PART_FROM)

interface StackProps {
  segs: Piece[]
  total: number
  /** What the bar is, for a screen reader. */
  name: string
  /** The figure to put on a part, if it fits. */
  label: (v: number, share: number) => string
  /** The amount as the pointer or the keyboard shows it. */
  tip: (v: number) => string
  /** Across the page (x), or up it with the first part at the bottom (y). */
  dir?: 'x' | 'y'
  size?: number
  className?: string
  style?: React.CSSProperties
  /** Shows nothing for a part when it's tapped: the box below the chart does (Columns, on a phone). */
  still?: boolean
}

/**
 * A stacked bar. Its length is whatever the page gives it, so it prints and resizes without being redrawn; it measures
 * itself only to leave out a part under half a pixel and to place the words shown for a part. The style sheet shows a
 * part's figure only where it fits (.sg .lb), so that holds on paper too. One tab stop: the arrow keys move from part
 * to part, and pointing, tapping or the keyboard shows a part's name, amount and percent.
 */
export function Stack({ segs, total, name, label, tip, dir = 'x', size = 11, className = '', style, still = false }: StackProps) {
  const bar = useRef<HTMLDivElement>(null), tipEl = useRef<HTMLDivElement>(null)
  const [len, setLen] = useState(0)
  const [at, setAt] = useState<number | null>(null)
  useLayoutEffect(() => {
    const el = bar.current
    if (!el) return
    const read = () => setLen(dir === 'x' ? el.clientWidth : el.clientHeight)
    read()
    const ro = new ResizeObserver(read)
    ro.observe(el)
    return () => ro.disconnect()
  }, [dir])
  const live = segs.map((s, i) => ({ ...s, i })).filter(s => s.value > 0 && total > 0 && (!len || (s.value / total) * len >= 0.5))
  const drawn = live.reduce((x, s) => x + s.value, 0), room = Math.max(0, len - 2 * (live.length - 1))
  const laid: (typeof live[number] & { px: number; start: number })[] = []
  for (const s of live) {
    const last = laid[laid.length - 1]
    laid.push({ ...s, px: drawn ? (room * s.value) / drawn : 0, start: last ? last.start + last.px + 2 : 0 })
  }
  const cur = len > 0 ? laid.find(s => s.i === at) ?? null : null
  // Keep the words inside the chart: the nearest element marked as its bounds
  useLayoutEffect(() => {
    const t = tipEl.current
    if (!t || !cur) return
    t.style.transform = 'translateX(-50%)'
    const b = (t.closest('.stkbounds') ?? t.parentElement!).getBoundingClientRect(), r = t.getBoundingClientRect()
    let dx = 0
    if (r.right > b.right) dx = b.right - r.right
    if (r.left + dx < b.left) dx = b.left - r.left
    t.style.transform = `translateX(calc(-50% + ${dx}px))`
  })
  // A tap elsewhere puts the words away
  useEffect(() => {
    if (at === null) return
    const off = (e: PointerEvent) => { if (!bar.current?.contains(e.target as Node)) setAt(null) }
    document.addEventListener('pointerdown', off)
    return () => document.removeEventListener('pointerdown', off)
  }, [at])
  const keys = (e: React.KeyboardEvent) => {
    const fwd = dir === 'x' ? 'ArrowRight' : 'ArrowUp', back = dir === 'x' ? 'ArrowLeft' : 'ArrowDown'
    if (e.key === 'Escape') { setAt(null); return }
    if (e.key !== fwd && e.key !== back) return
    e.preventDefault()
    const j = laid.findIndex(s => s.i === at)
    setAt(laid[e.key === fwd ? Math.min(laid.length - 1, j + 1) : Math.max(0, j - 1)]?.i ?? null)
  }
  const said = segs.filter(s => s.value > 0).map(s => `${s.name} ${tip(s.value)}, ${share(s.value / total)}`).join('; ')
  return (
    <div className={`stkw ${className}`} style={style}>
      <div ref={bar} className={`stk stk-${dir}`} tabIndex={still ? undefined : 0} role="img" aria-label={`${name}: ${said || 'nothing'}`} onKeyDown={keys}
        onFocus={still ? undefined : () => setAt(v => v ?? laid[0]?.i ?? null)} onBlur={() => setAt(null)} onPointerLeave={e => { if (e.pointerType === 'mouse') setAt(null) }}>
        {laid.map((s, j) => (
          <span key={s.i} className={'sg' + (j === laid.length - 1 ? ' last' : '') + (s.i === at ? ' on' : '')}
            style={{ flexGrow: drawn ? (s.value / drawn) * 1000 : 1, background: s.fill, color: s.dark ? INK : '#fff', fontSize: size }}
            onPointerEnter={still ? undefined : () => setAt(s.i)} onClick={still ? undefined : () => setAt(s.i)}><span className="lb">{label(s.value, s.value / total)}</span></span>
        ))}
      </div>
      <div ref={tipEl} className="stktip" aria-live="polite"
        style={cur ? (dir === 'x' ? { left: cur.start + cur.px / 2, bottom: 'calc(100% + 6px)' } : { left: '50%', bottom: cur.start + cur.px + 6 }) : undefined}>
        {cur && <><strong>{tip(cur.value)}</strong> {cur.name} · {share(cur.value / total)}</>}
      </div>
    </div>
  )
}

/** Bars in dollars, or each as percents of its own total (the link's bars=percent). */
export function BarsSeg({ percent, onChange }: { percent: boolean; onChange: (percent: boolean) => void }) {
  return <Seg label="Bars" value={percent ? 'percent' : 'dollars'} onChange={v => onChange(v === 'percent')} options={[['dollars', 'Dollars'], ['percent', 'Percent of each bar']]} />
}

/** The names of the colours: only the parts that are drawn somewhere. */
export function Legend({ parts }: { parts: Part[] }) {
  return <ul className="mleg small">{parts.map(x => <li key={x.name}><span className="msw" style={{ background: x.fill }} />{x.name}</li>)}</ul>
}

/** A row of the list under a group: some programs, and the outliner's path that selects them. */
export type KidRow = Kid & { path: string[] }
export interface MoneyList {
  rows: ListRow<KidRow>[]
  passedOn: number
  ownUse: number
  /** What each row is: "program", "group", "area". */
  levelName: string
  /** Whether the row marked "(own use)" is all of the corporate accounts together. */
  corporateGroup: boolean
}

interface Props {
  flow: Flow
  tag?: string
  active?: boolean
  onActivate?: () => void
  tint?: 'a' | 'b'
  year: number
  years: number[]
  onYear: (y: number) => void
  selection: string
  trail: Step[]
  onTrail: (n: number) => void
  scaleText: string
  a: AllMoney
  factor: number
  unit: Unit
  /** Each bar as percents of its own total, at full length. */
  percent: boolean
  /** Compare, in dollars: the scaled amounts that a full bar stands for, so that A and B are on one scale. */
  scaleTo?: number
  listTo?: number
  /** How one program's remainder compares with the City's budget book, where we have checked. */
  book?: BookNet
  /** With a filter on and nothing selected: the note that the filter's totals overlap (filterOverlapNote). */
  filterNote?: string
  list: MoneyList | null
  notes: { mark: boolean; ours: boolean; text: string }[]
  groupings: string
  fileName: string
  citation: Citation | null
  onPick: (path: string[]) => void
  onRows: () => void
  onCite: () => void
}

export function MoneyPanel(p: Props) {
  const { a, flow, unit, percent, list } = p, f = p.factor, total = a.total * f
  const crumbs = p.trail.map(s => display(s.col, s.value))
  const sel = [p.selection, ...crumbs].join(' › ')
  // In Compare a panel is half as wide, so its list is laid out as on a phone: the name above its bar
  const narrow = PHONE || !!p.tag
  const m = (v: number) => inUnit(v, unit)
  const city = a.scope === 'city'

  const bar = (k: Flow) => (
    <div className="mbar" key={`bar-${k}`}>
      <h3>{FLOW_NAMES[k]}</h3>
      <p className="sub">{flowLine(k, city)}</p>
      <div className="stkbounds">
        <Stack className="tall" segs={segsOf(PARTS[k], a[k], f)} total={total} name={`${FLOW_NAMES[k]}, ${sel}, ${p.year}`} size={12}
          label={(v, s) => (percent ? wholePct(s) : m(v))} tip={m}
          style={{ width: p.scaleTo && !percent ? `${Math.min(1, total / p.scaleTo) * 100}%` : '100%' }} />
      </div>
    </div>
  )
  const table = (k: Flow, caption: boolean) => (
    <table className="fig mparts" key={k}>
      {caption && <caption>{FLOW_NAMES[k]}</caption>}
      <thead><tr><th>Part</th><th className="n">Amount</th><th className="n">Share</th></tr></thead>
      <tbody>
        {PARTS[k].map((x, i) => a[k][i] >= PART_FROM && [
          <tr key={x.name}><th><span className="msw" style={{ background: x.fill }} />{x.name}</th><td className="n">{m(a[k][i] * f)}</td><td className="n soft">{share(a[k][i] / a.total)}</td></tr>,
          ...subLines(a, k, i).map(([n, v]) => <tr key={`${x.name}|${n}`} className="in"><th>{n}</th><td className="n">{m(v * f)}</td><td /></tr>),
        ])}
      </tbody>
      <tfoot><tr><th>Total</th><td className="n">{money(total, unit)}</td><td className="n soft">{pct(1, 0)}</td></tr></tfoot>
    </table>
  )
  const cmp = comparison(a)
  const bridge = (k: Flow) => (
    <table className="fig mbridge" key={k}>
      <caption>{FLOW_NAMES[k]}</caption>
      <tbody>
        {cmp[k].map((l, i) => (i === 0 || !roundsToZero(l.amount * f, unit)) && (
          <tr key={l.label}><th>{i === 0 ? l.label : `${l.less ? 'less' : 'plus'} ${lower(l.label)}`}</th><td className="n">{money(l.amount * f, unit)}</td></tr>
        ))}
      </tbody>
      <tfoot><tr><th>Total</th><td className="n">{money(total, unit)}</td></tr></tfoot>
    </table>
  )

  // The list: one bar for each program or group in the selection, for the measure chosen
  const parts = PARTS[flow]
  const lrows = (list?.rows ?? []).map(r => ({ r, v: r[flow].map(x => x * f), t: r.total * f, name: r.kid.name + (r.ownUse ? ' (own use)' : '') }))
  const lmax = p.listTo ?? Math.max(0, ...lrows.map(x => x.t))
  const cols = parts.map((_, i) => i).filter(i => a[flow][i] >= PART_FROM || lrows.some(x => x.r[flow][i] >= PART_FROM))
  const sums = cols.map(i => lrows.reduce((x, r) => x + r.v[i], 0)), listTotal = lrows.reduce((x, r) => x + r.t, 0)
  const between = cols.map((i, j) => a[flow][i] * f - sums[j]), bt = total - listTotal
  const showBetween = !percent && Math.abs(bt / (f || 1)) > 50000
  const totalText = (t: number) => m(t)
  const after = lrows.length ? Math.max(...lrows.map(x => textWidth(totalText(x.t), `12px ${FONT}`))) + 12 : 0
  const signed = (v: number) => (v < 0 ? `−${plain(-v, unit)}`.replace('−–', '–') : plain(v, unit))
  const corporateNote = list && list.ownUse > 0
    ? 'The City collects its taxes in the corporate accounts. ' +
      (list.corporateGroup ? 'Their bar shows only what they use themselves, such as debt charges.' : 'A bar marked “(own use)” shows only what that account uses itself.') +
      ` The other ${m(list.passedOn * f)} is in the bars of the programs that use it.`
    : ''
  const pick = (e: React.MouseEvent, path: string[]) => { e.stopPropagation(); p.onPick(path) }
  const stackOf = (x: typeof lrows[number]) => (
    <Stack segs={segsOf(parts, x.r[flow], f)} total={x.t} name={`${FLOW_NAMES[flow]}, ${x.name}, ${p.year}`}
      label={(v, s) => (percent ? wholePct(s) : plain(v, unit).replace('–', ''))} tip={m}
      style={{ width: percent ? (narrow ? '100%' : `calc(100% - ${after}px)`) : narrow ? `${lmax ? Math.min(1, x.t / lmax) * 100 : 0}%` : `calc((100% - ${after}px) * ${lmax ? Math.min(1, x.t / lmax) : 0})` }} />
  )

  const tableCsv = () => {
    const out: string[] = [q(`# ${sel}: ${FLOW_NAMES[flow].toLowerCase()}. ${p.year} approved budget, ${p.scaleText}. ${WORKED_OUT} Source: Budgetpedia Toronto, from City of Toronto budgets.${p.groupings ? ` ${p.groupings}.` : ''} ${VERSION_WORDS}. ${location.href}`)]
    for (const k of FLOWS) {
      out.push('', q(`${FLOW_NAMES[k]}: ${flowLine(k, city)}`), 'part,line,amount,share')
      PARTS[k].forEach((x, i) => {
        if (a[k][i] < PART_FROM) return
        out.push([q(x.name), '', cents(a[k][i] * f), (a[k][i] / a.total).toFixed(6)].join(','))
        for (const [n, v] of subLines(a, k, i)) out.push([q(x.name), q(n), cents(v * f), ''].join(','))
      })
      out.push(['Total', '', cents(total), a.total ? '1.000000' : ''].join(','))
    }
    for (const k of FLOWS) {
      out.push('', q(`How “${FLOW_NAMES[k]}” compares with ${k === 'from' ? 'Revenues' : 'Expenses'}`), 'line,amount')
      for (const l of cmp[k]) out.push([q(l.label), cents((l.less ? -l.amount : l.amount) * f)].join(','))
      out.push(['Total', cents(total)].join(','))
    }
    if (list && lrows.length) {
      out.push('', q(`${FLOW_NAMES[flow]}, by ${list.levelName}${percent ? ': the share of each total, and the total in dollars' : ''}`),
        [q(cap(list.levelName)), ...cols.map(i => q(parts[i].name)), 'Total'].join(','))
      for (const x of lrows) out.push([q(x.name), ...cols.map(i => (percent ? (x.t ? (x.v[i] / x.t).toFixed(6) : '') : cents(x.v[i]))), cents(x.t)].join(','))
      if (showBetween) out.push(['Less money that moves between them', ...between.map(cents), cents(bt)].join(','))
      out.push([q(sel), ...cols.map(i => (percent ? (a.total ? (a[flow][i] / a.total).toFixed(6) : '') : cents(a[flow][i] * f))), cents(total)].join(','))
      if (corporateNote) out.push(q(`# ${corporateNote}`))
    }
    // A note goes at the end of the file, as a comment line
    if (p.filterNote) out.push(q(`# ${p.filterNote}`))
    return out.join('\n') + '\n'
  }

  return (
    <section className={'panel money' + (p.active ? ' active' : '') + (p.tint ? ` tinted tint-${p.tint}` : '')} onClick={p.onActivate} aria-label={p.tag ? `Panel ${p.tag}` : 'Analysis'}>
      <div className="phead">
        {p.tag && <span className="tag" title={p.active ? 'The outliner selects for this panel' : 'Click to select for this panel'}>{p.tag}</span>}
        <label className="year">
          <span className="sr">Year</span>
          <select value={p.year} onChange={e => p.onYear(Number(e.target.value))}>
            {p.years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </label>
        <div className="trail">
          <button className="crumb" disabled={p.trail.length === 0} onClick={e => { e.stopPropagation(); p.onTrail(0) }}>{p.selection}</button>
          {crumbs.map((c, i) => (
            <span key={i}> › <button className="crumb" disabled={i === crumbs.length - 1} onClick={e => { e.stopPropagation(); p.onTrail(i + 1) }}>{c}</button></span>
          ))}
        </div>
      </div>
      <div className="ptitle">
        <h2>{FLOW_NAMES[flow]}: <span className="big">{money(total, unit)}</span></h2>
        <p className="sub">{p.year} approved budget, {p.scaleText}.</p>
      </div>
      <div className="pbody">
        {p.notes.length > 0 && (
          <ul className="pnotes small">
            {p.notes.map(n => <li key={n.text}>{n.mark ? '* ' : ''}{n.ours ? 'Our placement. ' : ''}{n.text}</li>)}
          </ul>
        )}
        {a.total < PART_FROM ? <p className="reason">{NOTHING}</p> : (
          <>
            {PHONE
              ? FLOWS.map(k => <div key={k}>{bar(k)}{table(k, false)}</div>)
              : <><div className="mbars">{FLOWS.map(bar)}</div><div className="mtables">{FLOWS.map(k => table(k, true))}</div></>}
            {remainderWords(a, p.book).map(t => <p key={t} className="small soft mnote">{t}</p>)}
            {p.filterNote && <p className="small soft mnote">{p.filterNote}</p>}
            <h3>How this compares with Revenues and Expenses</h3>
            <div className="mtables">{FLOWS.map(bridge)}</div>
          </>
        )}
        {list && lrows.length > 0 && (
          <div className="mlist">
            <h3>{FLOW_NAMES[flow]}, by {list.levelName}</h3>
            <p className="sub">
              One bar for each {list.levelName}, largest first. {percent ? `Each bar shows the percent of its own total; the total beside it is in ${lower(unitWords(unit))}.` : `${unitWords(unit)}.`}{' '}
              {PHONE ? 'Tap a name' : 'Click a row'} to select it.
            </p>
            <Legend parts={cols.map(i => parts[i])} />
            <div className={'mrows' + (narrow ? ' stacked' : '')}>
              {lrows.map(x => narrow ? (
                <div key={x.name} className={'mrow' + (PHONE ? '' : ' click')} onClick={PHONE ? undefined : e => pick(e, x.r.kid.path)}>
                  <div className="mline"><button className="rowbtn" onClick={e => pick(e, x.r.kid.path)}>{x.name}</button><span className="mtot">{totalText(x.t)}</span></div>
                  <div className="mtrack stkbounds">{stackOf(x)}</div>
                </div>
              ) : (
                <div key={x.name} className="mrow click" onClick={e => pick(e, x.r.kid.path)}>
                  <button className="rowbtn mname" title={x.name}>{x.name}</button>
                  <div className="mtrack stkbounds">{stackOf(x)}<span className="mtot">{totalText(x.t)}</span></div>
                </div>
              ))}
            </div>
            <div className="hscroll">
              <table className="fig mlisttable">
                <thead>
                  <tr>
                    <th>{percent ? `Percent of each total, and the total in ${lower(unitWords(unit))}` : unitWords(unit)}</th>
                    {cols.map(i => <th key={i} className="n wrap">{parts[i].name}</th>)}
                    <th className="n">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {lrows.map(x => (
                    <tr key={x.name}>
                      <th>{x.name}</th>
                      {cols.map(i => <td key={i} className="n">{percent ? (x.v[i] > 0 ? share(x.v[i] / x.t) : '–') : plain(x.v[i], unit)}</td>)}
                      <td className="n">{plainTotal(x.t, unit)}</td>
                    </tr>
                  ))}
                  {showBetween && (
                    <tr className="in"><th>Less money that moves between them</th>{between.map((v, j) => <td key={j} className="n">{signed(v)}</td>)}<td className="n">{signed(bt)}</td></tr>
                  )}
                </tbody>
                <tfoot>
                  <tr>
                    <th>{sel}</th>
                    {cols.map(i => <td key={i} className="n">{percent ? (a[flow][i] > 0 ? share(a[flow][i] / a.total) : '–') : plain(a[flow][i] * f, unit)}</td>)}
                    <td className="n">{plainTotal(total, unit)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
            {corporateNote && <p className="small soft mnote">{corporateNote}</p>}
          </div>
        )}
      </div>
      <div className="pfoot">
        <span className="soft">{a.rows.toLocaleString('en-CA')} rows</span>
        <button onClick={e => { e.stopPropagation(); p.onRows() }}>See the rows</button>
        <button onClick={e => { e.stopPropagation(); download(`${p.fileName}-table.csv`, tableCsv()) }}>Download the table</button>
        {a.rows > 0 && <button onClick={e => { e.stopPropagation(); p.onCite() }}>Cite</button>}
      </div>
      {p.citation && <CiteLine c={p.citation} />}
    </section>
  )
}

interface ColumnsProps {
  years: number[]
  parts: Part[]
  /** Each year's parts, before scaling; null in a year with nothing. */
  values: (number[] | null)[]
  /** Each year's factor, for the dollars chosen and per 100,000 population. */
  factors: number[]
  unit: Unit
  percent: boolean
  name: string
}

/**
 * A trend of one of the two measures: a stacked column for each year, with its total above it. Where the full totals
 * don't fit above the columns, as on a phone, they are shortened, and the table has the exact figures.
 * On a phone, a tap marks the nearest year, and a box below the chart has its amounts, as under the lines (cbrief-057).
 */
export function Columns({ years, parts, values, factors, unit, percent, name }: ColumnsProps) {
  const plot = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(0)
  const [tapped, setTapped] = useState<number | null>(null)
  const tap = (e: React.MouseEvent) => {
    const off = [...plot.current!.children].map(x => { const b = x.getBoundingClientRect(); return Math.abs((b.left + b.right) / 2 - e.clientX) })
    setTapped(years[off.indexOf(Math.min(...off))])
  }
  useLayoutEffect(() => {
    const el = plot.current
    if (!el) return
    const read = () => setW(el.clientWidth)
    read()
    const ro = new ResizeObserver(read)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const totals = values.map((v, i) => (v ? v.reduce((x, y) => x + y, 0) * factors[i] : 0)), max = Math.max(0, ...totals)
  const n = years.length, gap = w && w < 480 ? 4 : 12, slot = n && w ? (w - gap * (n - 1)) / n : 0
  const forms: [(v: number) => string, number][] = [[v => inUnit(v, unit), 11], [v => `$${compact(v)}`, 11], [compact, 11], [compact, 10]]
  const fitting = slot ? forms.findIndex(([fn, size]) => totals.every(t => !t || textWidth(fn(t), `${size}px ${FONT}`) <= slot + gap - 3)) : 0
  const form = fitting < 0 ? forms.length - 1 : fitting, [fn, size] = forms[form]
  return (
    <div className="mchart">
      <div onClick={PHONE ? tap : undefined}>
      <div className="mcols stkbounds" ref={plot} style={{ gap }}>
        {years.map((y, i) => {
          const v = values[i], t = totals[i]
          return (
            <div className={'mcol' + (y === tapped ? ' on' : '')} key={y}>
              <span className="mcoltot" style={{ fontSize: size }}>{t ? fn(t) : '–'}</span>
              {v && t > 0 && (
                <Stack dir="y" segs={segsOf(parts, v, factors[i])} total={t} name={`${name}, ${y}`}
                  label={(x, s) => (percent ? wholePct(s) : plain(x, unit).replace('–', ''))} tip={x => inUnit(x, unit)} still={PHONE}
                  style={{ height: `calc((100% - 18px) * ${percent || !max ? 1 : t / max})` }} />
              )}
            </div>
          )
        })}
      </div>
      <div className="myears" style={{ gap }} aria-hidden="true">{years.map(y => <span key={y} className={y === tapped ? 'on' : undefined}>{y}</span>)}</div>
      </div>
      {PHONE && <YearBox year={tapped} years={years.map((year, i) => {
        const v = values[i], t = totals[i]
        return { year, rows: v && t > 0 ? [
          ...segsOf(parts, v, factors[i]).map(s => ({ name: s.name, colour: s.fill, amount: inUnit(s.value, unit), share: share(s.value / t) })),
          { name: 'Total', amount: inUnit(t, unit), share: '' },
        ] : [] }
      })} />}
      {form > 0 && <p className="small soft mnote">The totals above the columns are rounded to fit. The table has the exact figures.</p>}
    </div>
  )
}
