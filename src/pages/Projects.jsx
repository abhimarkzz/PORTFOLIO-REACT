import { Outlet, useLocation } from 'react-router-dom'
import ProjectsContainer from '../containers/ProjectsContainer/ProjectsContainer'

/**
 * Projects page - hosts the ProjectsContainer for the base /projects route,
 * and renders nested routes (/projects/frontend, /projects/backend) via
 * <Outlet />, which render their own ProjectsContainer with a fixed category.
 */
export default function Projects() {
  const location = useLocation()
  const isNested = location.pathname !== '/projects'

  return (
    <section id="projects" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <h2 className="section-heading">
        Featured <span className="gradient-text">Projects</span>
      </h2>

      {isNested ? <Outlet /> : <ProjectsContainer />}
    </section>
  )
}
