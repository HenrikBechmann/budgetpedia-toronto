// The translating layer: the dashboard hands over finished figures, and this turns them into
// Vega-Lite specs. Only simple displays: sorted bars with their amounts, and lines over the years.

import { useEffect, useRef, useState } from 'react'
import embed from 'vega-embed'
import type { VisualizationSpec } from 'vega-embed'
import type { View } from 'vega'

export const INK = '#1c2733', SOFT = '#55636f', GRID = '#e6eaee', LINE = '#d5dce2'
export const SERIES = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647']
const FONT = 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif'

const config = {
  font: FONT,
  view: { stroke: null },
  axis: { labelColor: SOFT, titleColor: SOFT, gridColor: GRID, domainColor: LINE, tickColor: LINE, labelFontSize: 12, titleFontSize: 12, titleFontWeight: 500 },
  legend: { labelColor: INK, titleColor: SOFT, labelFontSize: 12, orient: 'bottom', title: null },
  title: { color: INK, fontSize: 14, fontWeight: 600, anchor: 'start', subtitleColor: SOFT, subtitleFontSize: 12 },
}

const actions = { export: true, source: false, compiled: false, editor: false }

export interface Bar { key: string; label: string; value: number; text: string }

interface BarsProps {
  title: string
  subtitle: string[]
  bars: Bar[]
  /** The range of the values, shared by the panels; room for the amounts is added here. */
  domain: [number, number]
  unit: string
  onPick?: (key: string) => void
  onView?: (view: View | null) => void
}

/** Horizontal bars in the order given, each with its amount. */
export function Bars({ title, subtitle, bars, domain, unit, onPick, onView }: BarsProps) {
  const spec: VisualizationSpec = {
    $schema: 'https://vega.github.io/schema/vega-lite/v6.json',
    usermeta: { extent: domain },
    title: { text: title, subtitle },
    width: 'container',
    height: { step: 24 },
    data: { values: bars.map((b, i) => ({ ...b, order: i })) },
    encoding: {
      y: { field: 'label', type: 'nominal', sort: { field: 'order' }, title: null, axis: { labelLimit: 260, labelFontSize: 12, labelColor: INK, ticks: false, domain: false } },
      x: { field: 'value', type: 'quantitative', scale: { domain, nice: false }, title: unit, axis: { grid: true, tickCount: 5, format: ',~f' } },
      tooltip: [{ field: 'label', title: 'Item' }, { field: 'text', title: 'Amount' }],
    },
    layer: [
      { mark: { type: 'bar', color: SERIES[0], cornerRadiusEnd: 4, height: { band: 0.72 }, cursor: onPick ? 'pointer' : 'default' } },
      {
        mark: { type: 'text', align: { expr: "datum.value < 0 ? 'right' : 'left'" }, dx: { expr: 'datum.value < 0 ? -4 : 4' }, color: INK, fontSize: 12 },
        encoding: { text: { field: 'text' } },
      },
    ],
    config,
  } as VisualizationSpec
  return <Vega spec={spec} onPick={onPick} onView={onView} />
}

export interface Line { name: string; values: { year: number; value: number | null; text: string }[]; color?: string }

/** The colour of a line that adds up the rows not charted: a neutral grey, never a series colour. */
export const OTHER = '#8a96a1'

/** Field names that hold dots or brackets have to be escaped in Vega-Lite. */
const fieldName = (name: string) => name.replace(/([.[\]\\])/g, '\\$1')

const HEIGHT = 320, LABEL_LH = 14

/**
 * Lines over the years, each in its own colour: the line's own, or the next of SERIES in order.
 * With two or more lines, each is named at its end, in ink, with a dot of its colour; there is no legend.
 * Hovering anywhere shows a rule at the nearest year, with every line's amount for that year in the tooltip.
 * Clicking a line, or its name, makes the line heavier and fades the others a little; clicking it again
 * clears it, and so does a click in an empty part of the plot. More than one line can be picked.
 * The tooltip shows each line's colour beside its name.
 */
