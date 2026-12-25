// The header of every page of the dashboard: the site's name, the tabs, the version, and the buttons for the view.

import { useEffect, useState } from 'react'
import { BUILT_WORDS, VERSION, VERSION_LINE } from './version'

export const HOME = import.meta.env.DEV ? 'http://127.0.0.1:5183/' : '/'

/** The pages of the dashboard. Each is its own address (main.tsx chooses between them), so the tabs are plain links. */
export type Page = 'dashboard' | 'property-tax'
const ADDRESS: Record<Page, string> = { dashboard: './', 'property-tax': './?view=property-tax' }
const TAB: Record<Page, string> = { dashboard: 'Dashboard', 'property-tax': 'Property tax' }
const PAGES: Page[] = ['dashboard', 'property-tax']

export function Header({ page = 'dashboard', onAbout }: { page?: Page; onAbout: () => void }) {
  return (
    <header className="top">
      <div className="brand"><a href={HOME}>Budgetpedia Toronto</a></div>
      <nav className="tabs" aria-label="Pages">
        <a href={HOME}>Overview</a>
        {PAGES.map(p => <a key={p} href={ADDRESS[p]} aria-current={p === page ? 'page' : undefined}>{TAB[p]}</a>)}
      </nav>
      <span className="ver" title={VERSION_LINE}>Version {VERSION}<br />{BUILT_WORDS}</span>
      <div className="hbtns"><ViewButtons onAbout={onAbout} /></div>
    </header>
  )
}

/** On a phone: one thin row, with links to the other pages. The rest of the header is in the Settings panel, or below the choices. */
export function PhoneHeader({ page = 'dashboard' }: { page?: Page }) {
  return (
    <header className="top">
      <div className="brand"><a href={HOME}>Budgetpedia Toronto</a></div>
      <nav aria-label="Pages">
        <a className="over" href={HOME}>Overview</a>
        {PAGES.filter(p => p !== page).map(p => <a key={p} className="over" href={ADDRESS[p]}>{TAB[p]}</a>)}
      </nav>
    </header>
  )
}

/** Copy link to this view, Save as PDF and About. */
export function ViewButtons({ onAbout }: { onAbout: () => void }) {
  const [copied, setCopied] = useState<'' | 'yes' | 'failed'>('')
  useEffect(() => {
    if (copied !== 'yes') return
    const t = setTimeout(() => setCopied(''), 2000)
    return () => clearTimeout(t)
  }, [copied])
  const [address, setAddress] = useState('')
  const copy = () => {
    // Copying failed: the address is shown selected, to copy by hand (038-7)
    const failed = () => { setAddress(location.href); setCopied('failed') }
    // Over plain http (not localhost) the browser has no clipboard API: the older way of copying still works there
    // (cbrief-039 review, follow-up 6)
    if (!navigator.clipboard?.writeText) {
      const t = document.createElement('textarea')
      t.value = location.href
      t.setAttribute('readonly', '')
      t.style.position = 'fixed'; t.style.opacity = '0'
      // While a dialog is open (Settings, on a phone) only what is inside it can take the focus
      ;(document.querySelector('dialog[open]') ?? document.body).appendChild(t)
      t.select()
      let ok = false
      try { ok = document.execCommand('copy') } catch { ok = false }
      t.remove()
      if (ok) setCopied('yes')
      else failed()
      return
    }
    navigator.clipboard.writeText(location.href).then(() => setCopied('yes'), failed)
  }
  return (
    <>
      {copied === 'failed' && (
        <input className="addr" readOnly value={address} aria-label="This view's address" size={28}
          ref={el => { if (el && document.activeElement !== el) { el.focus(); el.select() } }}
          onBlur={() => setCopied('')} />
      )}
      <button onClick={copy} title="Copies this page's address, which opens the dashboard on this same view">
        <span aria-live="polite">{copied === 'yes' ? 'Copied' : copied === 'failed' ? "Couldn't copy" : 'Copy link to this view'}</span>
      </button>
      <button onClick={() => window.print()} title="Opens the print dialog: choose Save as PDF there">Save as PDF</button>
      <button onClick={onAbout} aria-haspopup="dialog">About</button>
    </>
  )
}
