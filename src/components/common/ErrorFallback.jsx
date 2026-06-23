import { FiAlertTriangle, FiRefreshCw } from 'react-icons/fi'

/**
 * ErrorFallback - friendly UI shown by ErrorBoundary when something
 * throws inside the React tree.
 */
export default function ErrorFallback({ onReload }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="glass rounded-2xl p-10 text-center max-w-md">
        <FiAlertTriangle className="text-5xl text-amber-400 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Something went wrong</h2>
        <p className="text-slate-400 mb-6">
          An unexpected error occurred while rendering this page. Please try
          reloading the application.
        </p>
        <button
          onClick={onReload}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-gradient font-semibold hover:opacity-90 transition"
        >
          <FiRefreshCw /> Reload Page
        </button>
      </div>
    </div>
  )
}
