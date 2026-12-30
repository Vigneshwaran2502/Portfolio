import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import './index.css'
import App from './App.jsx'

// Normalize direct section links to the same anchors used by the portfolio.
const section = location.pathname.split('/')[1]
if (/^(home|about|skills|projects|experience|achievements|certifications|education|coding|gallery|contact|mineloop)$/.test(section)) {
  history.replaceState(null, '', '/' + location.search + (location.hash || '#' + section))
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {import.meta.env.PROD && <Analytics />}
    {import.meta.env.PROD && <SpeedInsights />}
  </StrictMode>,
)
