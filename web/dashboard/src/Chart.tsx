// The translating layer: the dashboard hands over finished figures, and this turns them into
// Vega-Lite specs. Only simple displays: sorted bars with their amounts, and lines over the years.

import { useEffect, useRef, useState } from 'react'
import embed from 'vega-embed'
import type { VisualizationSpec } from 'vega-embed'
import { logger, Warn } from 'vega'
import type { View } from 'vega'
import { PHONE } from './phone'

export const INK = '#1c2733', SOFT = '#55636f', GRID = '#e6eaee', LINE = '#d5dce2'
export const SERIES = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647']
export const FONT = 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif'

const config = {
  font: FONT,
  view: { stroke: null },
  axis: { labelColor: SOFT, titleColor: SOFT, gridColor: GRID, domainColor: LINE, tickColor: LINE, labelFontSize: 12, titleFontSize: 12, titleFontWeight: 500 },
  legend: { labelColor: INK, titleColor: SOFT, labelFontSize: 12, orient: 'bottom', title: null },
  title: { color: INK, fontSize: 14, fontWeight: 600, anchor: 'start', subtitleColor: SOFT, subtitleFontSize: 12 },
}

// Save as SVG and PNG only: no full-screen view (cbrief-042, item 11)
const actions = { export: true, source: false, compiled: false, editor: false, fullscreen: false }

export interface Bar {
  key: string; label: string; value: number; text: string
  /** Where the bars have two parts (split): the first part's amount, from zero, and each part's amount in words. */
  first?: number; firstText?: string; secondText?: string
}

interface BarsProps {
  title: string
  subtitle: string[]
  bars: Bar[]
  /** The range of the values, shared by the panels; room for the amounts is added here. */
  domain: [number, number]
  unit: string
  /** Two parts that add up to each bar, end to end from zero, each with its name and colour (cbrief-063, part 2). */
  split?: { name: string; color: string }[]
  onPick?: (key: string) => void
  onView?: (view: View | null) => void
}

/** The colour of a part of a split bar, which also gives the chart its legend. */
const partColour = (split: { name: string; color: string }[], i: number) =>
  ({ datum: split[i].name, type: 'nominal', scale: { domain: split.map(p => p.name), range: split.map(p => p.color) } })

/** Horizontal bars in the order given, each with its amount. */
export function Bars({ title, subtitle, bars, domain, unit, split, onPick, onView }: BarsProps) {
  const cursor = onPick ? 'pointer' : 'default', bar = { type: 'bar', height: { band: 0.72 }, cursor }
  const spec: VisualizationSpec = {
    $schema: 'https://vega.github.io/schema/vega-lite/v6.json',
    usermeta: { extent: domain, ...(split && { split }) },
    title: { text: title, subtitle },
    width: 'container',
    height: { step: 24 },
    data: { values: bars.map((b, i) => ({ ...b, order: i })) },
    encoding: {
      y: { field: 'label', type: 'nominal', sort: { field: 'order' }, title: null, axis: { labelLimit: 260, labelFontSize: 12, labelColor: INK, ticks: false, domain: false } },
      x: { field: 'value', type: 'quantitative', scale: { domain, nice: false }, title: unit, axis: { grid: true, tickCount: 5, format: ',~f' } },
      tooltip: [{ field: 'label', title: 'Item' }, { field: 'text', title: split ? 'Total' : 'Amount' }, ...(split ? [{ field: 'firstText', title: split[0].name }, { field: 'secondText', title: split[1].name }] : [])],
    },
    layer: [
      ...(split ? [
        { mark: bar, encoding: { x: { field: 'first', stack: null }, color: partColour(split, 0) } },
        { mark: { ...bar, cornerRadiusEnd: 4 }, encoding: { x: { field: 'value', stack: null }, x2: { field: 'first' }, color: partColour(split, 1) } },
      ] : [{ mark: { ...bar, color: SERIES[0], cornerRadiusEnd: 4 } }]),
      {
        mark: { type: 'text', align: { expr: "datum.value < 0 ? 'right' : 'left'" }, dx: { expr: 'datum.value < 0 ? -4 : 4' }, color: INK, fontSize: 12 },
        encoding: { text: { field: 'text' } },
      },
    ],
    config,
  } as VisualizationSpec
  return <Vega spec={spec} tableBelow={false} onPick={onPick} onView={onView} />
}

/**
 * A line over the years. rest: the rows not charted, added up ("Other"), whose name never gets an end year.
 * onOpen: a click on the line's name looks inside it (cbrief-061).
 */
export interface Line { name: string; values: { year: number; value: number | null; text: string }[]; color?: string; rest?: boolean; onOpen?: () => void }

/** The colour of a line that adds up the rows not charted: a neutral grey, never a series colour. */
export const OTHER = '#8a96a1'

/**
 * The lines' field names in the spec: s0, s1, … in order. The City's names are only ever shown, never used as field
 * names, because an apostrophe, a dot or a bracket in one can stop Vega-Lite from drawing (cbrief-045, item 7).
 */
const lineKey = (i: number) => `s${i}`

