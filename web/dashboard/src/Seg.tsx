// A segmented choice: a name and its buttons, one of them on. The settings bar, the selection and the panels use it.

interface SegProps<T extends string> {
  label: string
  /** For its own style: the class seg-{name}. */
  name?: string
  value: T
  options: [T, React.ReactNode][]
  onChange: (v: T) => void
  disabled?: T[]
  reasons?: Partial<Record<T, string>>
  /** Why the whole choice has no effect now: every button is greyed out, with this reason. */
  off?: string
  /** With off: the one button that still works. */
  except?: T
}

export function Seg<T extends string>({ label, name, value, options, onChange, disabled = [], reasons = {}, off, except }: SegProps<T>) {
  return (
    <div className={'ctl seg' + (name ? ` seg-${name}` : '')} role="radiogroup" aria-label={label}>
      <span>{label}</span>
      <div>
        {options.map(([v, text]) => {
          const reason = (v === except ? undefined : off) ?? (disabled.includes(v) ? reasons[v] ?? '' : undefined)
          return (
            <button key={v} role="radio" aria-checked={v === value} className={v === value ? 'on' : ''}
              disabled={reason !== undefined} title={reason || undefined}
              onClick={() => onChange(v)}>{text}</button>
          )
        })}
      </div>
    </div>
  )
}