export function Lines({ title, subtitle, lines, unit, onView }: { title: string; subtitle: string[]; lines: Line[]; unit: string; onView?: (view: View | null) => void }) {
  const names = lines.map(l => l.name)
  const colours = lines.map((l, i) => l.color ?? SERIES[i % SERIES.length])
  const values = lines.flatMap(l => l.values.filter(v => v.value !== null).map(v => ({ ...v, series: l.name })))
  const many = names.length > 1
  // The picked lines are a list of names, set by the click handler in Vega below.
  const shown = (f: string) => `length(pick) == 0 || indexof(pick, ${f}) >= 0`
  const color = { field: 'series', type: 'nominal', scale: { domain: names, range: colours }, legend: null }
  const faded = { condition: { test: shown('datum.series'), value: 1 }, value: 0.35 }
  const weight = { condition: { test: 'indexof(pick, datum.series) >= 0', value: 3.5 }, value: 2 }
  // The scale is worked out here, not by Vega, so that the names at the lines' ends can be kept apart in pixels
  const domain = niceDomain(values.map(v => v.value as number))
  const y = { field: 'value', type: 'quantitative', title: unit, scale: { domain, nice: false, zero: false }, axis: { tickCount: 5, format: ',~f' } }
  const ends = many ? lines.flatMap(l => {
    const last = [...l.values].reverse().find(v => v.value !== null)
    return last ? [{ series: l.name, year: last.year, value: last.value as number }] : []
  }) : []
  const spec: VisualizationSpec = {
    $schema: 'https://vega.github.io/schema/vega-lite/v6.json',
    usermeta: { ends, domain },
    title: { text: title, subtitle },
    width: 'container',
    height: HEIGHT,
    data: { values },
    params: [{ name: 'pick', value: [] }],
    encoding: {
      x: { field: 'year', type: 'ordinal', title: null, axis: { labelAngle: 0 } },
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
      {
        // One invisible rule a year, holding every line's amount; the nearest one shows on hover.
        transform: [{ pivot: 'series', value: 'text', groupby: ['year'], op: 'max' }],
        params: [{ name: 'hover', select: { type: 'point', fields: ['year'], nearest: true, on: 'pointerover', clear: 'pointerout' } }],
        mark: { type: 'rule', color: SOFT, strokeWidth: 1 },
        encoding: {
          opacity: { condition: { param: 'hover', empty: false, value: 0.5 }, value: 0 },
          tooltip: [{ field: 'year', type: 'ordinal', title: 'Year' }, ...names.map(n => ({ field: fieldName(n), type: 'nominal', title: n }))],
        },
      },
      {
        // The points of the hovered year, drawn larger.
        transform: [{ filter: { param: 'hover', empty: false } }],
        mark: { type: 'point', filled: true, size: 110, stroke: '#fff', strokeWidth: 2 },
        encoding: { y, color },
      },
    ],
    config,
  } as VisualizationSpec
  const swatches = Object.fromEntries(names.map((n, i) => [n, colours[i]]))
  return <Vega spec={spec} swatches={swatches} picker={many ? lines : undefined} onView={onView} />
}

/** A y scale's range that takes in every value and zero, rounded out to about five even steps. */
function niceDomain(vs: number[]): [number, number] {
  let lo = Math.min(0, ...vs), hi = Math.max(0, ...vs)
  if (lo === hi) hi = lo + 1
  const raw = (hi - lo) / 5, mag = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= raw) ?? raw
  lo = Math.floor(lo / step + 1e-9) * step
  hi = Math.ceil(hi / step - 1e-9) * step
  return [lo, hi]
}

/**
 * The names at the lines' ends: wrapped to at most two lines within the room allowed, and moved apart
 * where they would overlap, then drawn as a dot of the line's colour and the name in ink.
 * Adds a right padding as wide as the widest name.
 */
