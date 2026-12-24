import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/geist'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// En production, React reprend la page pré-rendue sans la redessiner.
// En développement, le conteneur est vide.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
