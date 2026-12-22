// A divider that can be dragged, within limits. Double-click puts it back.

import { useRef } from 'react'

interface Props {
  value: number
  min: number
  max: number
  dflt: number
  onChange: (v: number) => void
  /** Turns a pointer position into a value, measured from the parent's left edge. */
  measure: (x: number, parent: DOMRect) => number
  label: string
}

export function Splitter({ value, min, max, dflt, onChange, measure, label }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const clamp = (v: number) => Math.min(max, Math.max(min, v))
  const down = (e: React.PointerEvent) => {
    const el = ref.current, parent = el?.parentElement
    if (!el || !parent) return
    el.setPointerCapture(e.pointerId)
    const move = (ev: PointerEvent) => onChange(clamp(measure(ev.clientX, parent.getBoundingClientRect())))
    const up = () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up) }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
  }
  const key = (e: React.KeyboardEvent) => {
    const step = (max - min) / 20
    if (e.key === 'ArrowLeft') onChange(clamp(value - step))
    if (e.key === 'ArrowRight') onChange(clamp(value + step))
  }
  return (
    <div
      ref={ref} className="splitter" role="separator" aria-orientation="vertical" aria-label={label}
      aria-valuemin={min} aria-valuemax={max} aria-valuenow={Math.round(value)} tabIndex={0}
      title="Drag to resize. Double-click to reset."
      onPointerDown={down} onDoubleClick={() => onChange(dflt)} onKeyDown={key}
    />
  )
}
