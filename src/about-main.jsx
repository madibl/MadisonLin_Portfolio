import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AsciiWind from './AsciiWind.jsx'
import About from './About.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <About homeHref={import.meta.env.BASE_URL} />
    <AsciiWind />
  </StrictMode>,
)
