import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { PAY_LINK } from './lib/constants'

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
  }
}

document.addEventListener('click', (e) => {
  const link = (e.target as HTMLElement)?.closest('a')
  if (link?.href === PAY_LINK) {
    window.fbq?.('track', 'InitiateCheckout')
  }
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
