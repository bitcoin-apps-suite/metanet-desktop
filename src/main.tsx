import './fetchProxy'
import './basic-dark-theme.css'
import React from 'react'
import { createRoot } from 'react-dom/client'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import CustomUserInterface from './components/CustomUserInterface'
import DynamicThemeProvider from './components/DynamicThemeProvider'
import { onWalletReady } from './onWalletReady'
import ErrorBoundary from './ErrorBoundary'
import { tauriFunctions } from './tauriFunctions'
import packageJson from '../package.json'

// Create the root and render:
const rootElement = document.getElementById('root')
if (rootElement) {
  const root = createRoot(rootElement)

  root.render(
    <React.StrictMode>
      <DynamicThemeProvider>
        <ErrorBoundary>
          <CustomUserInterface
            onWalletReady={onWalletReady}
            nativeHandlers={tauriFunctions}
            appVersion={packageJson.version}
            appName="BSV Desktop"
          />
        </ErrorBoundary>
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </DynamicThemeProvider>
    </React.StrictMode>
  )
}
