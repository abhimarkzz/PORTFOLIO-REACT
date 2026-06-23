import { Component } from 'react'
import ErrorFallback from './ErrorFallback'

/**
 * ErrorBoundary - catches runtime errors anywhere in its child tree,
 * logs them, and renders a friendly fallback UI instead of a blank screen.
 * Must be a class component (React error boundaries require lifecycle
 * methods that have no Hook equivalent).
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    // In production this would be sent to an error-reporting service
    console.error('ErrorBoundary caught an error:', error, info)
  }

  handleReload = () => {
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback onReload={this.handleReload} />
    }
    return this.props.children
  }
}

export default ErrorBoundary
