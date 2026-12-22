// The translating layer: the dashboard hands over finished figures, and this turns them into
// Vega-Lite specs. Only simple displays: sorted bars with their amounts, and lines over the years.

import { useEffect, useRef, useState } from 'react'
import embed from 'vega-embed'
import type { VisualizationSpec } from 'vega-embed'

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
}

/** Horizontal bars in the order given, each with its amount. */
export function Bars({ title, subtitle, bars, domain, unit, onPick }: BarsProps) {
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
  return <Vega spec={spec} onPick={onPick} />
}

export interface Line { name: string; values: { year: number; value: number | null; text: string }[] }

/** Lines over the years, one colour for each, in a fixed order. */
export function Lines({ title, subtitle, lines, unit }: { title: string; subtitle: string[]; lines: Line[]; unit: string }) {
  const names = lines.map(l => l.name)
  const values = lines.flatMap(l => l.values.filter(v => v.value !== null).map(v => ({ ...v, series: l.name })))
  const spec: VisualizationSpec = {
    $schema: 'https://vega.github.io/schema/vega-lite/v6.json',
    title: { text: title, subtitle },
    width: 'container',
    height: 320,
    data: { values },
    encoding: {
      x: { field: 'year', type: 'ordinal', title: null, axis: { labelAngle: 0 } },
      y: { field: 'value', type: 'quantitative', title: unit, axis: { tickCount: 5, format: ',~f' } },
      color: { field: 'series', type: 'nominal', scale: { domain: names, range: SERIES.slice(0, names.length) }, legend: names.length > 1 ? {} : null },
      tooltip: [{ field: 'series', title: 'Line' }, { field: 'year', title: 'Year' }, { field: 'text', title: 'Amount' }],
    },
    layer: [
      { mark: { type: 'line', strokeWidth: 2 } },
      { mark: { type: 'point', filled: true, size: 64, stroke: '#fff', strokeWidth: 2, opacity: 1 } },
    ],
    config,
  } as VisualizationSpec
  return <Vega spec={spec} />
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
  if (!extent) return out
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

function Vega({ spec, onPick }: { spec: VisualizationSpec; onPick?: (key: string) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const pick = useRef(onPick)
  pick.current = onPick
  const [width, setWidth] = useState(0)
  useEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width / 10) * 10))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])
  const fitted = JSON.stringify(fitTitle(spec, width))
  useEffect(() => {
    if (!ref.current || !width) return
    let done = false
    let finalize: (() => void) | undefined
    embed(ref.current, JSON.parse(fitted), { actions, renderer: 'svg' }).then(r => {
      if (done) { r.finalize(); return }
      finalize = r.finalize
      r.view.addEventListener('click', (_e, item) => {
        const key = (item as { datum?: { key?: string } } | null)?.datum?.key
        if (key !== undefined && pick.current) pick.current(key)
      })
    })
    return () => { done = true; finalize?.() }
  }, [fitted, width])
  return <div className="vega" ref={ref} />
}
