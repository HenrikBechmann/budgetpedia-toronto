// The dashboard's version, build date and commit, put in by vite.config.ts at build time (cbrief-040, item 9).
// The number lives only in package.json.

declare const __DASHBOARD_VERSION__: string
declare const __DASHBOARD_BUILT__: string
declare const __DASHBOARD_COMMIT__: string

/** "1.0" for 1.0.0; "1.0.1" for a fix. */
export const VERSION = __DASHBOARD_VERSION__.replace(/\.0$/, '')
/** The build's date, as 2026-12-22. */
export const BUILT = __DASHBOARD_BUILT__
/** The commit the build was made from, with "+" if the dashboard's, scripts' or mappings' files had changes not committed. */
export const COMMIT = __DASHBOARD_COMMIT__

/** For citations and the comment line of a download: "Budgetpedia dashboard 1.0". */
export const VERSION_WORDS = `Budgetpedia dashboard ${VERSION}`
/** At the foot of the page and in About: "Dashboard 1.0 · built December 22, 2026". */
export const VERSION_LINE = `Dashboard ${VERSION} · built ${new Date(BUILT + 'T12:00:00').toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })}`
