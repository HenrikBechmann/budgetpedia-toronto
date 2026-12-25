import '../../public/visits.js' // first, so that it reads the address before the dashboard changes it
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import SupportView from './SupportView.tsx'
import { VIEW } from './support.ts'

// The property tax page has an address of its own. Any other address is the dashboard, as before.
const Page = new URLSearchParams(location.search).get('view') === VIEW ? SupportView : App

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)
