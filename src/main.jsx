import {routes} from './locales.js'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const code = location.pathname.split('/')[1]
const language = ['en','fr','es','ar'].includes(code) ? code : 'en'
const hub = location.pathname.split('/')[2]===routes[language]
if (location.pathname === '/') {
  try {
    const saved = localStorage.getItem('language')
    if (['en','fr','es','ar'].includes(saved)) location.replace('/' + saved + '/' + location.search + location.hash)
  } catch { /* Browser storage is optional. */ }
}
if (import.meta.env.DEV) {
  document.documentElement.lang = language
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
  import('./profile.js').then(({profile}) => createRoot(root).render(<App hub={hub} language={language} t={profile(language)} />))
} else {
  const t = JSON.parse(document.getElementById('profile').textContent)
  hydrateRoot(root, <App hub={hub} language={language} t={t} />)
}