/** The size of a dot that stands alone, in square pixels: about 15 across, where a line's dots are 9. */
const ALONE = 180
const HEIGHT = 320, LABEL_LH = 14, LABEL_LINES = 3

/**
 * Lines over the years, each in its own colour: the line's own, or the next of SERIES in order.
 * With two or more lines, each is named at its end, in ink, with a dot of its colour; there is no legend.
 * Hovering anywhere shows a rule at the nearest year, with every line's amount for that year in the tooltip.
 * Clicking a line makes it heavier and fades the others a little; clicking it again
 * clears it, and so does a click in an empty part of the plot. More than one line can be picked.
 * Clicking a line's name looks inside it (onOpen); a name that opens nothing, such as Other, picks its line.
 * The tooltip shows each line's colour beside its name.
 * On a phone's screen there is no tooltip, and only a tap on a name does anything: it picks the line (forPhone), and a
 * button below the chart looks inside it (Henrik, 2026-12-28). The table below has the amounts, and its names open.
 * base: the lines are an index that starts at this value (100). The scale then needn't take in zero, the gridline at the
 * base is darker.
 * Every year is on the axis, and a year with no figure leaves a gap in the line (cbrief-065's review, finding A).
 */
interface LinesProps { title: string; subtitle: string[]; lines: Line[]; unit: string; base?: number; onView?: (view: View | null) => void }
export function Lines(props: LinesProps) {
  const { spec, swatches } = linesSpec(props)
  return <Vega spec={spec} swatches={swatches} picker={props.lines.length > 1 ? props.lines : undefined} onView={props.onView} />
}

/** The spec of a Lines chart, and each line's name and colour by its key. */
export function linesSpec({ title, subtitle, lines, unit, base }: LinesProps): { spec: VisualizationSpec; swatches: Swatches } {
  const keys = lines.map((_l, i) => lineKey(i))
  const colours = lines.map((l, i) => l.color ?? SERIES[i % SERIES.length])
  // A line with one year only is a single dot: drawn larger and above the other lines, so that it can be seen (cbrief-048, item 10)
  const alone = lines.map(l => l.values.filter(v => v.value !== null).length === 1)
  const values = lines.flatMap((l, i) => l.values.map(v => ({ ...v, series: keys[i], ...(alone[i] && { alone: true }) })))
  const many = keys.length > 1
  // The picked lines are a list of keys, set by the click handler in Vega below.
  const shown = (f: string) => `length(pick) == 0 || indexof(pick, ${f}) >= 0`
  const color = { field: 'series', type: 'nominal', scale: { domain: keys, range: colours }, legend: null }
  const faded = { condition: { test: shown('datum.series'), value: 1 }, value: 0.35 }
  const weight = { condition: { test: 'indexof(pick, datum.series) >= 0', value: 3.5 }, value: 2 }
  // The scale is worked out here, not by Vega, so that the names at the lines' ends can be kept apart in pixels
  const domain = niceDomain(values.flatMap(v => v.value ?? []), base ?? 0)
  const y = { field: 'value', type: 'quantitative', title: unit, scale: { domain, nice: false, zero: false }, axis: {
    tickCount: 5, format: ',~f',
    ...(base !== undefined && { gridColor: { condition: { test: `datum.value === ${base}`, value: OTHER }, value: GRID } }),
  } }
  // Each line's name goes in one column at the right, level with its last amount; a line that ended early says when
  const years = [...new Set(lines.flatMap(l => l.values.map(v => v.year)))].sort((a, b) => a - b)
  const lastYear = years[years.length - 1]
  const ends = many ? lines.flatMap((l, i) => {
    const last = [...l.values].reverse().find(v => v.value !== null)
    const label = last && last.year < lastYear && !l.rest ? `${l.name} (to ${last.year})` : l.name
    return last ? [{ series: keys[i], label, value: last.value as number }] : []
  }) : []
  const spec: VisualizationSpec = {
    $schema: 'https://vega.github.io/schema/vega-lite/v6.json',
    usermeta: { ends, domain, lastYear, years: years.length },
    title: { text: title, subtitle },
    width: 'container',
    height: HEIGHT,
    data: { values },
    params: [{ name: 'pick', value: [] }],
    encoding: {
      x: { field: 'year', type: 'ordinal', title: null, axis: { labelAngle: 0, labelPadding: 9 } }, // room for a dot at the foot of the plot
    },
    layer: [
      {
        mark: { type: 'line' },
        encoding: { y, color, opacity: faded, strokeWidth: weight },
      },
      {
        mark: { type: 'point', filled: true, size: 64, stroke: '#fff', strokeWidth: 2 },
        encoding: { y, color, opacity: faded },
      },
      ...(alone.some(Boolean) ? [{
        transform: [{ filter: 'datum.alone' }],
        mark: { type: 'point', filled: true, size: ALONE, stroke: '#fff', strokeWidth: 2 },
        encoding: { y, color, opacity: faded },
      }] : []),
      {
        // One invisible rule a year, holding every line's amount; the nearest one shows on hover.
        transform: [{ pivot: 'series', value: 'text', groupby: ['year'], op: 'max' }],
        params: [{ name: 'hover', select: { type: 'point', fields: ['year'], nearest: true, on: 'pointerover', clear: 'pointerout' } }],
        mark: { type: 'rule', color: SOFT, strokeWidth: 1 },
        encoding: {
          opacity: { condition: { param: 'hover', empty: false, value: 0.5 }, value: 0 },
          tooltip: [{ field: 'year', type: 'ordinal', title: 'Year' }, ...keys.map(k => ({ field: k, type: 'nominal', title: k }))],
        },
      },
      {
        // The points of the hovered year, drawn larger.
        transform: [{ filter: { param: 'hover', empty: false } }],
        mark: { type: 'point', filled: true, stroke: '#fff', strokeWidth: 2 },
        encoding: { y, color, size: { condition: { test: 'datum.alone', value: ALONE + 60 }, value: 110 } },
      },
    ],
    config,
  } as VisualizationSpec
  return { spec, swatches: Object.fromEntries(lines.map((l, i) => [keys[i], { name: l.name, colour: colours[i] }])) }
}

