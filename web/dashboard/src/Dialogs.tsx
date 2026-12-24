// The rows behind a figure, and how to cite it.

import { useEffect, useRef, useState } from 'react'
import type { Col, YearData } from './data'
import { label, published } from './data'
import type { Citation, Selected } from './model'
import { cents, citationString } from './model'

function Dialog({ title, onClose, children, wide }: { title: string; onClose: () => void; children: React.ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
  }, [])
  return (
    <dialog ref={ref} className={wide ? 'wide' : ''} onClose={onClose} onClick={e => { if (e.target === ref.current) ref.current?.close() }}>
      <div className="dhead"><h2>{title}</h2><button onClick={() => ref.current?.close()} aria-label="Close">✕</button></div>
      <div className="dbody">{children}</div>
    </dialog>
  )
}

const ROW_COLS: [Col, string][] = [
  ['program', 'Program'], ['service', 'Service'], ['activity', 'Activity'],
  ['category', "City's category"], ['sub_category', 'Sub-category'], ['commitment_item', 'Commitment item'],
  ['type', 'Our type'], ['line', 'Our statement line'], ['adj_category', 'Our category'], ['flag', 'Note'],
]

export function source(d: YearData, r: number): string {
  if (label(d, 'row_kind', r) === 'journal') {
    return `Our journal entry ${label(d, 'entry_id', r)}, mappings/${d.year}.journal-entries.csv`
  }
  return `${label(d, 'source_file', r)}, sheet "${label(d, 'source_sheet', r)}", row ${d.sourceRow[r]}`
}

function csvCell(v: string | number): string {
  const s = String(v)
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

export function rowsCsv(d: YearData, s: Selected): string {
  const head = ['year', 'source_file', 'source_sheet', 'source_row', 'row_kind', 'entry_id', 'program_code', 'program', 'service', 'activity',
    'category', 'sub_category', 'commitment_item', 'type', 'line', 'adj_category', 'is_offset', 'flag', 'amount']
  const lines = [head.join(',')]
  for (const r of s.idx) {
    lines.push([
      d.year, label(d, 'source_file', r), label(d, 'source_sheet', r), d.sourceRow[r] || '', label(d, 'row_kind', r), label(d, 'entry_id', r),
      label(d, 'program_code', r), published(d, 'program', r), published(d, 'service', r), published(d, 'activity', r), published(d, 'category', r), published(d, 'sub_category', r),
      published(d, 'commitment_item', r), label(d, 'type', r), label(d, 'line', r), label(d, 'adj_category', r), d.isOffset[r],
      label(d, 'flag', r), cents(d.amount[r]),
    ].map(csvCell).join(','))
  }
  return lines.join('\n') + '\n'
}

export function download(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url; a.download = name; a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

const SHOWN = 300

export function RowsDialog({ d, s, name, fileName, note, onClose }: { d: YearData; s: Selected; name: string; fileName: string; note?: string; onClose: () => void }) {
  const order = s.idx.map((_r, i) => i).sort((a, b) => Math.abs(s.val[b]) - Math.abs(s.val[a]))
  const shown = order.slice(0, SHOWN)
  return (
    <Dialog title={`The rows: ${name}, ${d.year}`} onClose={onClose} wide>
      {note && <p>{note}</p>}
      <p>
        {s.idx.length.toLocaleString('en-CA')} rows, largest first{s.idx.length > SHOWN ? `; the first ${SHOWN} are shown here, and the download has them all` : ''}.
        Amounts and labels are as in the City's detailed budget: amounts in dollars, expenses positive, revenues negative, and names as published, even where the dashboard tidies them (a stray "z" in front, for example).
        Rows from the City's file give the file, sheet and row number. The download adds our code for each program (mappings/codes.programs.csv), which stays the same when a program is renamed. Rows marked as our journal entries are our adjustments, each explained on the year's explanation page.
      </p>
      <p><button onClick={() => download(fileName, rowsCsv(d, s))}>Download all {s.idx.length.toLocaleString('en-CA')} rows (CSV)</button></p>
      <div className="rowscroll">
        <table className="rows">
          <thead><tr><th>Source</th>{ROW_COLS.map(([, h]) => <th key={h}>{h}</th>)}<th className="n">Amount</th></tr></thead>
          <tbody>
            {shown.map(i => {
              const r = s.idx[i]
              return (
                <tr key={r} className={label(d, 'row_kind', r) === 'journal' ? 'journal' : ''}>
                  <td className="src">{source(d, r)}</td>
                  {ROW_COLS.map(([c]) => <td key={c}>{published(d, c, r)}</td>)}
                  <td className="n">{d.amount[r].toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Dialog>
  )
}

export function CiteDialog({ c, title = 'Cite this figure', onClose }: { c: Citation; title?: string; onClose: () => void }) {
  const [copied, setCopied] = useState(false)
  const text = citationString(c)
  return (
    <Dialog title={title} onClose={onClose}>
      <p className="cite">{text}</p>
      <p>
        <button onClick={() => navigator.clipboard.writeText(text).then(() => setCopied(true))}>{copied ? 'Copied' : 'Copy'}</button>
      </p>
      <p className="soft">The link opens the dashboard on this same view.{c.revision && " The revision number names the published version of the year's figures; earlier revisions stay public."}</p>
    </Dialog>
  )
}

/** The citation as printed (Save as PDF), with the address as a live link. Hidden on screen. */
export function CiteLine({ c }: { c: Citation }) {
  return <p className="printonly pcite"><strong>Cite as:</strong> {c.text} <a href={c.url}>{c.url}</a>{c.after}</p>
}
