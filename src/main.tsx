import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/fonts.css'
import './styles/global.css'
import App from './App.tsx'
import { pageForPath, preloadOtherPages } from './pages'

function start() {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
  preloadOtherPages()
}

// Download the code for the page being opened before React starts, so it can take over the
// pre-rendered HTML in one step. If the download fails, start anyway (the page will retry).
pageForPath(window.location.pathname).preload().then(start, start)
