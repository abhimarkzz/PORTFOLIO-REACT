import { useRef, useState } from 'react'
import { validateEmail } from '../../utils/validation'

/**
 * NewsletterForm - Uncontrolled Component.
 *
 * The email input is NOT driven by React state on every keystroke.
 * Instead, a ref points directly at the DOM node, and we read
 * `inputRef.current.value` only when the form is submitted.
 */
export default function NewsletterForm() {
  const inputRef = useRef(null)
  const [status, setStatus] = useState(null) // 'success' | 'error' | null

  const handleSubmit = (e) => {
    e.preventDefault()
    const value = inputRef.current.value // read uncontrolled value on submit

    if (validateEmail(value)) {
      setStatus('success')
      inputRef.current.value = '' // clear the uncontrolled input directly
    } else {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
      <input
        ref={inputRef}
        type="email"
        placeholder="Subscribe to my newsletter..."
        className="flex-1 glass rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        className="px-6 py-3 rounded-xl glass font-semibold hover:bg-white/10 transition"
      >
        Subscribe
      </button>
      {status === 'success' && (
        <p className="text-emerald-400 text-sm sm:self-center">Subscribed! 🎉</p>
      )}
      {status === 'error' && (
        <p className="text-red-400 text-sm sm:self-center">Please enter a valid email.</p>
      )}
    </form>
  )
}
