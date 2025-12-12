import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { PublicClientApplication } from '@azure/msal-browser'
import { MsalProvider } from '@azure/msal-react'
import { msalConfig } from './utils/authConfig'
import App from './App'
import './index.css'

const hasWindow = typeof window !== 'undefined'
const hasSubtleCrypto = hasWindow && typeof window.crypto !== 'undefined' && typeof window.crypto.subtle !== 'undefined'
const isSecureContext = hasWindow && (window.isSecureContext ?? false)
const canInitializeMsal = hasSubtleCrypto && isSecureContext

const msalInstance = canInitializeMsal ? new PublicClientApplication(msalConfig) : null

if (hasWindow && !canInitializeMsal) {
  console.warn(
    '[MSAL] window.crypto.subtle indisponível. Execute o app em um contexto seguro (HTTPS) para habilitar o login com Microsoft.',
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {msalInstance ? (
      <MsalProvider instance={msalInstance}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </MsalProvider>
    ) : (
      <BrowserRouter>
        <App />
      </BrowserRouter>
    )}
  </React.StrictMode>,
)