function endLabels(out: any, width: number) {
  const ends: { series: string; year: number; value: number }[] = out.usermeta?.ends ?? []
  if (!ends.length) return out
  const [lo, hi] = out.usermeta.domain as [number, number]
  const room = Math.max(90, Math.min(190, Math.round(width * 0.24)))
  const font = `12px ${FONT}`
  const toPx = (v: number) => HEIGHT * (1 - (v - lo) / (hi - lo))
  const toValue = (px: number) => lo + (1 - px / HEIGHT) * (hi - lo)
  const labels = ends.map(e => {
    let text = wrap(e.series, font, room)
    if (text.length > 2) text = [text[0], text.slice(1).join(' ')]
    return { ...e, text, h: text.length * LABEL_LH, c: toPx(e.value) }
  })
  // Names at the same year are kept apart: from the top, each starts below the one above it;
  // then, if the last runs off the bottom, from the bottom up, each ends above the one below it
  const GAP = 2, FLOOR = HEIGHT + 8
  for (const year of new Set(labels.map(l => l.year))) {
    const col = labels.filter(l => l.year === year).sort((a, b) => a.c - b.c)
    let bottom = -Infinity
    for (const l of col) { l.c = Math.max(l.c, bottom + GAP + l.h / 2); bottom = l.c + l.h / 2 }
    let top = FLOOR + GAP
    for (let i = col.length - 1; i >= 0; i--) {
      const l = col[i]
      l.c = Math.min(l.c, top - GAP - l.h / 2)
      top = l.c - l.h / 2
    }
  }
  const data = labels.map(l => ({
    series: l.series, year: l.year, text: l.text,
    // The first line is drawn at this value, so that the block of lines is centred where the name belongs
    at: toValue(l.c - (l.text.length - 1) * LABEL_LH / 2),
  }))
  const opacity = { condition: { test: 'length(pick) == 0 || indexof(pick, datum.series) >= 0', value: 1 }, value: 0.35 }
  // The lines' own y, title and axis included: a layer with no axis would take the shared axis away
  const y = { ...out.layer[0].encoding.y, field: 'at' }
  const colours = out.layer[0].encoding.color
  const widest = Math.max(...labels.flatMap(l => l.text.map(x => textWidth(x, font))))
  out.layer = [
    ...out.layer,
    {
      data: { values: data },
      mark: { type: 'text', text: '\u25cf', align: 'left', baseline: 'middle', dx: 9, fontSize: 10, cursor: 'pointer' },
      encoding: { y, color: colours, opacity },
    },
    {
      data: { values: data },
      mark: { type: 'text', align: 'left', baseline: 'middle', dx: 21, fontSize: 12, lineHeight: LABEL_LH, color: INK, cursor: 'pointer' },
      encoding: { y, text: { field: 'text' }, opacity },
    },
  ]
  out.padding = { left: 5, top: 5, bottom: 5, right: Math.ceil(widest) + 26 }
  return out
}

/**
 * The line nearest a click in the plot, if one is within a few pixels; undefined if none is;
 * null if the click was outside the plot. The hover layer lies over the lines, so this is worked out from the scales.
 */
