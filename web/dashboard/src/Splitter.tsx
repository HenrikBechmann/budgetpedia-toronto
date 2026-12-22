// A divider that can be dragged, within limits. Double-click puts it back.
// Side to side (axis "x", between columns) or up and down (axis "y", between rows).

import { useRef } from 'react'

interface Props {
  value: number
  min: number
  max: number
  dflt: number
  onChange: (v: number) => void
  /** Turns a pointer position (x, or y for axis "y") into a value, measured from the parent's box. */
  measure: (pos: number, parent: DOMRect) => number
  label: string
  axis?: 'x' | 'y'
}

export function Splitter({ value, min, max, dflt, onChange, measure, label, axis = 'x' }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const clamp = (v: number) => Math.min(max, Math.max(min, v))
  const down = (e: React.PointerEvent) => {
    const el = ref.current, parent = el?.parentElement
    if (!el || !parent) return
    e.preventDefault()
    el.setPointerCapture(e.pointerId)
    const move = (ev: PointerEvent) => onChange(clamp(measure(axis === 'y' ? ev.clientY : ev.clientX, parent.getBoundingClientRect())))
    const up = () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up) }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
  }
  const [less, more] = axis === 'y' ? ['ArrowUp', 'ArrowDown'] : ['ArrowLeft', 'ArrowRight']
  const key = (e: React.KeyboardEvent) => {
    const step = (max - min) / 20
    if (e.key === less) { e.preventDefault(); onChange(clamp(value - step)) }
    if (e.key === more) { e.preventDefault(); onChange(clamp(value + step)) }
  }
  return (
    <div
      ref={ref} className={'splitter' + (axis === 'y' ? ' rows' : '')} role="separator"
      aria-orientation={axis === 'y' ? 'horizontal' : 'vertical'} aria-label={label}
      aria-valuemin={min} aria-valuemax={max} aria-valuenow={Math.round(value)} tabIndex={0}
      title="Drag to resize. Double-click to reset."
      onPointerDown={down} onDoubleClick={() => onChange(dflt)} onKeyDown={key}
    />
  )
}
