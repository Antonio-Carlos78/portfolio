import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './styles.css'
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
