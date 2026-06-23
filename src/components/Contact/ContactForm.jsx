import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiSend } from 'react-icons/fi'
import { validateContactForm } from '../../utils/validation'
import { useLocalStorage } from '../../hooks/useLocalStorage'

const DRAFT_KEY = 'contact-form-draft'

/**
 * ContactForm - Controlled Component.
 *
 * Every input's value is driven by useState (name, email, message),
 * and `onChange` updates state on every keystroke - the classic
 * "controlled component" pattern.
 *
 * Also demonstrates:
 *  - Controlled form validation (errors object, computed on submit/blur)
 *  - Browser storage: the in-progress draft is saved to localStorage
 *    via useEffect, and restored on mount.
 */
export default function ContactForm() {
  // Restore any saved draft from localStorage on first render
  const [draft, setDraft] = useLocalStorage(DRAFT_KEY, { name: '', email: '', message: '' })

  const [name, setName] = useState(draft.name)
  const [email, setEmail] = useState(draft.email)
  const [message, setMessage] = useState(draft.message)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  // Persist draft on every change
  useEffect(() => {
    setDraft({ name, email, message })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name, email, message])

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validateContactForm({ name, email, message })
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true)
      setName('')
      setEmail('')
      setMessage('')
      setDraft({ name: '', email: '', message: '' })
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" data-testid="contact-form">
      <div>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full glass rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
      </div>

      <div>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full glass rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
      </div>

      <div>
        <textarea
          placeholder="Message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full glass rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
      </div>

      <motion.button
        whileTap={{ scale: 0.97 }}
        type="submit"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-gradient font-semibold hover:opacity-90 transition"
      >
        <FiSend /> Send Message
      </motion.button>

      {submitted && (
        <p data-testid="success-message" className="text-emerald-400 text-sm">
          ✅ Your message has been sent successfully!
        </p>
      )}
    </form>
  )
}
