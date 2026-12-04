import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AsciiWind from './AsciiWind.jsx'
import Resume from './Resume.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Resume homeHref={import.meta.env.BASE_URL} />
    <AsciiWind />
  </StrictMode>,
)
