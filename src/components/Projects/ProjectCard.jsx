import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import { useAppContext } from '../../context/AppContext'

/**
 * ProjectCard - "Dumb"/presentational component.
 *
 * State colocation: the tilt/hover rotation only matters to THIS card,
 * so it lives here via useState rather than being lifted to a parent.
 */
export default function ProjectCard({ project }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 })
  const { addRecentlyViewed } = useAppContext()

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientY - rect.top - rect.height / 2) / 10
    const y = (e.clientX - rect.left - rect.width / 2) / -10
    setRotate({ x, y })
  }

  const handleMouseLeave = () => setRotate({ x: 0, y: 0 })

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX: rotate.x, rotateY: rotate.y }}
      whileHover={{ scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
      className="glass rounded-2xl overflow-hidden group hover:shadow-2xl hover:shadow-blue-500/20 transition-shadow"
    >
      <img src={project.image} alt={project.title} className="w-full h-44 object-cover" />
      <div className="p-5">
        <h3 className="text-lg font-bold mb-1">{project.title}</h3>
        <p className="text-sm text-slate-400 mb-3">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((t) => (
            <span key={t} className="text-xs px-2 py-1 rounded-full bg-white/10">
              {t}
            </span>
          ))}
        </div>
        <div className="flex gap-3">
          <a
            href={project.demo}
            className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-brand-gradient text-xs font-semibold hover:opacity-90"
          >
            <FiExternalLink /> Live Demo
          </a>
          <a
            href={project.repo}
            className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg glass text-xs font-semibold hover:bg-white/10"
          >
            <FiGithub /> GitHub Repo
          </a>
        </div>
        <Link
          to={`/project/${project.id}`}
          onClick={() => addRecentlyViewed(project)}
          className="block text-center mt-3 text-xs text-blue-400 hover:underline"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  )
}
