import React from 'react'
import { watchInstall } from './lib/install'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { registerSW } from 'virtual:pwa-register'
import App from './App'
import './styles.css'
import './polish.css'
import './styles/comfort.css'
import './styles/i18n.css'
import './styles/colourblind.css'
import { startOffline } from './lib/offlineStart'
import { initLang } from './i18n'
import { applyTheme, storedTheme } from './lib/themes'
import { applySize, storedSize } from './lib/textSize'

// Apply the saved theme before the first paint. App re-checks it against the player's level once history loads.
applyTheme(storedTheme() ?? 'neon', false)
initLang()
applySize(storedSize(), false)

startOffline(() => registerSW({ immediate: true }))
watchInstall()
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><BrowserRouter><App /></BrowserRouter></React.StrictMode>)
