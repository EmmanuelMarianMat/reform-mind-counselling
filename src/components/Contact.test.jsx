import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react'
import Contact from './Contact'

describe('Contact', () => {
  beforeEach(() => {
    // Reset fetch mock
    globalThis.fetch = vi.fn()
    vi.useFakeTimers({ shouldAdvanceTime: true })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders the section title', () => {
    render(<Contact />)
    expect(screen.getByText('Contact Us')).toBeInTheDocument()
  })

  it('has correct section id for navigation', () => {
    render(<Contact />)
    const section = document.getElementById('contact')
    expect(section).toBeInTheDocument()
    expect(section).toHaveClass('contact')
  })

  it('renders RE-FORM MIND header in contact info', () => {
    render(<Contact />)
    expect(screen.getByText('RE-FORM MIND')).toBeInTheDocument()
    expect(screen.getByText('Counselling Centre')).toBeInTheDocument()
  })

  it('renders the address information', () => {
    render(<Contact />)
    expect(screen.getByText('Parankulangara Building')).toBeInTheDocument()
    expect(screen.getByText('(Opp. Alphonsa Residential School)')).toBeInTheDocument()
    expect(screen.getByText('Bharananganam')).toBeInTheDocument()
  })

  it('renders phone number with correct link', () => {
    render(<Contact />)
    const phoneLink = screen.getByText('9747252539')
    expect(phoneLink).toHaveAttribute('href', 'tel:9747252539')
  })

  it('renders email with correct link', () => {
    render(<Contact />)
    const emailLink = screen.getByText('reformmind25@gmail.com')
    expect(emailLink).toHaveAttribute('href', 'mailto:reformmind25@gmail.com')
  })

  it('renders license number', () => {
    render(<Contact />)
    expect(screen.getByText('BFIF01 - G050501-00048-2025')).toBeInTheDocument()
  })

  it('renders the contact form', () => {
    render(<Contact />)
    expect(screen.getByText('Send us a Message')).toBeInTheDocument()
  })

  it('renders form fields with labels', () => {
    render(<Contact />)
    expect(screen.getByLabelText(/Name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Phone/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Message/i)).toBeInTheDocument()
  })

  it('renders required field indicators', () => {
    render(<Contact />)
    const requiredStars = document.querySelectorAll('.required-star')
    // Name, Email, Message have required stars + 1 in the note
    expect(requiredStars.length).toBeGreaterThanOrEqual(3)
  })

  it('renders required field note', () => {
    render(<Contact />)
    expect(screen.getByText(/Fields marked with/i)).toBeInTheDocument()
  })

  it('renders submit button', () => {
    render(<Contact />)
    expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument()
  })

  it('updates form fields when user types', () => {
    render(<Contact />)
    
    const nameInput = screen.getByLabelText(/Name/i)
    const emailInput = screen.getByLabelText(/Email/i)
    const phoneInput = screen.getByLabelText(/Phone/i)
    const messageInput = screen.getByLabelText(/Message/i)

    fireEvent.change(nameInput, { target: { value: 'John Doe' } })
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } })
    fireEvent.change(phoneInput, { target: { value: '1234567890' } })
    fireEvent.change(messageInput, { target: { value: 'Test message' } })

    expect(nameInput).toHaveValue('John Doe')
    expect(emailInput).toHaveValue('john@example.com')
    expect(phoneInput).toHaveValue('1234567890')
    expect(messageInput).toHaveValue('Test message')
  })

  it('shows success message on successful form submission', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ success: true })
    })

    render(<Contact />)
    
    fireEvent.change(screen.getByLabelText(/Name/i), { target: { value: 'John Doe' } })
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'john@example.com' } })
    fireEvent.change(screen.getByLabelText(/Message/i), { target: { value: 'Test message' } })
    
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /send message/i }))
    })

    await waitFor(() => {
      expect(screen.getByText(/Thank you! Your message has been sent successfully/i)).toBeInTheDocument()
    })
  })

  it('shows error message with details on failed form submission', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error',
      json: () => Promise.resolve({ message: 'Server error occurred' })
    })

    render(<Contact />)
    
    fireEvent.change(screen.getByLabelText(/Name/i), { target: { value: 'John Doe' } })
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'john@example.com' } })
    fireEvent.change(screen.getByLabelText(/Message/i), { target: { value: 'Test message' } })
    
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /send message/i }))
    })

    await waitFor(() => {
      expect(screen.getByText(/Sorry, there was an error sending your message/i)).toBeInTheDocument()
      expect(screen.getByText('Server error occurred')).toBeInTheDocument()
    })
  })

  it('shows retry button on error', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      json: () => Promise.reject(new Error('JSON parse error'))
    })

    render(<Contact />)
    
    fireEvent.change(screen.getByLabelText(/Name/i), { target: { value: 'John Doe' } })
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'john@example.com' } })
    fireEvent.change(screen.getByLabelText(/Message/i), { target: { value: 'Test message' } })
    
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /send message/i }))
    })

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument()
    })
  })

  it('retry button clears error state', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      json: () => Promise.reject(new Error('JSON parse error'))
    })

    render(<Contact />)
    
    fireEvent.change(screen.getByLabelText(/Name/i), { target: { value: 'John Doe' } })
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'john@example.com' } })
    fireEvent.change(screen.getByLabelText(/Message/i), { target: { value: 'Test message' } })
    
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /send message/i }))
    })

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument()
    })

    // Click retry
    fireEvent.click(screen.getByRole('button', { name: /try again/i }))

    // Error should be cleared
    expect(screen.queryByText(/Sorry, there was an error/i)).not.toBeInTheDocument()
  })

  it('shows error message on network error', async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('Network error'))

    render(<Contact />)
    
    fireEvent.change(screen.getByLabelText(/Name/i), { target: { value: 'John Doe' } })
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'john@example.com' } })
    fireEvent.change(screen.getByLabelText(/Message/i), { target: { value: 'Test message' } })
    
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /send message/i }))
    })

    await waitFor(() => {
      expect(screen.getByText(/Sorry, there was an error sending your message/i)).toBeInTheDocument()
      expect(screen.getByText('Network error')).toBeInTheDocument()
    })
  })

  it('disables submit button and form fields while submitting', async () => {
    globalThis.fetch = vi.fn().mockImplementation(() => 
      new Promise(resolve => setTimeout(() => resolve({ ok: true }), 100))
    )

    render(<Contact />)
    
    const nameInput = screen.getByLabelText(/Name/i)
    const emailInput = screen.getByLabelText(/Email/i)
    const messageInput = screen.getByLabelText(/Message/i)

    fireEvent.change(nameInput, { target: { value: 'John Doe' } })
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } })
    fireEvent.change(messageInput, { target: { value: 'Test message' } })
    
    const submitButton = screen.getByRole('button', { name: /send message/i })
    
    await act(async () => {
      fireEvent.click(submitButton)
    })

    expect(submitButton).toBeDisabled()
    expect(nameInput).toBeDisabled()
    expect(emailInput).toBeDisabled()
    expect(messageInput).toBeDisabled()
    expect(screen.getByText(/Sending/i)).toBeInTheDocument()
  })

  it('clears form after successful submission', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ success: true })
    })

    render(<Contact />)
    
    const nameInput = screen.getByLabelText(/Name/i)
    const emailInput = screen.getByLabelText(/Email/i)
    const messageInput = screen.getByLabelText(/Message/i)

    fireEvent.change(nameInput, { target: { value: 'John Doe' } })
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } })
    fireEvent.change(messageInput, { target: { value: 'Test message' } })
    
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /send message/i }))
    })

    await waitFor(() => {
      expect(nameInput).toHaveValue('')
      expect(emailInput).toHaveValue('')
      expect(messageInput).toHaveValue('')
    })
  })

  // Timeout test
  describe('Timeout handling', () => {
    it('shows timeout error when request takes too long', async () => {
      // Create a fetch that never resolves
      globalThis.fetch = vi.fn().mockImplementation((_url, options) => {
        return new Promise((resolve, reject) => {
          options.signal.addEventListener('abort', () => {
            reject(new DOMException('Aborted', 'AbortError'))
          })
        })
      })

      render(<Contact />)
      
      fireEvent.change(screen.getByLabelText(/Name/i), { target: { value: 'John Doe' } })
      fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'john@example.com' } })
      fireEvent.change(screen.getByLabelText(/Message/i), { target: { value: 'Test message' } })
      
      await act(async () => {
        fireEvent.click(screen.getByRole('button', { name: /send message/i }))
      })

      // Advance timers past the timeout (15 seconds)
      await act(async () => {
        vi.advanceTimersByTime(16000)
      })

      await waitFor(() => {
        expect(screen.getByText(/Request timed out/i)).toBeInTheDocument()
      })
    })

    it('re-enables form after timeout', async () => {
      globalThis.fetch = vi.fn().mockImplementation((_url, options) => {
        return new Promise((resolve, reject) => {
          options.signal.addEventListener('abort', () => {
            reject(new DOMException('Aborted', 'AbortError'))
          })
        })
      })

      render(<Contact />)
      
      const nameInput = screen.getByLabelText(/Name/i)
      
      fireEvent.change(nameInput, { target: { value: 'John Doe' } })
      fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'john@example.com' } })
      fireEvent.change(screen.getByLabelText(/Message/i), { target: { value: 'Test message' } })
      
      await act(async () => {
        fireEvent.click(screen.getByRole('button', { name: /send message/i }))
      })

      // Form should be disabled while submitting
      expect(nameInput).toBeDisabled()

      // Advance timers past the timeout
      await act(async () => {
        vi.advanceTimersByTime(16000)
      })

      // Form should be re-enabled after timeout
      await waitFor(() => {
        expect(nameInput).not.toBeDisabled()
      })
    })
  })
})
