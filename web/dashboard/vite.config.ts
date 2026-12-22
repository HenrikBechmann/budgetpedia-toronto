import react from '@vitejs/plugin-react'
import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'

// The built copy must never say its groupings are "not yet committed" (Henrik, 2026-12-22, wording item 8):
// the build stops unless the exported lenses.json dates every mapping file from a commit.
// Commit the mapping files, run scripts/export_dashboard.py, then build.
function committedGroupings(): Plugin {
  return {
    name: 'committed-groupings',
    apply: 'build',
    buildStart() {
      const g = JSON.parse(readFileSync(new URL('./public/data/lenses.json', import.meta.url), 'utf8')).groupings_as_of
      if (!g?.date || !g.complete) {
        this.error('public/data/lenses.json has groupings from mapping files not yet committed. '
          + 'Commit the mapping files, run scripts/export_dashboard.py again, then build.')
      }
    },
  }
}

// The dashboard's version, from package.json only (cbrief-040): the first deploy is 1.0; new features raise the minor
// number (1.1); fixes alone raise the patch number (1.0.1). The build adds its date and the commit it was built from,
// with "+" when the dashboard's or the scripts' files had changes not yet committed. The version stays out of the
// address: v=1 there is the link format (url.ts), a different thing.
const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'))
const git = (cmd: string) => { try { return execSync(cmd, { cwd: new URL('.', import.meta.url) }).toString().trim() } catch { return '' } }
const commit = git('git rev-parse --short HEAD') + (git('git status --porcelain -- . ../../scripts ../../mappings') ? '+' : '')
// The date in Toronto, not UTC, so that a build after 7 p.m. isn't dated the next day (cbrief-041, item 7)
const built = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Toronto' })

// Served at budgetpedia.ca/dashboard/. The build goes into the Firebase site's folder.
// The dev server avoids 8080, which the Workboxes project uses.
export default defineConfig({
  plugins: [react(), committedGroupings()],
  define: {
    __DASHBOARD_VERSION__: JSON.stringify(pkg.version),
    __DASHBOARD_BUILT__: JSON.stringify(built),
    __DASHBOARD_COMMIT__: JSON.stringify(commit),
  },
  base: '/dashboard/',
  build: { outDir: '../public/dashboard', emptyOutDir: true, chunkSizeWarningLimit: 2000 },
  server: { port: 5181, strictPort: true },
  preview: { port: 5182, strictPort: true },
})
