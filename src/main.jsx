import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { FavoritesProvider } from './context/FavoritesContext.jsx'
import ErrorBoundary from './components/ErrorBoundary'

window.onerror = (msg, url, line, col, error) => {
  console.error('[Shirley Global Error]', { msg, url, line, col, error })
  return false
}

window.addEventListener('unhandledrejection', (event) => {
  console.error('[Shirley Unhandled Rejection]', event.reason)
})

const container = document.getElementById('root')

if (!container) {
  console.error('[Shirley] Elemento #root não encontrado no DOM')
} else {
  createRoot(container).render(
    <StrictMode>
      <ErrorBoundary>
        <BrowserRouter>
          <ThemeProvider>
            <FavoritesProvider>
              <App />
            </FavoritesProvider>
          </ThemeProvider>
        </BrowserRouter>
      </ErrorBoundary>
    </StrictMode>,
  )
}
