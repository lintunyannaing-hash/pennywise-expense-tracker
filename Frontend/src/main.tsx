import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { MonthProvider } from './context/MonthContext.tsx'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <MonthProvider>
        <App />
      </MonthProvider>
    </BrowserRouter>
  </StrictMode>,
)
