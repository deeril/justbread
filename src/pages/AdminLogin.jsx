import { useState } from 'react'

const ADMIN_EMAIL = 'tobiayodele95@gmail.com'
const ADMIN_PASSWORD_HASH = '9d627eaf7b5c6a0e0c64df148d4460c8a6c76fb9401e1be9d6ea7e1d5db247be'

async function hashPassword(value) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))
  return [...new Uint8Array(bytes)].map(byte => byte.toString(16).padStart(2, '0')).join('')
}

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)
    const matches = email.trim().toLowerCase() === ADMIN_EMAIL && await hashPassword(password) === ADMIN_PASSWORD_HASH
    setLoading(false)
    if (!matches) {
      setError('Incorrect email or password.')
      return
    }
    sessionStorage.setItem('lumiere.admin-auth', 'true')
    window.location.assign('/admin')
  }

  return (
    <main className="min-h-screen grid place-items-center bg-[#F4F5F7] px-4">
      <form onSubmit={submit} className="w-full max-w-md bg-white border border-gray-200 rounded-xl shadow-xl p-8 space-y-5">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#C49A83] font-semibold">LUMIÈRE CMS</p>
          <h1 className="text-3xl font-serif mt-2">Admin login</h1>
          <p className="text-sm text-gray-500 mt-2">Sign in to manage the storefront.</p>
        </div>
        <label className="block text-sm font-medium">
          Email
          <input type="email" value={email} onChange={event => setEmail(event.target.value)} required autoComplete="email" className="mt-1.5 w-full border border-gray-300 rounded-lg px-3 py-2.5" />
        </label>
        <label className="block text-sm font-medium">
          Password
          <input type="password" value={password} onChange={event => setPassword(event.target.value)} required autoComplete="current-password" className="mt-1.5 w-full border border-gray-300 rounded-lg px-3 py-2.5" />
        </label>
        {error && <p role="alert" className="text-sm text-rose-600">{error}</p>}
        <button disabled={loading} type="submit" className="w-full bg-[#1A1A1A] text-white rounded-lg py-3 text-sm font-semibold disabled:opacity-60">
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </main>
  )
}
