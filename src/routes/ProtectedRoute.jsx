import { Navigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

/**
 * ProtectedRoute - guards routes that require (fake) authentication.
 * If the user is not authenticated, redirect to /login.
 * Demonstrates: protected routing with React Router DOM + Context API.
 */
export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAppContext()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children
}
