import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import Login from "./Login.jsx"
import Router from './pages/Router.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    < BrowserRouter>
       <Router />
    </BrowserRouter>
  </StrictMode>,
)
