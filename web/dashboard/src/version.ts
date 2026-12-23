// The dashboard's version, build date and commit, put in by vite.config.ts at build time (cbrief-040, item 9).
// The number lives only in package.json.

declare const __DASHBOARD_VERSION__: string
declare const __DASHBOARD_BUILT__: string
declare const __DASHBOARD_UPDATE_NUMBER__: string
declare const __DASHBOARD_COMMIT__: string

/**
 * The label after the version's number while the dashboard is being tried out (Henrik, 2026-12-22: "let's call this
 * version of the dashboard 'version 1 (beta)'"). To drop it, make it ''.
 */
const STAGE = ' (beta)'
/**
 * The version as people see it: the major number from package.json and the label, "1 (beta)". Fixes (1.0.1) and new
 * features (1.1) still show "1 (beta)" until Henrik says otherwise; the build date and commit in About tell them apart.
 */
export const VERSION = `${__DASHBOARD_VERSION__.split('.')[0]}${STAGE}`
/** The build's date in Toronto, as 2026-12-22. */
export const BUILT = __DASHBOARD_BUILT__
/** The commit the build was made from, with "+" if the dashboard's, scripts' or mappings' files had changes not committed. */
export const COMMIT = __DASHBOARD_COMMIT__

/** For citations and the comment line of a download: "Budgetpedia dashboard version 1 (beta)". */
export const VERSION_WORDS = `Budgetpedia dashboard version ${VERSION}`
/** The build's date in words, "December 22, 2026": in the header under the version. */
export const BUILT_WORDS = new Date(BUILT + 'T12:00:00').toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })
  + (__DASHBOARD_UPDATE_NUMBER__ && ` (${__DASHBOARD_UPDATE_NUMBER__})`)  // "(2)" for a second update that day
/** At the foot of the page and in About: "Dashboard version 1 (beta) · built December 22, 2026". */
export const VERSION_LINE = `Dashboard version ${VERSION} · built ${BUILT_WORDS}`