/**
 * A Lines chart as a phone's screen has it (cbrief-059): nothing shows for the year pointed at, and nothing floats over the
 * chart, not even a shortened name's tooltip, because the table below has the amounts and the whole names. Changes the
 * spec given, which is the fitted copy.
 */
function forPhone(out: any) {
  out.layer = out.layer
    .filter((l: any) => !l.params && l.transform?.[0]?.filter?.param !== 'hover')
    .map(({ encoding: { tooltip: _tip, ...encoding }, ...l }: any) => ({ ...l, encoding }))
  return out
}

/** The place of a line's name on a phone's screen: its middle and its height, in pixels from the top of the plot (endLabels). */
interface Slot { series: string; c: number; h: number }

/**
 * The line whose name was tapped, on a phone's screen; undefined for a tap anywhere else. The names' column starts just
 * past the last year's points. The nearest name counts, up to a few pixels above or below it.
 */
function tappedName(view: View, e: MouseEvent, slots: Slot[]): string | undefined {
  const svg = view.container()?.querySelector('svg')
  if (!svg) return undefined
  const box = svg.getBoundingClientRect(), [ox, oy] = view.origin(), pad = view.padding() as { left: number; top: number }
  // The origin leaves out the space around the whole chart
  const px = e.clientX - box.left - pad.left - ox, py = e.clientY - box.top - pad.top - oy
  if (px < view.signal('width') - PLOT_END + NAME_DX - 3) return undefined
  const off = (s: Slot) => Math.max(0, Math.abs(py - s.c) - s.h / 2)
  const near = [...slots].sort((a, b) => off(a) - off(b) || Math.abs(py - a.c) - Math.abs(py - b.c))[0]
  return near && off(near) <= 8 ? near.series : undefined
}
/** From the last year's points to the plot's right edge, and from those points to the dot before a name, in pixels. */
const PLOT_END = 12, NAME_DX = 9
/** The least height of a name's place on a phone's screen, so that a finger can pick it and not its neighbour. */
const FINGER = 30

/** Each line's name and colour, by its key in the spec. */
type Swatches = Record<string, { name: string; colour: string }>

/** A y scale's range that takes in every value and the base (zero, or an index's 100), rounded out to about five even steps. */
function niceDomain(vs: number[], base: number): [number, number] {
  let lo = Math.min(base, ...vs), hi = Math.max(base, ...vs)
  if (lo === hi) hi = lo + 1
  const raw = (hi - lo) / 5, mag = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= raw) ?? raw
  lo = Math.floor(lo / step + 1e-9) * step
  hi = Math.ceil(hi / step - 1e-9) * step
  return [lo, hi]
}

/**
 * The names at the lines' ends (Henrik, 2026-12-22: "one column at the right"): every line's name in one column to the
 * right of the last year, level with its line's last amount, the column kept apart as a whole. Each name is wrapped to
 * the room allowed, in at most three lines; a longer one ends with "…" and gives the whole name in a tooltip. A dot of
 * the line's colour goes before each name. The room is counted once: Vega's fit to the container takes in the names,
 * so no padding is added for them, and the years are placed so that the fit comes out exact. The plot keeps about 60% of the width: in a narrow panel the names wrap narrower.
 * Where the full years don't fit, they are shown as '19 to '26, and the axis says so.
 * On a phone's screen each name has room for a finger, and usermeta.slots says where each one is (tappedName).
 */
