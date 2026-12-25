import react from '@vitejs/plugin-react'
import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'

// The built copy must never say its groupings are "not yet committed" (Henrik, 2026-12-22, wording item 8):
// the build stops unless the exported lenses.json and support.json date every mapping file from a commit.
// Commit the mapping files, run scripts/export_dashboard.py, then build.
function committedGroupings(): Plugin {
  return {
    name: 'committed-groupings',
    apply: 'build',
    buildStart() {
      for (const file of ['lenses.json', 'support.json']) {
        const g = JSON.parse(readFileSync(new URL(`./public/data/${file}`, import.meta.url), 'utf8')).groupings_as_of
        if (!g?.date || !g.complete) this.error(`public/data/${file} has groupings from mapping files not yet committed. `
          + 'Commit the mapping files, run scripts/export_dashboard.py again, then build.')
      }
    },
  }
}

// The dashboard's version, from package.json only (cbrief-040): the first deploy is 1.0; new features raise the minor
// number (1.1); fixes alone raise the patch number (1.0.1). The build adds its date and the commit it was built from,
// with "+" when the dashboard's, the front page's or the scripts' files had changes not yet committed. The version stays
// out of the address: v=1 there is the link format (url.ts), a different thing.
const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'))
const git = (cmd: string) => { try { return execSync(cmd, { cwd: new URL('.', import.meta.url) }).toString().trim() } catch { return '' } }
const commit = git('git rev-parse --short HEAD') + (git('git status --porcelain -- . ../public/index.html ../public/visits.js ../../scripts ../../mappings') ? '+' : '')
// The date in Toronto, not UTC, so that a build after 7 p.m. isn't dated the next day (cbrief-041, item 7)
const built = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Toronto' })
// A second update on the same day has a number beside its date, such as "(2)" (Henrik, 2026-12-23). It comes from the
// front page's "Last updated" line, so that the two agree: change that line, and commit it, before building.
const updated = /Last updated ([A-Z][a-z]+ \d+, \d{4})(?: \((\d+)\))?\./.exec(readFileSync(new URL('../public/index.html', import.meta.url), 'utf8'))
const today = new Date(built + 'T12:00:00').toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })
const updateNumber = updated?.[1] === today ? updated[2] ?? '' : ''

// Without that line the number would be lost without a word, so the build stops (cbrief-052). A line with no number, or
// for another day, is fine.
function lastUpdatedLine(): Plugin {
  return {
    name: 'last-updated-line',
    apply: 'build',
    buildStart() {
      if (!updated) {
        this.error('web/public/index.html has no "Last updated" line that the build can read. It takes the number of a '
          + 'second update on the same day from there. Write it as "Last updated December 23, 2026." or '
          + '"Last updated December 23, 2026 (2).", commit it, then build.')
      }
    },
  }
}

// Served at budgetpedia.ca/dashboard/. The build goes into the Firebase site's folder.
// The dev server avoids 8080, which the Workboxes project uses.
export default defineConfig({
  plugins: [react(), committedGroupings(), lastUpdatedLine()],
  define: {
    __DASHBOARD_VERSION__: JSON.stringify(pkg.version),
    __DASHBOARD_BUILT__: JSON.stringify(built),
    __DASHBOARD_UPDATE_NUMBER__: JSON.stringify(updateNumber),
    __DASHBOARD_COMMIT__: JSON.stringify(commit),
  },
  base: '/dashboard/',
  build: { outDir: '../public/dashboard', emptyOutDir: true, chunkSizeWarningLimit: 2000 },
  // main.tsx takes in ../public/visits.js, which is outside this folder
  server: { port: 5181, strictPort: true, fs: { allow: ['.', '../public'] } },
  preview: { port: 5182, strictPort: true },
})
