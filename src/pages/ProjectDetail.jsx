import { useParams, Link } from 'react-router-dom'
import { projects } from '../utils/data'
import { useAppContext } from '../context/AppContext'

/**
 * ProjectDetail - Dynamic Route (/project/:id)
 * Reads the :id param from React Router and looks up the matching project.
 */
export default function ProjectDetail() {
  const { id } = useParams()
  const { recentlyViewed } = useAppContext()
  const project = projects.find((p) => p.id === Number(id))

  if (!project) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Project not found</h2>
        <Link to="/projects" className="text-blue-400 hover:underline">
          ← Back to Projects
        </Link>
      </section>
    )
  }

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <Link to="/projects" className="text-sm text-blue-400 hover:underline">
        ← Back to Projects
      </Link>
      <div className="glass rounded-2xl overflow-hidden mt-4">
        <img src={project.image} alt={project.title} className="w-full h-64 object-cover" />
        <div className="p-6">
          <h1 className="text-2xl font-bold mb-2">{project.title}</h1>
          <p className="text-slate-400 mb-4">{project.description}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tech.map((t) => (
              <span key={t} className="text-xs px-2 py-1 rounded-full bg-white/10">
                {t}
              </span>
            ))}
          </div>
          <div className="flex gap-3">
            <a href={project.demo} className="px-4 py-2 rounded-lg bg-brand-gradient text-sm font-semibold">
              Live Demo
            </a>
            <a href={project.repo} className="px-4 py-2 rounded-lg glass text-sm font-semibold">
              GitHub Repo
            </a>
          </div>

          {recentlyViewed && (
            <p className="text-xs text-slate-500 mt-6">
              Last viewed project: {recentlyViewed.title}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