function endLabels(out: any, width: number, phone = false) {
  const ends: { series: string; label: string; value: number }[] = out.usermeta?.ends ?? []
  const nYears: number = out.usermeta?.years ?? 8
  const font = `12px ${FONT}`
  const AXIS = 52, DOT = 21
  // The names' column: at most 190 pixels of text, and at most 40% of the width with the dot and the axis taken off
  const room = ends.length ? Math.max(56, Math.min(190, Math.round(width * 0.4) - DOT - 8)) : 0
  const labels = ends.map(e => {
    let text = wrap(e.label, font, room)
    let tip: string | null = null
    if (text.length > LABEL_LINES) {
      text = [...text.slice(0, LABEL_LINES - 1), ellipsis(text.slice(LABEL_LINES - 1).join(' '), font, room)]
      tip = e.label
    }
    const h = text.length * LABEL_LH
    return { ...e, text, tip, h: phone ? Math.max(h, FINGER) : h, c: 0 }
  })
  const widest = labels.length ? Math.max(...labels.flatMap(l => l.text.map(x => textWidth(x, font)))) + DOT + 4 : 0
  // Year labels: '19 where the full years wouldn't have room between them
  const plot = width - AXIS - widest - 10
  const short = plot / Math.max(1, nYears) < textWidth('2026', font) + 10
  const x = out.encoding.x
  // Vega fits the chart to the panel in one pass, measuring the names where they stood before the fit. On the usual
  // band scale the last year sits half a step in from the edge, and that half step shrinks with the plot, so the
  // names ended a few pixels past the edge. A fixed margin after the last year (half a step before the first, as
  // usual) keeps the fit exact.
  const scale = labels.length ? { type: 'point', padding: 0, range: [{ expr: `width / ${2 * nYears}` }, { expr: `width - ${PLOT_END}` }] } : {}
  out.encoding = {
    ...out.encoding,
    x: {
      ...x,
      scale: { ...x.scale, ...scale },
      ...(short && { title: "Years ('19 is 2019)" }),
      axis: { ...x.axis, labelOverlap: false, ...(short && { labelExpr: `"'" + substring(toString(datum.value), 2)` }) },
    },
  }
  if (!labels.length) return out
  const [lo, hi] = out.usermeta.domain as [number, number]
  const toPx = (v: number) => HEIGHT * (1 - (v - lo) / (hi - lo))
  const toValue = (px: number) => lo + (1 - px / HEIGHT) * (hi - lo)
  labels.forEach(l => { l.c = toPx(l.value) })
  // One column: from the top, each name starts below the one above it; then, if the last runs off the bottom,
  // from the bottom up, each ends above the one below it
  const GAP = 2, FLOOR = HEIGHT + 8
  const col = [...labels].sort((a, b) => a.c - b.c)
  let bottom = -Infinity
  for (const l of col) { l.c = Math.max(l.c, bottom + GAP + l.h / 2); bottom = l.c + l.h / 2 }
  let top = FLOOR + GAP
  for (let i = col.length - 1; i >= 0; i--) {
    const l = col[i]
    l.c = Math.min(l.c, top - GAP - l.h / 2)
    top = l.c - l.h / 2
  }
  if (phone) out.usermeta = { ...out.usermeta, slots: labels.map((l): Slot => ({ series: l.series, c: l.c, h: l.h })) }
  const data = labels.map(l => ({
    // No tooltip for a name shown whole: Vega-Lite would show null as the word "null"
    series: l.series, year: out.usermeta.lastYear, text: l.text, tip: l.tip ?? '',
    // The first line is drawn at this value, so that the block of lines is centred where the name belongs
    at: toValue(l.c - (l.text.length - 1) * LABEL_LH / 2),
  }))
  const opacity = { condition: { test: 'length(pick) == 0 || indexof(pick, datum.series) >= 0', value: 1 }, value: 0.35 }
  // The lines' own y, title and axis included: a layer with no axis would take the shared axis away
  const y = { ...out.layer[0].encoding.y, field: 'at' }
  const colours = out.layer[0].encoding.color
  out.layer = [
    ...out.layer,
    {
      data: { values: data },
      mark: { type: 'text', text: '\u25cf', align: 'left', baseline: 'middle', dx: NAME_DX, fontSize: 10, cursor: 'pointer' },
      encoding: { y, color: colours, opacity },
    },
    {
      data: { values: data },
      mark: { type: 'text', align: 'left', baseline: 'middle', dx: DOT, fontSize: 12, lineHeight: LABEL_LH, color: INK, cursor: 'pointer' },
      encoding: { y, text: { field: 'text' }, opacity, tooltip: { field: 'tip', type: 'nominal' } },
    },
  ]
  return out
}

/** A line of text cut to the width, ending with "…". */
function ellipsis(text: string, font: string, width: number): string {
  if (textWidth(text, font) <= width) return text
  let t = text
  while (t.length > 1 && textWidth(t + '…', font) > width) t = t.slice(0, -1)
  return t.trimEnd() + '…'
}

/**
 * The line nearest a click in the plot, if one is within a few pixels; undefined if none is;
 * null if the click was outside the plot. A line isn't joined across a year with no figure. The hover layer lies over the lines, so this is worked out from the scales.
 */
