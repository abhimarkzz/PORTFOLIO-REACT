import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ContactForm from '../components/Contact/ContactForm'

// Unit Test 2: Contact form validation
describe('ContactForm validation', () => {
  it('shows validation errors when submitted empty', async () => {
    render(<ContactForm />)
    const user = userEvent.setup()

    await user.click(screen.getByRole('button', { name: /send message/i }))

    expect(await screen.findByText(/name cannot be empty/i)).toBeInTheDocument()
    expect(await screen.findByText(/email cannot be empty/i)).toBeInTheDocument()
    expect(await screen.findByText(/at least 10 characters/i)).toBeInTheDocument()
  })

  it('shows an error for an invalid email format', async () => {
    render(<ContactForm />)
    const user = userEvent.setup()

    await user.type(screen.getByPlaceholderText(/name/i), 'John Doe')
    await user.type(screen.getByPlaceholderText(/email/i), 'not-an-email')
    await user.type(screen.getByPlaceholderText(/message/i), 'This is a valid message body.')
    await user.click(screen.getByRole('button', { name: /send message/i }))

    expect(await screen.findByText(/valid email address/i)).toBeInTheDocument()
  })
})
