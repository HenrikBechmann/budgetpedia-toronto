// The measurements panel below a comparison: the same measures for both sides, and the difference.

import { breakable } from './breakable'
import { Away } from './Away'
import type { Group, Scale } from './model'
import type { Col, Common } from './data'
import { cents, CHARGES_NAME, display, money, NO_CHANGE, NO_SHARES, pct, unitFor } from './model'
import type { TrendNote } from './data'
import type { Unit } from './Panel'
import { cap } from './Panel'
import type { StaffFigures } from './staffing'
import { dollars, estimateWords, leftWords, partWords, perPosition, positions, positionsText, scaledPositions, STAFF_AVERAGES, staffDollars, staffFileLink, STAFF_NAMES, STAFF_TERMS, STAFF_TOTAL_TERMS, staffName } from './staffing'
import { download } from './Dialogs'

export interface SideFigures {
  tag: string
  title: string          // e.g. "2026, Toronto Public Health"
  amount: number         // in the chosen scale
  charges: number | null // internal charges among the expenses, scaled, where there are any
  share: number | null   // of the City's total for the measure, same year
  per100k: number        // in the chosen dollars
  groups: Group[] | null // scaled
}

interface Props {
  a: SideFigures
  b: SideFigures
  unit: Unit
  level: Col | null
  levelName: string | null
  measureName: string
  hint?: string
  shareName?: string    // "Share of the City's total", or of the filter's programs
  shares: boolean       // false under net operating and internal transfers
  changeFrom: (b: number) => boolean   // whether a percentage change from B's amount (scaled) is shown
  yearNotes: { kind: TrendNote['kind']; years: number[]; text: string; link?: string; linkYear?: string; moved?: boolean }[]   // years that can't be compared simply
  /** Staffing measures for A and B: null on a side where they aren't given (cbrief-042). */
  staff: { c: Common; scale: Scale; a: StaffFigures | null; b: StaffFigures | null; first: boolean }   // first: Figures is Staffing, so its rows come first
  /** The two measures of all the money (cbrief-055): a row for each part of the bar, scaled. */
  parts?: { name: string; a: number; b: number }[]
  /** Those rows as shares of each side's bar, with the difference in points. */
  percent?: boolean
  /** A or B can't have the measure chosen, so there are no amounts to compare: only staffing (cbrief-061). */
  noAmounts?: boolean
  /** More notes under the table. */
  extra?: string[]
  fileName: string      // without "-measurements.csv"
  csvHead: string       // the comment line at the top of the downloaded table
}

const partNames = (f: StaffFigures) => f.parts.map(x => x.code).sort().join(' ')
const PARTS_DIFFER = "A and B don't leave out the same programs, so their staffing figures don't cover the same ones."

/** A difference with its sign: "−12.5" or "+3", never "−0". */
function signed(v: number, fmt: (x: number) => string, digits: number): string {
  const n = Number(v.toFixed(digits))
  return n === 0 ? fmt(0) : `${n < 0 ? '−' : '+'}${fmt(Math.abs(n))}`
}
const q = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v)
const num = (v: number | null, digits = 2) => (v === null || !isFinite(v) ? '' : (Math.abs(v) < 0.5 * 10 ** -digits ? 0 : v).toFixed(digits))

const diffPct = (a: number, b: number) => (b === 0 ? null : (a - b) / Math.abs(b))

// A part too small for the table's unit is shown in a smaller one, as in the panel's own table, so no row reads "$0.0M" all the way across
const fine = (v: number, u: Unit) => (Number((v / u.div).toFixed(u.digits)) === 0 && Math.abs(v) >= 0.5 ? money(v) : money(v, u))

