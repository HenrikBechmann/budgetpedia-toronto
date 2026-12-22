import react from '@vitejs/plugin-react'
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

// Served at budgetpedia.ca/dashboard/. The build goes into the Firebase site's folder.
// The dev server avoids 8080, which the Workboxes project uses.
export default defineConfig({
  plugins: [react(), committedGroupings()],
  base: '/dashboard/',
  build: { outDir: '../public/dashboard', emptyOutDir: true, chunkSizeWarningLimit: 2000 },
  server: { port: 5181, strictPort: true },
  preview: { port: 5182, strictPort: true },
})
