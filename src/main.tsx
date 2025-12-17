import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { ThemeProvider } from './context/ThemeContext'
import { TradeProvider } from './context/TradeContext'
import { LanguageProvider } from './context/LanguageContext'
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LanguageProvider>
      <ThemeProvider>
        <TradeProvider>
          <App />
        </TradeProvider>
      </ThemeProvider>
    </LanguageProvider>
  </React.StrictMode>,
)