export function Metrics({ a, b, unit, level, levelName, measureName, hint, shareName = "Share of the City's total", shares, changeFrom, yearNotes, staff, parts = [], percent = false, noAmounts = false, extra = [], fileName, csvHead }: Props) {
  const small = unitFor(Math.max(Math.abs(a.per100k), Math.abs(b.per100k)))
  // Percentage changes from a negative or very small amount are hidden, with a note (Henrik, 2026-12-22)
  // And to a negative one: $12.2 million to −$0.7 million isn't a fall of 106% (cbrief-048, item 9)
  const changes = (av: number, base: number) => av >= 0 && changeFrom(base)
  const change = (av: number, bv: number, base: number) => (changes(av, base) ? pct(diffPct(av, bv)) : '–')
  // Charges between units: a row where either side has some
  const charged = a.charges !== null || b.charges !== null, ca = a.charges ?? 0, cb = b.charges ?? 0
  const cUnit = unitFor(Math.max(Math.abs(ca), Math.abs(cb)))
  const rows: { name: string; av: string; bv: string; dv: string; pv: string; part?: boolean }[] = [
    { name: measureName, av: money(a.amount, unit), bv: money(b.amount, unit), dv: money(a.amount - b.amount, unit), pv: change(a.amount, b.amount, b.amount) },
    ...(charged ? [{ name: CHARGES_NAME, av: money(ca, cUnit), bv: money(cb, cUnit), dv: money(ca - cb, cUnit), pv: change(ca, cb, cb) }] : []),
    {
      name: shareName, av: shares ? pct(a.share) : '–', bv: shares ? pct(b.share) : '–',
      dv: shares && a.share !== null && b.share !== null ? points(a.share - b.share) : '–', pv: '',
    },
    { name: 'Per 100,000 population', av: money(a.per100k, small), bv: money(b.per100k, small), dv: money(a.per100k - b.per100k, small), pv: change(a.per100k, b.per100k, b.amount) },
    // The parts of a bar: amounts, or with percent, each side's share of its own bar
    ...parts.map(x => {
      const sa = a.amount ? x.a / a.amount : null, sb = b.amount ? x.b / b.amount : null
      return percent
        ? { name: x.name, av: pct(sa), bv: pct(sb), dv: sa !== null && sb !== null ? points(sa - sb) : '–', pv: '', part: true }
        : { name: x.name, av: fine(x.a, unit), bv: fine(x.b, unit), dv: fine(x.a - x.b, unit), pv: change(x.a, x.b, x.b), part: true }
    }),
  ]
  let matched: { value: string; label: string; a: number | null; b: number | null }[] = []
  if (!noAmounts && a.groups && b.groups && level) {
    // Matched by the label as shown, so that a stray space in one year doesn't split an item in two
    const m = new Map<string, { value: string; label: string; a: number | null; b: number | null }>()
    const shown = (v: string) => display(level, v).replace(/\s+/g, ' ').trim()
    for (const g of a.groups) m.set(shown(g.value), { value: shown(g.value), label: shown(g.value), a: g.amount, b: null })
    for (const g of b.groups) {
      const e = m.get(shown(g.value))
      if (e) e.b = g.amount
      else m.set(shown(g.value), { value: shown(g.value), label: shown(g.value), a: null, b: g.amount })
    }
    matched = [...m.values()].sort((x, y) => Math.abs((y.a ?? 0) - (y.b ?? 0)) - Math.abs((x.a ?? 0) - (x.b ?? 0)))
  }
  // Staffing: only where both sides are whole programs, groups of programs or the whole City
  const sa = staff.a, sb = staff.b, both = !!sa && !!sb
  const pa = sa ? perPosition(staff.c, sa, staff.scale) : null, pb = sb ? perPosition(staff.c, sb, staff.scale) : null
  // Positions per 100,000 population, with one decimal for both sides, or two where both are below 10
  const per: Scale = { ...staff.scale, per100k: true }
  const rate = (f: StaffFigures, n: number | null) => (n === null ? null : scaledPositions(staff.c, f.year, n, per))
  const rateDigits = both && Math.max(rate(sa!, sa!.n) ?? 0, rate(sb!, sb!.n) ?? 0) >= 10 ? 1 : 2
  const rateText = (v: number) => v.toLocaleString('en-CA', { minimumFractionDigits: rateDigits, maximumFractionDigits: rateDigits })
  const sRows: { name: string; a: number | null; b: number | null; fmt: (v: number) => string; digits: number; star: [boolean, boolean] }[] = both ? [
    { name: STAFF_NAMES.positions, a: sa!.n, b: sb!.n, fmt: positions, digits: 1, star: [sa!.estimated.length > 0, sb!.estimated.length > 0] },
    // Always given, as the amounts' row is
    { name: staffName('positions', per), a: rate(sa!, sa!.n), b: rate(sb!, sb!.n), fmt: rateText, digits: rateDigits, star: [sa!.estimated.length > 0, sb!.estimated.length > 0] },
    { name: STAFF_NAMES.pay, a: pa!.ppp, b: pb!.ppp, fmt: dollars, digits: 0, star: [sa!.estimated.length > 0, sb!.estimated.length > 0] },
    { name: STAFF_NAMES.support, a: pa!.spp, b: pb!.spp, fmt: dollars, digits: 0, star: [sa!.estimated.length > 0, sb!.estimated.length > 0] },
    { name: STAFF_NAMES.total, a: pa!.total, b: pb!.total, fmt: dollars, digits: 0, star: [sa!.estimated.length > 0, sb!.estimated.length > 0] },
  ] : []
  const sChange = (x: number | null, y: number | null) => (x === null || y === null || y <= 0 ? null : (x - y) / y)
  const staffNotes = both ? [
    ...(['A', 'B'] as const).flatMap(t => {
      const f = t === 'A' ? sa! : sb!
      return [estimateWords(f), partWords(f), ...f.notes, leftWords(f), f.n === null && f.tags === null ? `No staffing measure: ${f.none}` : '']
        .filter(Boolean).map(w => `${t}: ${w}`)
    }),
    // Two groups of the City groupings, or one in two years, can leave out different programs (cbrief-058, part 4)
    ...(partNames(sa!) !== partNames(sb!) ? [PARTS_DIFFER] : []),
  ] : []
  const tags = both && (sa!.tags !== null || sb!.tags !== null)
  const csv = () => {
    const lines = [q(`# ${csvHead}`), 'measure,A,B,A less B,change']
    const ch = (x: number, y: number, base: number) => (changes(x, base) && y !== 0 ? num((x - y) / Math.abs(y), 6) : '')
    const amounts: string[] = [], staffing: string[] = []
    amounts.push([q(measureName), cents(a.amount), cents(b.amount), cents(a.amount - b.amount), ch(a.amount, b.amount, b.amount)].join(','))
    if (charged) amounts.push([q(CHARGES_NAME), cents(ca), cents(cb), cents(ca - cb), ch(ca, cb, cb)].join(','))
    if (shares) amounts.push([q(shareName), num(a.share, 6), num(b.share, 6), a.share !== null && b.share !== null ? num(a.share - b.share, 6) : '', ''].join(','))
    amounts.push(['Per 100,000 population', cents(a.per100k), cents(b.per100k), cents(a.per100k - b.per100k), ch(a.per100k, b.per100k, b.amount)].join(','))
    for (const x of parts) {
      const sa = a.amount ? x.a / a.amount : null, sb = b.amount ? x.b / b.amount : null
      amounts.push(percent
        ? [q(`${x.name}, share of the bar`), num(sa, 6), num(sb, 6), sa !== null && sb !== null ? num(sa - sb, 6) : '', ''].join(',')
        : [q(x.name), cents(x.a), cents(x.b), cents(x.a - x.b), ch(x.a, x.b, x.b)].join(','))
    }
    for (const r of sRows) {
      staffing.push([q(r.name + (r.star.some(Boolean) ? ' (estimated in part)' : '')), num(r.a, r.digits), num(r.b, r.digits),
        r.a !== null && r.b !== null ? num(r.a - r.b, r.digits) : '', num(sChange(r.a, r.b), 6)].join(','))
    }
    if (tags) {
      staffing.push(['Positions in parking tag operations (no measure)', num(sa!.tags, 1), num(sb!.tags, 1), '', ''].join(','))
      staffing.push([q('Positions in parking tag operations per 100,000 population (no measure)'), num(rate(sa!, sa!.tags), 2), num(rate(sb!, sb!.tags), 2), '', ''].join(','))
    }
    lines.push(...(noAmounts ? staffing : staff.first ? [...staffing, ...amounts] : [...amounts, ...staffing]))
    if (sRows.length) lines.push(q(`# Staffing: ${staffDollars(staff.c, sa!.year, staff.scale).replace(/ of \d{4}$/, ' of each year')}, from ${staff.c.staffing.file} (${staff.c.staffing.produced_on}). ${STAFF_TERMS} ${STAFF_TOTAL_TERMS}`))
    for (const n of [...staffNotes, ...extra, ...yearNotes.filter(x => x.moved).map(x => x.text)]) lines.push(q(`# ${n}`))
    return lines.join('\n') + '\n'
  }
  const amountRows = (noAmounts ? [] : rows).map(r => <tr role="row" key={r.name} className={r.part ? 'in' : undefined}><th role="rowheader">{r.name}</th><td role="cell" className="n">{r.av}</td><td role="cell" className="n">{r.bv}</td><td role="cell" className="n">{r.dv}</td><td role="cell" className="n">{r.pv}</td></tr>)
  const tagRow = (name: string, x: number | null, y: number | null, fmt: (v: number) => string) => (
    <tr role="row" key={name} className="other"><th role="rowheader">{name}</th>
      <td role="cell" className="n">{x === null ? '–' : fmt(x)}</td><td role="cell" className="n">{y === null ? '–' : fmt(y)}</td><td role="cell" className="n"></td><td role="cell" className="n"></td></tr>
  )
  const staffRows = [
    ...sRows.map(r => (
      <tr role="row" key={r.name} className="staffrow">
        <th role="rowheader">{r.name}</th>
        <td role="cell" className="n">{r.a === null ? '–' : r.fmt(r.a)}{r.a !== null && r.star[0] && <abbr className="est" title={estimateWords(sa!)}>*</abbr>}</td>
        <td role="cell" className="n">{r.b === null ? '–' : r.fmt(r.b)}{r.b !== null && r.star[1] && <abbr className="est" title={estimateWords(sb!)}>*</abbr>}</td>
        <td role="cell" className="n">{r.a === null || r.b === null ? '–' : signed(r.a - r.b, r.fmt, r.digits)}</td>
        <td role="cell" className="n">{pct(sChange(r.a, r.b))}</td>
      </tr>
    )),
    ...(tags ? [
      tagRow('Positions in parking tag operations, with no measure', sa!.tags, sb!.tags, positions),
      tagRow('Those positions per 100,000 population', rate(sa!, sa!.tags), rate(sb!, sb!.tags), v => positionsText(v, per)),
    ] : []),
  ]
  const hidden = !noAmounts && (!changes(a.amount, b.amount) || (charged && !changes(ca, cb)) || matched.some(x => x.a !== null && x.b !== null && !changes(x.a, x.b)) ||
    (!percent && parts.some(x => !changes(x.a, x.b))))
  return (
    <section className="panel metrics" aria-label="Measurements">
      <h2>Measurements: A compared with B</h2>
      {hint && <p className="hint">{hint}</p>}
      {/* The A and B headings wrap; a table still too wide scrolls inside its own box (cbrief-041, added item). On a phone
          each measure takes three lines instead (.stack, in index.css). A browser no longer reads that layout as a table, so
          the roles say that it is one (cbrief-054). */}
      <div className="hscroll"><table className="fig stack" role="table">
        <thead role="rowgroup">
          <tr role="row"><th role="columnheader"></th><th role="columnheader" className="n wrap">A: {breakable(a.title)}</th><th role="columnheader" className="n wrap">B: {breakable(b.title)}</th><th role="columnheader" className="n">A less B</th><th role="columnheader" className="n">Change</th></tr>
        </thead>
        <tbody role="rowgroup">
          {staff.first ? staffRows : amountRows}
          {staff.first ? amountRows : staffRows}
        </tbody>
      </table></div>
      {both && (
        <p className="small soft">
          Staffing: approved positions, not actual staffing; averages {staffDollars(staff.c, sa!.year, staff.scale).replace(/ of \d{4}$/, ' of each year')}. {STAFF_AVERAGES} {STAFF_TERMS} {STAFF_TOTAL_TERMS}{' '}
          Source: <Away href={staffFileLink(staff.c)}>{staff.c.staffing.file}, on GitHub</Away>.
        </p>
      )}
      <div className="pfoot">
        <span />
        <button onClick={() => download(`${fileName}-measurements.csv`, csv())}>Download the table</button>
      </div>
      {matched.length > 0 && (
        <>
          <h3>By {levelName}, largest differences first</h3>
          <p className="sub">Compare matches items by name, so a renamed item shows up twice. Trend follows it as one line.</p>
          <div className="hscroll"><table className="fig stack" role="table">
            <thead role="rowgroup"><tr role="row"><th role="columnheader">{cap(levelName ?? '')}</th><th role="columnheader" className="n">A</th><th role="columnheader" className="n">B</th><th role="columnheader" className="n">A less B</th><th role="columnheader" className="n">Change</th></tr></thead>
            <tbody role="rowgroup">
              {matched.map(x => (
                <tr role="row" key={x.value}>
                  <td role="rowheader">{x.label}</td>
                  <td role="cell" className="n">{x.a === null ? '–' : money(x.a, unit)}</td>
                  <td role="cell" className="n">{x.b === null ? '–' : money(x.b, unit)}</td>
                  <td role="cell" className="n">{money((x.a ?? 0) - (x.b ?? 0), unit)}</td>
                  <td role="cell" className="n">{x.a === null || x.b === null ? (x.a === null ? 'only in B' : 'only in A') : change(x.a, x.b, x.b)}</td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </>
      )}
      {(!shares || hidden || yearNotes.length > 0 || staffNotes.length > 0 || extra.length > 0) && (
        <ul className="notes small">
          {staffNotes.map(n => <li key={n}>{n}</li>)}
          {extra.map(n => <li key={n}>{n}</li>)}
          {!shares && <li>{NO_SHARES}</li>}
          {hidden && <li>{NO_CHANGE}</li>}
          {yearNotes.map(n => (
            <li key={n.text}><strong>{n.kind === 'break' ? `Between ${n.years[0]} and ${n.years[1]}` : n.years.join(', ')}:</strong> {n.text} {n.link && <span className="soft">Source: <Away href={n.link}>the {n.linkYear} explanation page, on GitHub</Away>.</span>}</li>
          ))}
        </ul>
      )}
    </section>
  )
}

/** A difference of shares in points, rounded before its sign is decided, so never "−0.0 points". */
function points(d: number): string {
  const v = Number((d * 100).toFixed(1))
  return `${v < 0 ? '−' : ''}${Math.abs(v).toFixed(1)} points`
}
