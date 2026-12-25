// The property tax page: "How the budget adds up to the property tax", for one year or two (?view=property-tax).
// It is a page of its own beside the dashboard (main.tsx chooses), and shares its header, About, citations and downloads.
// The arithmetic, the words around the table and the address are in support.ts.

import { useCallback, useEffect, useMemo, useState } from 'react'
import { About } from './About'
import { Away } from './Away'
import type { Common } from './data'
import { loadCommon, loadSupport } from './data'
import { CiteDialog, CiteLine, download } from './Dialogs'
import { Header, PhoneHeader, ViewButtons } from './Header'
import type { Citation } from './model'
import { groupingsWords, retrieved, scaleWords, today } from './model'
import { PHONE } from './phone'
import type { Dollars, Row, SupportFile, SupportState } from './support'
import {
  HOW_ONE, HOW_TWO, scaleOf, subline, supportCsv, supportFromQuery, supportNotes, supportRows, supportToQuery, TITLE, yearsOf, yearWords,
} from './support'
import { BASE_YEAR } from './url'
import { VERSION_LINE, VERSION_WORDS } from './version'

export default function SupportView() {
  const [data, setData] = useState<{ c: Common; f: SupportFile } | null>(null)
  const [error, setError] = useState('')
  const [about, setAbout] = useState(false)
  useEffect(() => {
    // The style sheet's rules for this page: it keeps the window's width, and scrolls like any other page on a phone
    document.documentElement.classList.add('taxpage')
    Promise.all([loadCommon(), loadSupport()]).then(([c, f]) => setData({ c, f }), e => setError(e.message))
  }, [])
  return (
    <div className="app">
      {PHONE ? <PhoneHeader page="property-tax" /> : <Header page="property-tax" onAbout={() => setAbout(true)} />}
      {data ? <Loaded {...data} onAbout={() => setAbout(true)} /> : error ? <p className="loading">{error}. Try reloading the page.</p> : <p className="loading">Loading…</p>}
      {about && <About onClose={() => setAbout(false)} />}
    </div>
  )
}

function Loaded({ c, f, onAbout }: { c: Common; f: SupportFile; onAbout: () => void }) {
  const [s, setS] = useState(() => supportFromQuery(f, location.search))
  const [cite, setCite] = useState(false)
  useEffect(() => {
    // An address that asked for something that isn't there is put right, quietly
    const arrive = () => {
      const next = supportFromQuery(f, location.search), query = supportToQuery(next)
      if (query !== location.search) history.replaceState(null, '', query + location.hash)
      setS(next)
    }
    arrive()
    window.addEventListener('popstate', arrive)
    return () => window.removeEventListener('popstate', arrive)
  }, [f])
  // Every choice is a step for Back, opened rows included
  const go = useCallback((patch: Partial<SupportState>) => {
    const next = { ...s, ...patch }
    if (next.compare !== null && next.compare >= next.year) next.compare = null
    const query = supportToQuery(next)
    if (query !== supportToQuery(s)) history.pushState(null, '', query)
    setS(next)
  }, [s])

  const title = `${TITLE}, ${yearWords(s)}`
  useEffect(() => { document.title = `${title} · Budgetpedia Toronto` }, [title])

  const rows = useMemo(() => supportRows(f, c, s), [f, c, s])
  const notes = supportNotes(f, s)
  const years = yearsOf(s), one = s.compare === null
  const groupings = groupingsWords(f.groupings_as_of)
  // "revision 3", or "revision 3 (2025) and revision 4 (2026)", as in the citation of a trend
  const revision = years.map(y => `revision ${c.revision[String(y)]}`)
  const revisions = new Set(revision).size === 1 ? revision[0] : revision.map((r, i) => `${r} (${years[i]})`).join(' and ')
  const citation: Citation = {
    text: `Budgetpedia Toronto, Henrik Bechmann, pro forma normalized statement${one ? '' : 's'} of the City of Toronto's ${yearWords(s)} approved operating budget${one ? '' : 's'}, `
      + `${revisions}. ${TITLE}, ${scaleWords(c, scaleOf(s.dollars))}. Statement base: ${c.statement_base}. ${groupings}. ${VERSION_WORDS}.`,
    url: location.origin + location.pathname + supportToQuery(s), after: retrieved(), revision: true,
  }
  const allIds = rows.flatMap(r => r.id ?? [])
  const toggle = (id: string) => go({ open: s.open.includes(id) ? s.open.filter(x => x !== id) : [...s.open, id] })
  const csv = () => download(`property-tax-${years.join('-and-')}-table.csv`, supportCsv(f, c, s, `${groupings}. ${VERSION_WORDS}. ${location.href}`))

  return (
    <>
      <div className="printonly printhead">
        <p className="ptop"><strong>Budgetpedia Toronto</strong> · {today()}</p>
      </div>
      <div className="controls">
        <label className="ctl"><span>Year</span>
          <select value={s.year} onChange={e => go({ year: Number(e.target.value) })}>
            {[...f.years].reverse().map(y => <option key={y}>{y}</option>)}
          </select>
        </label>
        <label className="ctl"><span>Compare with</span>
          <select value={s.compare ?? ''} onChange={e => go({ compare: Number(e.target.value) || null })}>
            <option value="">Nothing: one year</option>
            {f.years.filter(y => y < s.year).reverse().map(y => <option key={y}>{y}</option>)}
          </select>
        </label>
        <label className="ctl"><span>Show</span>
          <select value={s.dollars} onChange={e => go({ dollars: e.target.value as Dollars })}>
            <option value="budgeted">Dollars as budgeted</option>
            <option value="real">{BASE_YEAR} dollars</option>
            <option value="per100k">Per 100,000 population</option>
          </select>
        </label>
        <div className="ctl acts">
          <button onClick={() => go({ open: [...new Set([...allIds, ...s.open])] })}>Open all</button>
          <button onClick={() => go({ open: [] })}>Close all</button>
        </div>
      </div>
      {PHONE && <div className="hbtns onpage"><ViewButtons onAbout={onAbout} /></div>}
      <main className="taxmain">
        <section className="panel" aria-labelledby="tax-title">
          <h1 id="tax-title">{TITLE}</h1>
          <p className="sub">{subline(s)}</p>
          <p className="how">{one ? HOW_ONE : HOW_TWO}</p>
          <Table rows={rows} one={one} open={s.open} onToggle={toggle} />
          <ul className="notes">{notes.map(n => <li key={n}>{n}</li>)}</ul>
          <div className="pfoot">
            <button onClick={csv}>Download the table</button>
            <button onClick={() => setCite(true)}>Cite</button>
          </div>
          <CiteLine c={citation} />
        </section>
        <footer className="notes">
          <p>
            The figures are pro forma normalized statements: our rearrangement of the City of Toronto's approved operating budgets into ordinary income statements, partly estimated.
            Statement base: {c.statement_base}. {groupings}.
          </p>
          {years.map(y => {
            const l = c.links[String(y)]
            return l && (
              <p key={y} className="noprint">
                {y}: <Away href={l.explanation}>how the figures were made, on GitHub</Away> · <Away href={l.sheet}>the statement as a Google Sheet</Away> · <Away href={l.ods}>as an .ods file, on Google Drive</Away> (revision {c.revision[String(y)]})
              </p>
            )
          })}
          <p>
            <strong>It's a draft, made with an AI assistant.</strong> Separate AI sessions have checked it, but no separate person has.
            Made by <Away href="https://bsky.app/profile/henrikbechmann.bsky.social">Henrik Bechmann, on Bluesky</Away>. Budgetpedia isn't part of the City of Toronto.
          </p>
          <p className="small noprint">{VERSION_LINE}</p>
        </footer>
      </main>
      {cite && <CiteDialog c={citation} title="Cite this table" onClose={() => setCite(false)} />}
    </>
  )
}

