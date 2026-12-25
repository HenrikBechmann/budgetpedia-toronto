// The About drawer: what the dashboard shows, its terms, sources and weak points.
// The words are in about.md, the one place to change them. Only a little markdown is used there:
// "## " headings, paragraphs, "- " lists, **bold**, *italics* and [links](address).

import { useEffect, useRef } from 'react'
import { Away } from './Away'
import text from './about.md?raw'
import { COMMIT, VERSION_LINE } from './version'

type Block = { kind: 'h'; text: string } | { kind: 'p'; text: string } | { kind: 'ul'; items: string[] }

function blocks(md: string): Block[] {
  const out: Block[] = []
  for (const chunk of md.trim().split(/\n\s*\n/)) {
    const lines = chunk.split('\n')
    if (lines[0].startsWith('## ')) out.push({ kind: 'h', text: lines[0].slice(3) })
    else if (lines[0].startsWith('- ')) out.push({ kind: 'ul', items: lines.map(l => l.replace(/^- /, '')) })
    else out.push({ kind: 'p', text: lines.join(' ') })
  }
  return out
}

/** **bold**, *italics* and [links](address), inside a line. */
function inline(s: string): React.ReactNode[] {
  const out: React.ReactNode[] = []
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|\[(.+?)\]\((.+?)\)/g
  let at = 0, m: RegExpExecArray | null
  while ((m = re.exec(s))) {
    if (m.index > at) out.push(s.slice(at, m.index))
    const k = out.length
    if (m[1] !== undefined) out.push(<strong key={k}>{inline(m[1])}</strong>)
    else if (m[2] !== undefined) out.push(<em key={k}>{m[2]}</em>)
    else out.push(<Away key={k} href={m[4]}>{m[3]}</Away>)
    at = m.index + m[0].length
  }
  if (at < s.length) out.push(s.slice(at))
  return out
}

const BLOCKS = blocks(text)

export function About({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
  }, [])
  return (
    <dialog ref={ref} className="drawer" aria-labelledby="about-title" onClose={onClose}
      onClick={e => { if (e.target === ref.current) ref.current?.close() }}>
      <div className="dhead">
        <h2 id="about-title">About this dashboard</h2>
        <button onClick={() => ref.current?.close()} aria-label="Close">✕</button>
      </div>
      <div className="dbody about">
        {BLOCKS.map((b, i) => b.kind === 'h' ? <h3 key={i}>{b.text}</h3>
          : b.kind === 'p' ? <p key={i}>{inline(b.text)}</p>
          : <ul key={i}>{b.items.map((it, j) => <li key={j}>{inline(it)}</li>)}</ul>)}
        <p className="soft small">{VERSION_LINE}, from commit {COMMIT}.</p>
      </div>
    </dialog>
  )
}
