// The phone view (cbrief-053): one scroll area the size of the screen, with the list on the left and the results on the
// right. The widths are in index.css ("The phone view"). Every movement is the browser's own scrolling: the two coloured
// bars are pinned inside the scroll area, so a finger on them scrolls it. The list scrolls by itself, so it carries its own side
// bar (.lside, in App.tsx), which covers the other one exactly while the list fills the screen: the reader sees one.

import { useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react'

/** Where the view can slide: the list, or the results (in Compare, one of the two panels). */
export type Place = 'select' | 'a' | 'b'
export interface PhoneApi { slide: (to: Place) => void }

/** The width of the side bar, as --side in index.css */
const SIDE = 28

interface Props {
  api: React.Ref<PhoneApi>
  compare: boolean
  active: 'a' | 'b'
  /** 'single' | 'compare' | 'trend': sets how wide the results are */
  mode: string
  settings: React.ReactNode
  list: React.ReactNode
  results: React.ReactNode
}

export function PhoneView({ api, compare, active, mode, settings, list, results }: Props) {
  const area = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  // Which halves are in view, for the marks on the buttons. Both can be, with the phone on its side.
  const [seen, setSeen] = useState({ select: false, results: true })
  // The place last looked at, with how far past its left edge, to come back to when the phone is turned
  const at = useRef<{ place: Place; past: number }>({ place: 'a', past: 0 })
  const width = useRef(0)

  /** The width that shows content: the screen less the side bar. */
  const visible = (el: HTMLElement) => el.clientWidth - SIDE
  const leftOf = (el: HTMLElement, place: Place): number => {
    if (place === 'select') return 0
    const main = el.querySelector('main')!
    const start = main.getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft
    return place === 'b' ? start + visible(el) : start
  }
  const look = () => {
    const el = area.current
    // While the phone is being turned the browser moves the view by itself: that isn't a place the reader chose
    if (!el || el.clientWidth !== width.current) return
    const x = el.scrollLeft, a = leftOf(el, 'a'), v = visible(el)
    const place: Place = x < a / 2 ? 'select' : compare && x > a + v / 2 ? 'b' : 'a'
    // With the phone on its side everything can fit: then nothing is chosen, and the last place stands
    const all = el.scrollWidth <= el.clientWidth + 1
    if (!all) at.current = { place, past: x - leftOf(el, place) }
    const next = { select: all || place === 'select', results: all || place !== 'select' }
    setSeen(p => (p.select === next.select && p.results === next.results ? p : next))
  }

  // The page opens on the results, and turning the phone keeps the place
  useLayoutEffect(() => {
    const el = area.current
    if (!el) return
    const place = () => {
      if (el.clientWidth === width.current) return
      width.current = el.clientWidth
      el.scrollLeft = leftOf(el, at.current.place) + Math.max(0, at.current.past)
      look()
    }
    place()
    const ro = new ResizeObserver(place)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  // What fits changes with the view (Trend is wider)
  useEffect(look, [mode])

  const go = (to: Place, top?: number) => {
    const el = area.current
    if (!el) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: leftOf(el, to), top, behavior: still ? 'instant' : 'smooth' })
  }
  // After a selection: once the new results are on the page, to their top
  useImperativeHandle(api, () => ({ slide: to => requestAnimationFrame(() => go(to, 0)) }))

  return (
    <>
      <div className="phscroll" ref={area} onScroll={look}>
        <div className={`phinner ph-${mode}`}>
          <div className="phbar" role="toolbar" aria-label="Move around">
            <button className={seen.select ? 'on' : ''} aria-current={seen.select || undefined} onClick={() => go('select')}>Select</button>
            <button className={seen.results ? 'on' : ''} aria-current={seen.results || undefined}
              onClick={() => { if (!seen.results || seen.select) go(compare ? active : 'a') }}>Break down</button>
            <span className="grip" aria-hidden="true" />
            <button aria-haspopup="dialog" onClick={() => setOpen(true)}>Settings</button>
          </div>
          <div className="phside" aria-hidden="true"><span className="grip" /></div>
          {list}
          {results}
        </div>
      </div>
      {open && <SettingsPanel onClose={() => setOpen(false)}>{settings}</SettingsPanel>}
    </>
  )
}

/** The settings, as wide as the screen. Choices take effect at once; it closes by its own button. */
function SettingsPanel({ onClose, children }: { onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
  }, [])
  return (
    <dialog ref={ref} className="phset" aria-label="Settings" onClose={onClose}>
      <div className="dhead"><h2>Settings</h2><button onClick={() => ref.current?.close()}>Close</button></div>
      {children}
    </dialog>
  )
}