function nearestLine(view: View, e: MouseEvent, lines: Line[]): string | undefined | null {
  const svg = view.container()?.querySelector('svg')
  if (!svg) return null
  const box = svg.getBoundingClientRect()
  const [ox, oy] = view.origin()
  const pad = view.padding() as { left: number; top: number }  // the plot starts inside the chart's own margin
  const px = e.clientX - box.left - pad.left - ox, py = e.clientY - box.top - pad.top - oy
  if (px < 0 || py < 0 || px > view.signal('width') || py > view.signal('height')) return null
  const xs = view.scale('x'), ys = view.scale('y')
  const half = xs.bandwidth ? xs.bandwidth() / 2 : 0
  let best: string | undefined, bestD = 10
  for (const l of lines) {
    const vs = l.values
    const pts = vs.map(v => (v.value === null ? null : [xs(v.year) + half, ys(v.value)] as [number, number]))
    pts.forEach((a, i) => {
      if (!a) return
      const b = pts[i + 1] ?? a
      const dx = b[0] - a[0], dy = b[1] - a[1], len = dx * dx + dy * dy
      const t = len ? Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / len)) : 0
      const d = Math.hypot(px - (a[0] + t * dx), py - (a[1] + t * dy))
      if (d < bestD) { bestD = d; best = l.name }
    })
  }
  return best
}

/**
 * The tooltip, as vega-tooltip draws it, with a dot of the line's colour before each line's name,
 * which stands in for the line's key. Lines with no amount that year are left out.
 */
function tooltipWith(swatches: Swatches) {
  return (value: any, toHtml: (v: any) => string) => {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) return toHtml(value)
    const rows = Object.entries(value)
      .filter(([, v]) => v !== undefined && v !== null && v !== 'undefined' && v !== 'null' && v !== '')
      .map(([k, v]) => {
        const dot = swatches[k] ? `<span class="swatch" style="background:${swatches[k].colour}"></span>` : ''
        return `<tr><td class="key">${dot}${toHtml(swatches[k]?.name ?? k)}</td><td class="value">${toHtml(v)}</td></tr>`
      })
    return `<table>${rows.join('')}</table>`
  }
}

/** Breaks text into lines that fit the width, measured in the chart's own font. */
let ctx: CanvasRenderingContext2D | null = null
function wrap(text: string, font: string, width: number): string[] {
  ctx ??= document.createElement('canvas').getContext('2d')
  if (!ctx || width <= 0) return [text]
  ctx.font = font
  const lines: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word
    if (line && ctx.measureText(next).width > width) { lines.push(line); line = word } else line = next
  }
  if (line) lines.push(line)
  return lines
}

/** Vega doesn't wrap titles, so the title and subtitle are broken into lines for the width available. */
function fitTitle(spec: VisualizationSpec, width: number, phone = false): VisualizationSpec {
  const t = (spec as { title?: { text: string | string[]; subtitle?: string[] } }).title
  if (!t || !width) return spec
  const room = width - 40 // the actions button sits at the top right
  const text = (Array.isArray(t.text) ? t.text : [t.text]).flatMap(x => wrap(x, `600 14px ${FONT}`, room))
  const subtitle = (t.subtitle ?? []).flatMap(x => wrap(x, `12px ${FONT}`, room))
  const out: any = { ...spec, title: { ...t, text, subtitle } }
  const extent: [number, number] | undefined = out.usermeta?.extent
  if (!extent) return phone ? forPhone(endLabels(out, width, true)) : endLabels(out, width)
  // Bars. In a narrow panel, long names would leave no room for the bars: give them at most 40% of the width.
  const labelLimit = Math.max(90, Math.min(260, Math.round(width * 0.4)))
  const names = (out.data.values as { label: string }[]).map(v => textWidth(v.label, `12px ${FONT}`))
  const plot = width - Math.min(labelLimit, Math.max(0, ...names)) - 24
  // Room for the amounts beside the bars, in pixels: the widest amount, plus a little.
  const gap = Math.max(...(out.data.values as { text: string }[]).map(v => textWidth(v.text, `12px ${FONT}`))) + 10
  const [lo, hi] = extent
  const L = lo < 0 ? gap : 0, R = hi > 0 ? gap : 0
  // On a phone's screen, a chart too narrow for names beside the bars has them above the bars instead
  if (phone && (width < NARROW || plot - L - R < 40)) return stackedBars(out, width)
  const per = (hi - lo || 1) / Math.max(40, plot - L - R)
  const domain = [lo - L * per, hi + R * per]
  const y = out.encoding.y, x = out.encoding.x
  out.encoding = {
    ...out.encoding,
    y: { ...y, axis: { ...y.axis, labelLimit } },
    x: { ...x, scale: { ...x.scale, domain }, axis: { ...x.axis, tickCount: Math.max(2, Math.floor(plot / 90)), labelOverlap: true, ...(phone && { labelFlush: flushWithin(lo, hi) }) } },
  }
  return out
}

/** Below this width, in pixels, a phone's bar chart has each name above its bar. Wider, sideways, the names have room beside the bars. */
const NARROW = 380
// A name sits close above its own bar, and well below the bar before it
const NAME_LH = 15, BAR_H = 14, NAME_TO_BAR = 1, BAR_TO_NAME = 12

/**
 * How near an end of the axis a number has to be, in pixels, to be set against its tick, not centred on it: half the
 * widest number's width, and a little. Vega fits a chart to its panel in one pass, so a number centred on a tick near the
 * end could lose a pixel or two at the edge of a phone's screen.
 */
