import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Storefront from './pages/Storefront.jsx'
import Admin from './pages/Admin.jsx'
import VisualBuilder from './pages/VisualBuilder.jsx'
import AdminLogin from './pages/AdminLogin.jsx'

const path = window.location.pathname.replace(/\/+$/, '') || '/'
const Page = path === '/admin-login' ? AdminLogin : path === '/admin' ? Admin : path === '/builder' ? VisualBuilder : Storefront

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)
