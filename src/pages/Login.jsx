import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

/**
 * Login - fake authentication page.
 * Clicking "Login" sets isAuthenticated = true in AppContext (persisted
 * to localStorage), then redirects to the protected /admin route.
 */
export default function Login() {
  const { login, isAuthenticated } = useAppContext()
  const navigate = useNavigate()

  const handleLogin = () => {
    login()
    navigate('/admin')
  }

  return (
    <section className="max-w-md mx-auto px-4 sm:px-6 py-24 text-center">
      <div className="glass rounded-2xl p-10">
        <h2 className="text-2xl font-bold mb-2">Admin Login</h2>
        <p className="text-slate-400 mb-6 text-sm">
          This is a fake authentication flow for demo purposes.
        </p>
        {isAuthenticated ? (
          <p className="text-emerald-400 mb-4 text-sm">You are already logged in.</p>
        ) : null}
        <button
          onClick={handleLogin}
          className="px-6 py-3 rounded-xl bg-brand-gradient font-semibold hover:opacity-90 transition"
        >
          Login as Admin
        </button>
      </div>
    </section>
  )
}