function flushWithin(lo: number, hi: number): number {
  const w = (v: number) => textWidth(v.toLocaleString('en-CA', { maximumFractionDigits: 2 }), `12px ${FONT}`)
  return Math.ceil(Math.max(24, w(lo), w(hi)) / 2) + 6
}

/** As wrap, and a word wider than the line is broken as well, so that no name can run past the edge. */
function wrapAll(text: string, font: string, width: number): string[] {
  return wrap(text, font, width).flatMap(line => {
    const parts: string[] = []
    let rest = line
    while (rest.length > 1 && textWidth(rest, font) > width) {
      let n = rest.length - 1
      while (n > 1 && textWidth(rest.slice(0, n), font) > width) n--
      parts.push(rest.slice(0, n))
      rest = rest.slice(n)
    }
    return [...parts, rest]
  })
}

/**
 * Bars for a narrow screen (cbrief-055): each name on a line of its own above its bar, whole, and wrapped where it has to
 * be. The amount follows the bar's right end, which is the zero line for an amount below zero, so room for the amounts is
 * needed on one side only. The names then take none of the bars' width, and no name, amount or number on the axis is cut
 * at an edge or meets its neighbour. Only the chart on a phone's screen is drawn this way: the one for larger screens,
 * for print and for “Save the chart” keeps its names beside the bars. The rows differ in height, so they are placed here,
 * in pixels, and not by a scale of Vega's. The names and amounts lie across the gridlines, so each has a white edge
 * around its letters, which keeps the lines from running through them.
 */
function stackedBars(out: any, width: number): any {
  const font = `12px ${FONT}`
  // What is sure to be there: the width less the view's padding (5 on each side), its rounding (up to 5), and 2 to spare
  const plot = width - 17
  const bars = out.data.values as (Bar & { order: number })[]
  const gap = Math.max(0, ...bars.map(b => textWidth(b.text, font))) + 10
  const extent = out.usermeta.extent as [number, number]
  const lo = Math.min(0, extent[0]), hi = Math.max(0, extent[1])
  const per = (hi - lo || 1) / Math.max(40, plot - gap)
  const domain = [lo, hi + gap * per]
  let at = 6
  const values = bars.map(b => {
    const lines = wrapAll(b.label, font, plot)
    const top = at + lines.length * NAME_LH + NAME_TO_BAR
    const row = { ...b, lines, name: at, top, bottom: top + BAR_H, mid: top + BAR_H / 2, end: Math.max(0, b.value) }
    at = top + BAR_H + BAR_TO_NAME
    return row
  })
  const height = Math.max(BAR_H, at - BAR_TO_NAME + 4)
  const x0 = out.encoding.x, cursor = out.layer[0].mark.cursor
  const x = { type: 'quantitative', scale: { domain, nice: false }, title: x0.title, axis: { ...x0.axis, tickCount: Math.max(2, Math.floor(plot / 90)), labelOverlap: true, labelFlush: flushWithin(lo, hi) } }
  // A pixel for each unit, from the top
  const y = { type: 'quantitative', scale: { domain: [0, height], reverse: true, nice: false, zero: false }, axis: null }
  const end = (side: string) => ({ expr: `datum.value ${side} 0 ? 4 : 0` })
  const ys = { y: { ...y, field: 'top' }, y2: { field: 'bottom' } }
  const split = out.usermeta.split as { name: string; color: string }[] | undefined
  // Text in ink over the same text edged in white
  const text = (mark: object, encoding: object) => [
    { mark: { type: 'text', align: 'left', fontSize: 12, cursor, ...mark, color: '#fff', stroke: '#fff', strokeWidth: 3, strokeJoin: 'round' }, encoding },
    { mark: { type: 'text', align: 'left', fontSize: 12, cursor, ...mark, color: INK }, encoding },
  ]
  return {
    ...out,
    height,
    data: { values },
    encoding: { tooltip: out.encoding.tooltip },
    layer: [
      ...(split ? [
        { mark: { type: 'rect', cursor }, encoding: { x: { ...x, field: 'first' }, x2: { datum: 0 }, ...ys, color: partColour(split, 0) } },
        { mark: { type: 'rect', cursor, cornerRadiusTopRight: 4, cornerRadiusBottomRight: 4 }, encoding: { x: { ...x, field: 'value' }, x2: { field: 'first' }, ...ys, color: partColour(split, 1) } },
      ] : [{
        mark: { type: 'rect', color: SERIES[0], cursor, cornerRadiusTopRight: end('>'), cornerRadiusBottomRight: end('>'), cornerRadiusTopLeft: end('<'), cornerRadiusBottomLeft: end('<') },
        encoding: { x: { ...x, field: 'value' }, x2: { datum: 0 }, ...ys },
      }]),
      ...text({ baseline: 'middle', dx: 4 }, { x: { ...x, field: 'end' }, y: { ...y, field: 'mid' }, text: { field: 'text' } }),
      ...text({ baseline: 'top', lineHeight: NAME_LH }, { x: { value: 0 }, y: { ...y, field: 'name' }, text: { field: 'lines' } }),
    ],
  }
}

