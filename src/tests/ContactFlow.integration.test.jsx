import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ContactForm from '../components/Contact/ContactForm'

// Integration Test: full contact form submission flow
describe('Contact form submission flow (integration)', () => {
  it('allows a user to fill the form and submit successfully', async () => {
    render(<ContactForm />)
    const user = userEvent.setup()

    await user.type(screen.getByPlaceholderText(/name/i), 'Jane Smith')
    await user.type(screen.getByPlaceholderText(/email/i), 'jane@example.com')
    await user.type(
      screen.getByPlaceholderText(/message/i),
      'Hello, I would love to work with you on a project.'
    )

    await user.click(screen.getByRole('button', { name: /send message/i }))

    // No validation errors should be shown
    expect(screen.queryByText(/cannot be empty/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/valid email address/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/at least 10 characters/i)).not.toBeInTheDocument()

    // Success message should appear
    expect(await screen.findByTestId('success-message')).toBeInTheDocument()

    // Form fields should be cleared after successful submission
    expect(screen.getByPlaceholderText(/name/i)).toHaveValue('')
    expect(screen.getByPlaceholderText(/email/i)).toHaveValue('')
    expect(screen.getByPlaceholderText(/message/i)).toHaveValue('')
  })
})
