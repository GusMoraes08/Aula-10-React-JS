import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Produto from './Produto.jsx'
import Formulario from './Formulario.jsx' 
import Passagem from './Passagem.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Produto />
    <Formulario />
    <Passagem />
  </StrictMode>,
)