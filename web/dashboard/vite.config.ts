import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served at budgetpedia.ca/dashboard/. The build goes into the Firebase site's folder.
// The dev server avoids 8080, which the Workboxes project uses.
export default defineConfig({
  plugins: [react()],
  base: '/dashboard/',
  build: { outDir: '../public/dashboard', emptyOutDir: true, chunkSizeWarningLimit: 2000 },
  server: { port: 5181, strictPort: true },
  preview: { port: 5182, strictPort: true },
})
