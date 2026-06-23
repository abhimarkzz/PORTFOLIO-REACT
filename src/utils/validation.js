// Pure validation helpers used by the controlled Contact form.

export function validateContactForm({ name, email, message }) {
  const errors = {}

  if (!name || !name.trim()) {
    errors.name = 'Name cannot be empty'
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!email || !email.trim()) {
    errors.email = 'Email cannot be empty'
  } else if (!emailRegex.test(email)) {
    errors.email = 'Please enter a valid email address'
  }

  if (!message || message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters long'
  }

  return errors
}

export function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}
