
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Application1 from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Application1 />
  </StrictMode>
)
