import App from '../App.jsx'
import AdminLogin from './AdminLogin.jsx'

export default function Admin() {
  if (sessionStorage.getItem('lumiere.admin-auth') !== 'true') return <AdminLogin />
  return <App initialMode="admin" />
}