function nearestLine(view: View, e: MouseEvent, lines: Line[]): string | undefined | null {
  const svg = view.container()?.querySelector('svg')
  if (!svg) return null
  const box = svg.getBoundingClientRect()
  const [ox, oy] = view.origin()
  const px = e.clientX - box.left - ox, py = e.clientY - box.top - oy
  if (px < 0 || py < 0 || px > view.signal('width') || py > view.signal('height')) return null
  const xs = view.scale('x'), ys = view.scale('y')
  const half = xs.bandwidth ? xs.bandwidth() / 2 : 0
  let best: string | undefined, bestD = 10
  for (const l of lines) {
    const pts = l.values.filter(v => v.value !== null).map(v => [xs(v.year) + half, ys(v.value)] as [number, number])
    pts.forEach((a, i) => {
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
 * The tooltip, as vega-tooltip draws it, with a dot of the line's colour before each line's name.
 * Lines with no amount that year are left out.
 */
function tooltipWith(swatches: Record<string, string>) {
  return (value: any, toHtml: (v: any) => string) => {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) return toHtml(value)
    const rows = Object.entries(value)
      .filter(([, v]) => v !== undefined && v !== null && v !== 'undefined' && v !== 'null' && v !== '')
      .map(([k, v]) => {
        const dot = swatches[k] ? `<span class="swatch" style="background:${swatches[k]}"></span>` : ''
        return `<tr><td class="key">${dot}${toHtml(k)}</td><td class="value">${toHtml(v)}</td></tr>`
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
function fitTitle(spec: VisualizationSpec, width: number): VisualizationSpec {
  const t = (spec as { title?: { text: string | string[]; subtitle?: string[] } }).title
  if (!t || !width) return spec
  const room = width - 40 // the actions button sits at the top right
  const text = (Array.isArray(t.text) ? t.text : [t.text]).flatMap(x => wrap(x, `600 14px ${FONT}`, room))
  const subtitle = (t.subtitle ?? []).flatMap(x => wrap(x, `12px ${FONT}`, room))
  const out: any = { ...spec, title: { ...t, text, subtitle } }
  const extent: [number, number] | undefined = out.usermeta?.extent
  if (!extent) return endLabels(out, width)
  // Bars. In a narrow panel, long names would leave no room for the bars: give them at most 40% of the width.
  const labelLimit = Math.max(90, Math.min(260, Math.round(width * 0.4)))
  const names = (out.data.values as { label: string }[]).map(v => textWidth(v.label, `12px ${FONT}`))
  const plot = width - Math.min(labelLimit, Math.max(0, ...names)) - 24
  // Room for the amounts beside the bars, in pixels: the widest amount, plus a little.
  const gap = Math.max(...(out.data.values as { text: string }[]).map(v => textWidth(v.text, `12px ${FONT}`))) + 10
  const [lo, hi] = extent
  const L = lo < 0 ? gap : 0, R = hi > 0 ? gap : 0
  const per = (hi - lo || 1) / Math.max(40, plot - L - R)
  const domain = [lo - L * per, hi + R * per]
  const y = out.encoding.y, x = out.encoding.x
  out.encoding = {
    ...out.encoding,
    y: { ...y, axis: { ...y.axis, labelLimit } },
    x: { ...x, scale: { ...x.scale, domain }, axis: { ...x.axis, tickCount: Math.max(2, Math.floor(plot / 90)), labelOverlap: true } },
  }
  return out
}

function textWidth(text: string, font: string): number {
  ctx ??= document.createElement('canvas').getContext('2d')
  if (!ctx) return text.length * 7
  ctx.font = font
  return ctx.measureText(text).width
}

function Vega({ spec, onPick, swatches, picker, onView }: {
  spec: VisualizationSpec; onPick?: (key: string) => void; swatches?: Record<string, string>; picker?: Line[]; onView?: (view: View | null) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const viewTo = useRef(onView)
  useEffect(() => { viewTo.current = onView })
  const pick = useRef(onPick)
  pick.current = onPick
  const lines = useRef(picker)
  lines.current = picker
  const chosen = useRef<string[]>([]) // the picked lines, kept when the chart is redrawn
  const [width, setWidth] = useState(0)
  useEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width / 10) * 10))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])
  const fitted = JSON.stringify(fitTitle(spec, width))
  const colours = JSON.stringify(swatches ?? {})
  useEffect(() => {
    if (!ref.current || !width) return
    let done = false
    let finalize: (() => void) | undefined
    const tooltip = colours !== '{}' ? { formatTooltip: tooltipWith(JSON.parse(colours)) } : undefined
    embed(ref.current, JSON.parse(fitted), { actions, renderer: 'svg', ...(tooltip && { tooltip }) }).then(r => {
      if (done) { r.finalize(); return }
      finalize = r.finalize
      const view = r.view
      viewTo.current?.(view)
      if (lines.current) {
        const names = lines.current.map(l => l.name)
        chosen.current = chosen.current.filter(n => names.includes(n))
        if (chosen.current.length) view.signal('pick', chosen.current).runAsync()
      }
      view.addEventListener('click', (e, item) => {
        const key = (item as { datum?: { key?: string } } | null)?.datum?.key
        if (key !== undefined && pick.current) pick.current(key)
        if (!lines.current) return
        const it = item as any
        let name: string | undefined | null
        // A name at a line's end, or its dot, picks that line
        if (it?.mark?.marktype === 'text' && typeof it.datum?.series === 'string') name = it.datum.series
        else name = nearestLine(view, e as MouseEvent, lines.current)
        if (name === null) return
        const cur = chosen.current
        chosen.current = name === undefined ? [] : cur.includes(name) ? cur.filter(n => n !== name) : [...cur, name]
        view.signal('pick', chosen.current).runAsync()
      })
    })
    return () => { done = true; viewTo.current?.(null); finalize?.() }
  }, [fitted, colours, width])
  return <div className="vega" ref={ref} />
}

/**
 * "Save the chart": the chart as drawn, with its title, subtitle and source, as a PNG (at twice the size,
 * for print) or an SVG. The chart's own menu stays too.
 */
export function SaveChart({ view, fileName }: { view: View | null; fileName: string }) {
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
    <details className="menu" onClick={e => e.stopPropagation()}>
      <summary aria-disabled={!view}>Save the chart</summary>
      <div role="menu">
        <button role="menuitem" disabled={!view} onClick={e => save('png', e)}>As a picture (PNG)</button>
        <button role="menuitem" disabled={!view} onClick={e => save('svg', e)}>As a drawing (SVG)</button>
      </div>
    </details>
  )
}
