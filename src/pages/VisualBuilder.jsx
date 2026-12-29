import App from '../App.jsx'
import AdminLogin from './AdminLogin.jsx'

export default function VisualBuilder() {
  if (sessionStorage.getItem('lumiere.admin-auth') !== 'true') return <AdminLogin />
  return <App initialMode="builder" />
}