/**
 * The table. The roles are written out because a phone lays each row out as a grid, and a browser may then no longer take
 * it for a table; each figure names its headings, because the three parts of the table have headings of their own.
 */
function Table({ rows, one, open, onToggle }: { rows: Row[]; one: boolean; open: string[]; onToggle: (id: string) => void }) {
  const wide = one ? 6 : 4
  let part = -1, headings: string[] = []
  return (
    <table className={one ? 'taxfig one' : 'taxfig two'} role="table" aria-labelledby="tax-title">
      <tbody role="rowgroup">
        {rows.map((r, n) => {
          if (r.kind === 'head') {
            part++
            headings = r.mids.map(m => m.text)
            return (
              <tr key={r.key} role="row" className="head">
                <th role="columnheader" scope="col" className="name">{r.name}</th>
                {r.mids.map((m, i) => <th key={i} id={`h${part}-${i}`} role="columnheader" scope="col" className="mid">{m.text}</th>)}
                <th id={`h${part}-last`} role="columnheader" scope="col" className="last">{r.last.text}</th>
                {one && <td aria-hidden="true" className="barcell" />}
              </tr>
            )
          }
          if (r.kind === 'label') {
            return <tr key={r.key} role="row" className="lab"><th role="rowheader" scope="row" colSpan={wide} className="name">{r.name}</th></tr>
          }
          const p = part, over = headings, isOpen = r.id !== undefined && open.includes(r.id)
          return (
            <tr key={r.key} role="row" className={r.look}>
              <th id={`r${n}`} role="rowheader" scope="row" className="name">
                {r.id === undefined ? r.name : <button className="tog" aria-expanded={isOpen} onClick={() => onToggle(r.id!)}>{r.name}</button>}
              </th>
              {r.mids.map((m, i) => (
                <td key={i} role="cell" headers={`r${n} h${p}-${i}`} className="mid">
                  {m.text && <><span className="lbl" aria-hidden={m.label === over[i] || undefined}>{m.label}</span>{m.text}</>}
                </td>
              ))}
              <td role="cell" headers={`r${n} h${p}-last`} className="last">{r.last.text}</td>
              {one && <td aria-hidden="true" className="barcell">{r.bar !== null && <span className="bar" style={{ width: `${r.bar}%` }} />}</td>}
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
