// The dashboard's version, build date and commit, put in by vite.config.ts at build time (cbrief-040, item 9).
// The number lives only in package.json.

declare const __DASHBOARD_VERSION__: string
declare const __DASHBOARD_BUILT__: string
declare const __DASHBOARD_UPDATE_NUMBER__: string
declare const __DASHBOARD_COMMIT__: string

/**
 * A label after the version's number, such as ' (beta)', or '' for none. It was ' (beta)' from 2026-12-22 until version
 * 1.6.0, when Henrik took it off (2026-12-26).
 */
const STAGE = ''
/**
 * The version as people see it: all three numbers from package.json, and the label if there is one, "1.6.0", so that a reader can
 * tell one update from the next (Henrik, 2026-12-25). The "v=1" in links is the link format, not this.
 */
export const VERSION = `${__DASHBOARD_VERSION__}${STAGE}`
/** The build's date in Toronto, as 2026-12-22. */
export const BUILT = __DASHBOARD_BUILT__
/** The commit the build was made from, with "+" if the dashboard's, scripts' or mappings' files had changes not committed. */
export const COMMIT = __DASHBOARD_COMMIT__

/** For citations and the comment line of a download: "Budgetpedia dashboard version 1.6.0". */
export const VERSION_WORDS = `Budgetpedia dashboard version ${VERSION}`
/** The build's date in words, "December 22, 2026": in the header under the version. */
export const BUILT_WORDS = new Date(BUILT + 'T12:00:00').toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })
  + (__DASHBOARD_UPDATE_NUMBER__ && ` (${__DASHBOARD_UPDATE_NUMBER__})`)  // "(2)" for a second update that day
/** At the foot of the page and in About: "Dashboard version 1.6.0 · built December 26, 2026". */
export const VERSION_LINE = `Dashboard version ${VERSION} · built ${BUILT_WORDS}`
