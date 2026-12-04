import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AsciiWind from './AsciiWind.jsx'
import Projects from './Projects.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Projects homeHref={import.meta.env.BASE_URL} />
    <AsciiWind />
  </StrictMode>,
)
