import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { profile } from './profile.js'

export function render(language) {
  const t = profile(language)
  return { t, html: renderToString(<App language={language} t={t} />) }
}
