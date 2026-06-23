import { useAppContext } from '../context/AppContext'
import { projects } from '../utils/data'

/**
 * AdminDashboard - protected page, only reachable when isAuthenticated
 * is true (enforced by <ProtectedRoute /> in App.jsx).
 */
export default function AdminDashboard() {
  const { logout, profile, recentlyViewed } = useAppContext()

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold">
          Admin <span className="gradient-text">Dashboard</span>
        </h2>
        <button onClick={logout} className="px-4 py-2 rounded-lg glass text-sm font-semibold hover:bg-white/10">
          Logout
        </button>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <div className="glass rounded-xl p-4">
          <p className="text-sm text-slate-400">Total Projects</p>
          <p className="text-2xl font-bold">{projects.length}</p>
        </div>
        <div className="glass rounded-xl p-4">
          <p className="text-sm text-slate-400">Repositories</p>
          <p className="text-2xl font-bold">{profile.stats.repositories}</p>
        </div>
        <div className="glass rounded-xl p-4">
          <p className="text-sm text-slate-400">Stars</p>
          <p className="text-2xl font-bold">{profile.stats.stars}</p>
        </div>
      </div>

      <div className="glass rounded-xl p-4">
        <h3 className="font-semibold mb-2">Recently Viewed Project</h3>
        <p className="text-sm text-slate-400">
          {recentlyViewed ? recentlyViewed.title : 'No project viewed yet.'}
        </p>
      </div>
    </section>
  )
}
