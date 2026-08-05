import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './styles/pandaos.css'
import './styles/branding.css'

import App from './App.jsx'


createRoot(document.getElementById('root')).render(

  <StrictMode>

    <App />

  </StrictMode>

)
