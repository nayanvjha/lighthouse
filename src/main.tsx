import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Self-hosted variable fonts (perf + reliability, no external CDN)
import '@fontsource-variable/sora'
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'

import './styles/globals.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
