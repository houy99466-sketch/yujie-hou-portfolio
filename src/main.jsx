import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import '@fontsource-variable/manrope/index.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './styles.css'
import './design.css'
import './folio.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
import './journal.css'
