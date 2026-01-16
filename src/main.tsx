import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './app/App'
import './styles/index.css'
import { LiveVitalsProvider } from './context/LiveVitalsContext'

const root = document.getElementById('root')
if (!root) throw new Error('Root not found')

createRoot(root).render(
  <StrictMode>
    <LiveVitalsProvider>
      <App />
    </LiveVitalsProvider>
  </StrictMode>
)
w