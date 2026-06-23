import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Contact from './pages/Contact'
import Login from './pages/Login'
import AdminDashboard from './pages/AdminDashboard'
import ProtectedRoute from './routes/ProtectedRoute'
import ProjectsContainer from './containers/ProjectsContainer/ProjectsContainer'

/**
 * App - top-level routing.
 *
 * - Basic routes: /, /about, /projects, /contact
 * - Nested routes: /projects/frontend, /projects/backend (rendered inside
 *   the <Projects /> layout via <Outlet />)
 * - Dynamic route: /project/:id
 * - Protected route: /admin (requires fake auth, redirects to /login)
 */
export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          <Route path="/projects" element={<Projects />}>
            <Route path="frontend" element={<ProjectsContainer category="frontend" />} />
            <Route path="backend" element={<ProjectsContainer category="backend" />} />
          </Route>

          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>

      <footer className="text-center text-xs text-slate-500 py-6 border-t border-white/5">
        © 2026 T Abhishek · Built using React + Tailwind + Framer Motion
      </footer>
    </div>
  )
}
