import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import '@fontsource/marcellus/latin-400.css'
import '@fontsource/ibm-plex-sans/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/anton/latin-400.css'
import '@fontsource/bodoni-moda/latin-400-italic.css'
import './styles.css'
import './components/hero.css'
import './components/projects.css'
import App from './App.jsx'
import { base } from './routes.js'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter basename={base} useTransitions={false}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// No site compilado o HTML já vem pronto; em desenvolvimento ele começa vazio.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