export function textWidth(text: string, font: string): number {
  ctx ??= document.createElement('canvas').getContext('2d')
  if (!ctx) return text.length * 7
  ctx.font = font
  return ctx.measureText(text).width
}

interface VegaProps {
  spec: VisualizationSpec; onPick?: (key: string) => void; swatches?: Swatches; picker?: Line[]; tableBelow?: boolean; onView?: (view: View | null) => void
  /** Told the lines picked, by name; and, for the printed copy, the lines picked in the chart on the screen. */
  onPicked?: (names: string[]) => void
  picked?: string[]
  /** The chart drawn on a phone's screen, which may be laid out for its width; never the copy that prints and is saved. */
  phone?: boolean
}

/**
 * A chart. On a phone it is drawn for the narrow screen, and a second, hidden copy at the width of the desktop layout is
 * what prints, so that Save as PDF gives the same page as from a larger screen (cbrief-053). The browser prints without
 * waiting for a chart to be redrawn, so the copy has to be there already. “Save the chart” saves the copy too.
 * Only the one on the screen is told that it is the phone's, so only its bars can be laid out for a narrow screen.
 */
function Vega(p: VegaProps) {
  const [picked, setPicked] = useState<string[]>([])
  if (!PHONE) return <Drawn {...p} />
  const inside = (p.picker ?? []).filter(l => l.onOpen && picked.includes(l.name))
  return (
    <>
      <div className="onscreen"><Drawn {...p} onView={undefined} onPicked={setPicked} phone /></div>
      {inside.length > 0 && <div className="lookin noprint">{inside.map(l => <button key={l.name} type="button" onClick={l.onOpen}>Look inside {l.name}</button>)}</div>}
      <div className="forprint" aria-hidden="true"><Drawn {...p} onPick={undefined} picked={picked} /></div>
    </>
  )
}

function Drawn({ spec, onPick, swatches, picker, tableBelow = true, onView, onPicked, picked, phone = false }: VegaProps) {
  const ref = useRef<HTMLDivElement>(null)
  const viewTo = useRef(onView)
  useEffect(() => { viewTo.current = onView })
  const pick = useRef(onPick)
  pick.current = onPick
  const lines = useRef(picker)
  lines.current = picker
  const chosen = useRef<string[]>([]) // the picked lines' names, kept when the chart is redrawn
  if (picked) chosen.current = picked
  const pickedTo = useRef(onPicked)
  pickedTo.current = onPicked
  const [width, setWidth] = useState(0)
  const [failed, setFailed] = useState('') // the spec that couldn't be drawn, if the last one couldn't
  useEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width / 10) * 10))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])
  const fitted = JSON.stringify(fitTitle(spec, width, phone))
  const colours = JSON.stringify(swatches ?? {})
  useEffect(() => {
    if (!ref.current || !width) return
    let done = false
    let finalize: (() => void) | undefined
    const el = ref.current
    const fail = (e: unknown) => {
      console.error('Chart not drawn:', e)
      if (done) return
      el.replaceChildren()
      viewTo.current?.(null)
      setFailed(fitted)
    }
    // Vega only logs an error met while it draws, and leaves the chart empty; once drawn, an error is just logged
    let drawn = false
    const log = logger(Warn)
    const logError = log.error
    log.error = (...args: unknown[]) => {
      if (drawn) return logError.apply(log, args as string[])
      fail(args[0])
      return log
    }
    // The signal holds the lines' keys, which change with the lines; the names chosen are kept
    const signalPick = (view: View) => {
      const names = lines.current?.map(l => l.name) ?? []
      view.signal('pick', chosen.current.map(n => lineKey(names.indexOf(n)))).runAsync()
    }
    const tooltip = colours !== '{}' ? { formatTooltip: tooltipWith(JSON.parse(colours)) } : undefined
    const drawing = JSON.parse(fitted), slots: Slot[] = drawing.usermeta?.slots ?? []
    embed(el, drawing, { actions, renderer: 'svg', logger: log, ...(tooltip && { tooltip }) }).then(r => {
      if (done) { r.finalize(); return }
      finalize = r.finalize
      drawn = true
      setFailed('')
      const view = r.view
      viewTo.current?.(view)
      if (lines.current) {
        const names = lines.current.map(l => l.name)
        const kept = chosen.current.filter(n => names.includes(n))
        if (kept.length < chosen.current.length) { chosen.current = kept; pickedTo.current?.(kept) }
        if (chosen.current.length) signalPick(view)
      }
      view.addEventListener('click', (e, item) => {
        const key = (item as { datum?: { key?: string } } | null)?.datum?.key
        if (key !== undefined && pick.current) pick.current(key)
        if (!lines.current) return
        const it = item as any
        let name: string | undefined | null
        if (phone) {
          // Only a name does anything on a phone, and it changes that line alone
          const key = tappedName(view, e as MouseEvent, slots)
          if (key === undefined) return
          name = lines.current.find((_l, i) => lineKey(i) === key)?.name
        }
        // A name at a line's end, or its dot, looks inside that line, or picks it where there is nothing to open
        else if (it?.mark?.marktype === 'text' && typeof it.datum?.series === 'string') {
          const line = lines.current.find((_l, i) => lineKey(i) === it.datum.series)
          if (line?.onOpen) { line.onOpen(); return }
          name = line?.name
        }
        else name = nearestLine(view, e as MouseEvent, lines.current)
        if (name === null) return
        const cur = chosen.current
        chosen.current = name === undefined ? [] : cur.includes(name) ? cur.filter(n => n !== name) : [...cur, name]
        signalPick(view)
        pickedTo.current?.(chosen.current)
      })
    }).catch(fail)
    return () => { done = true; viewTo.current?.(null); finalize?.() }
  }, [fitted, colours, width, picked, phone])
  const bad = failed !== '' && failed === fitted
  return (
    <>
      {bad && <p className="soft">This chart couldn't be drawn. {tableBelow ? 'The table below has the figures.' : 'Choose Show: Table to see the figures.'}</p>}
      <div className="vega" ref={ref} />
    </>
  )
}

