import { useReducer, useEffect, useMemo } from 'react'
import { projects as allProjects } from '../../utils/data'
import ProjectsUI from '../../components/Projects/ProjectsUI'

/**
 * ProjectsContainer - "Smart" container component.
 *
 * Responsibilities (Container/Presenter pattern):
 *  - "Fetch" project data (simulated async load)
 *  - Own filter + search state (lifted state shared across the UI)
 *  - Apply filtering logic
 *  - Compute derived state (filtered count)
 *
 * Uses useReducer to manage the combined filter/search state, since
 * both fields change together and benefit from a single reducer.
 *
 * Optionally restricts the list to a single `category` (used by the
 * nested /projects/frontend and /projects/backend routes).
 */
const initialState = { filter: 'all', search: '' }

function filterReducer(state, action) {
  switch (action.type) {
    case 'SET_FILTER':
      return { ...state, filter: action.payload }
    case 'SET_SEARCH':
      return { ...state, search: action.payload }
    default:
      return state
  }
}

export default function ProjectsContainer({ category }) {
  const [state, dispatch] = useReducer(filterReducer, {
    ...initialState,
    filter: category || 'all',
  })

  // Simulate fetching data on mount (in a real app: fetch('/api/projects'))
  useEffect(() => {
    // no-op: data is statically imported, but this is where an API
    // call and loading/error state would be handled in production.
  }, [])

  // If this container is rendered for a fixed category route
  // (/projects/frontend or /projects/backend), lock the filter.
  useEffect(() => {
    if (category) {
      dispatch({ type: 'SET_FILTER', payload: category })
    }
  }, [category])

  const filteredProjects = useMemo(() => {
    return allProjects.filter((p) => {
      const matchesFilter = state.filter === 'all' || p.category === state.filter
      const matchesSearch = p.title.toLowerCase().includes(state.search.toLowerCase())
      return matchesFilter && matchesSearch
    })
  }, [state.filter, state.search])

  return (
    <ProjectsUI
      projects={filteredProjects}
      filter={state.filter}
      search={state.search}
      onFilterChange={(value) => dispatch({ type: 'SET_FILTER', payload: value })}
      onSearchChange={(value) => dispatch({ type: 'SET_SEARCH', payload: value })}
      filteredCount={filteredProjects.length}
      totalCount={allProjects.length}
    />
  )
}
