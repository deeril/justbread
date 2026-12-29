import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Storefront from './pages/Storefront.jsx'
import Admin from './pages/Admin.jsx'
import VisualBuilder from './pages/VisualBuilder.jsx'
import AdminLogin from './pages/AdminLogin.jsx'

const route = window.location.hash.slice(1) || 'storefront'
const Page = route === 'admin-login' ? AdminLogin : route === 'admin' ? Admin : route === 'builder' ? VisualBuilder : Storefront

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)
