import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Indexhome from './pages/home/Indexhome.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Indexhome />
  </StrictMode>,
)