/**
 * On a phone the button can be anywhere on its row, so its menu is moved sideways as far as needed to stay inside the panel,
 * and inside what shows of it. It opens above the button, or below where the top bar would cover it (cbrief-054).
 */
function placeMenu(details: HTMLDetailsElement) {
  const box = details.querySelector<HTMLElement>('[role="menu"]'), panel = details.closest('.panel')
  const bar = document.querySelector('.phbar'), side = document.querySelector('.phside')
  if (!box || !panel || !bar || !side) return
  details.classList.remove('below')
  box.style.transform = ''
  const m = box.getBoundingClientRect(), p = panel.getBoundingClientRect()
  let lo = Math.max(p.left, bar.getBoundingClientRect().left) + 4, hi = Math.min(p.right, side.getBoundingClientRect().left) - 4
  // With the view part way between two panels, too little of this one may show: then only the panel counts
  if (hi - lo < m.width) { lo = p.left + 4; hi = p.right - 4 }
  const move = Math.max(lo - m.left, Math.min(0, hi - m.right))
  if (move) box.style.transform = `translateX(${move}px)`
  details.classList.toggle('below', m.top < bar.getBoundingClientRect().bottom)
}

/**
 * "Save the chart": the chart as drawn, with its title, subtitle and source, as a PNG (at twice the size,
 * for print) or an SVG. The chart's own menu stays too. The menu closes on a click outside it, and on Escape, which
 * gives the focus back to its button (Henrik, 2026-12-23; cbrief-047, item 5). On a phone it is placed as it opens (placeMenu).
 */
export function SaveChart({ view, fileName }: { view: View | null; fileName: string }) {
  const menu = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const outside = (e: PointerEvent) => {
      const m = menu.current
      if (m?.open && !m.contains(e.target as Node)) m.open = false
    }
    const escape = (e: KeyboardEvent) => {
      const m = menu.current
      if (e.key !== 'Escape' || !m?.open) return
      m.open = false
      m.querySelector('summary')?.focus()
    }
    // A phone turned while the menu is open: the menu's place no longer holds
    let wide = window.innerWidth
    const turned = () => {
      if (window.innerWidth === wide) return
      wide = window.innerWidth
      if (PHONE && menu.current) menu.current.open = false
    }
    // Capturing, so that a part of the page that stops its clicks still closes the menu
    document.addEventListener('pointerdown', outside, true)
    document.addEventListener('keydown', escape)
    window.addEventListener('resize', turned)
    return () => {
      document.removeEventListener('pointerdown', outside, true)
      document.removeEventListener('keydown', escape)
      window.removeEventListener('resize', turned)
    }
  }, [])
  // Opened here on a phone, not by the browser, so that the menu is never drawn in the wrong place first
  const openPlaced = (e: React.MouseEvent) => {
    e.preventDefault()
    const m = menu.current!
    m.open = !m.open
    if (m.open) placeMenu(m)
  }
  const save = async (kind: 'png' | 'svg', e: React.MouseEvent) => {
    e.stopPropagation()
    ;(e.currentTarget.closest('details') as HTMLDetailsElement | null)?.removeAttribute('open')
    if (!view) return
    const url = kind === 'png'
      ? await view.toImageURL('png', 2)
      : URL.createObjectURL(new Blob([await view.toSVG()], { type: 'image/svg+xml' }))
    const a = document.createElement('a')
    a.href = url; a.download = `${fileName}.${kind}`; a.click()
    if (kind === 'svg') setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return (
    <details className="menu" ref={menu} onClick={e => e.stopPropagation()}>
      <summary aria-disabled={!view} onClick={PHONE ? openPlaced : undefined}>Save the chart</summary>
      <div role="menu">
        <button role="menuitem" disabled={!view} onClick={e => save('png', e)}>As a picture (PNG)</button>
        <button role="menuitem" disabled={!view} onClick={e => save('svg', e)}>As a drawing (SVG)</button>
      </div>
    </details>
  )
}
