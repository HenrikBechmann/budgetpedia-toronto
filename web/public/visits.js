// Counts visits to budgetpedia.ca with GoatCounter, without cookies (cbrief-049). The front page loads this file, and the
// dashboard's build includes it (web/dashboard/src/main.tsx). The notice "Visits to this site", on the front page and in
// the dashboard's About, says what is counted: change it whenever this file or GoatCounter's settings change.
// It is our own request, not GoatCounter's script, because that one sends the page's whole address, and the dashboard's
// address holds the reader's selections. The parameters are at https://www.goatcounter.com/help/pixel
;(function () {
  var SITE = 'budgetpedia.ca'
  var COUNTER = 'https://budgetpedia.goatcounter.com/count'
  var MARK = 'budgetpedia-dont-count'
  // Fixed names: the dashboard's own title has the reader's selection in it
  var PAGES = {
    '/': 'Budgetpedia Toronto',
    '/index.html': 'Budgetpedia Toronto',
    '/dashboard': 'Dashboard',
    '/dashboard/': 'Dashboard',
    '/dashboard/index.html': 'Dashboard',
  }

  if (location.hostname !== SITE || !Object.hasOwn(PAGES, location.pathname)) return

  // For our own visits: opening either page with #dont-count marks this browser, and opening it again removes the mark.
  function marked() {
    try { return localStorage.getItem(MARK) === 'yes' } catch { return false }
  }
  function toggle() {
    if (location.hash !== '#dont-count') return
    history.replaceState(history.state, '', location.pathname + location.search)
    var on = !marked()
    try {
      if (on) localStorage.setItem(MARK, 'yes')
      else localStorage.removeItem(MARK)
      alert(on ? 'Your visits from this browser are no longer counted.' : 'Your visits from this browser are counted again.')
    } catch {
      alert("This browser doesn't let the site save that, so your visits are still counted.")
    }
  }

  /** The site the reader came from, without its path or query; nothing when it is this one. */
  function cameFrom() {
    try {
      var u = new URL(document.referrer)
      return u.hostname === SITE ? '' : u.protocol + '//' + u.host
    } catch { return '' }
  }

  function count() {
    if (marked()) return
    var name = PAGES[location.pathname]
    var q = new URLSearchParams({ p: name === 'Dashboard' ? '/dashboard/' : '/', t: name })
    var from = cameFrom()
    if (from) q.set('r', from)
    if (navigator.webdriver) q.set('b', '153') // a program is driving the browser: counted as a bot
    q.set('rnd', Math.random().toString(36).slice(2, 7)) // so that it isn't cached
    fetch(COUNTER + '?' + q, { mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true })
      .catch(function () { /* blocked or offline: the page doesn't need it */ })
  }

  /** An error here must never stop the page: the dashboard's own code runs after this file (cbrief-052). */
  function safely(what) {
    try { what() } catch { /* the page doesn't need it */ }
  }

  safely(toggle)
  window.addEventListener('hashchange', function () { safely(toggle) })
  // Count once, when the page is first seen: not a tab opened in the background and never looked at
  if (document.visibilityState === 'visible') safely(count)
  else document.addEventListener('visibilitychange', function seen() {
    if (document.visibilityState !== 'visible') return
    document.removeEventListener('visibilitychange', seen)
    safely(count)
  })
})()
