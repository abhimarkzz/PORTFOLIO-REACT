import ProjectCard from './ProjectCard'

/**
 * ProjectsUI - "Dumb" presentational component.
 * Receives all data and handlers via props from ProjectsContainer.
 * Only responsible for rendering markup - no business logic, no fetching.
 */
export default function ProjectsUI({
  projects,
  filter,
  search,
  onFilterChange,
  onSearchChange,
  filteredCount,
  totalCount,
}) {
  const categories = ['all', 'frontend', 'backend']

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div className="flex gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onFilterChange(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition ${
                filter === cat ? 'bg-brand-gradient' : 'glass hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search projects..."
          className="glass rounded-full px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 sm:w-64"
        />
      </div>

      {/* Derived state: filteredCount is computed by the container from
          the filtered list, not stored separately */}
      <p className="text-sm text-slate-400 mb-4">
        Showing {filteredCount} of {totalCount} projects
      </p>

      {projects.length === 0 ? (
        <p className="text-center text-slate-400 py-10">No projects match your search.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  )
}
