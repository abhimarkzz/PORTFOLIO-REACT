import { createContext, useContext, useState } from 'react'
import { useTheme } from '../hooks/useTheme'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { profile as profileData } from '../utils/data'

/**
 * AppContext - Global State (Context API)
 * Holds cross-cutting state that many components need:
 *  - theme (dark/light)
 *  - profile data
 *  - currently selected project (global selection)
 *  - "recently viewed" project (persisted to localStorage)
 *  - fake authentication flag for the protected /admin route
 */
const AppContext = createContext(null)

export function AppProvider({ children }) {
  const { theme, toggleTheme } = useTheme()
  const [profile] = useState(profileData)
  const [selectedProject, setSelectedProject] = useState(null)

  // Browser storage: remember the last project the user viewed
  const [recentlyViewed, setRecentlyViewed] = useLocalStorage('recently-viewed-project', null)

  // Fake authentication for the /admin protected route
  const [isAuthenticated, setIsAuthenticated] = useLocalStorage('is-authenticated', false)

  const login = () => setIsAuthenticated(true)
  const logout = () => setIsAuthenticated(false)

  const addRecentlyViewed = (project) => setRecentlyViewed(project)

  const value = {
    theme,
    toggleTheme,
    profile,
    selectedProject,
    setSelectedProject,
    recentlyViewed,
    addRecentlyViewed,
    isAuthenticated,
    login,
    logout,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

// Custom hook for consuming the context (pairs with useContext)
export function useAppContext() {
  const ctx = useContext(AppContext)
  if (!ctx) {
    throw new Error('useAppContext must be used within an AppProvider')
  }
  return ctx
}
