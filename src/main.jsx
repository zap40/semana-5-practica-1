import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Se eliminó la importación de index.css porque el archivo fue borrado
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)