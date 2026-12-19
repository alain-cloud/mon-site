import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { profile } from './profile.js'

export function render(language,hub=false) {
  const t = profile(language)
  return { t, html: renderToString(<App hub={hub} language={language} t={t} />) }
}
