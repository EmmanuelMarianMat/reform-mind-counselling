import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import About from './About'

describe('About', () => {
  it('renders the section title', () => {
    render(<About />)
    expect(screen.getByText('About Us')).toBeInTheDocument()
  })

  it('has correct section id for navigation', () => {
    render(<About />)
    const section = document.getElementById('about')
    expect(section).toBeInTheDocument()
    expect(section).toHaveClass('about')
  })

  it('renders the main description paragraph about Re-Form Mind', () => {
    render(<About />)
    expect(screen.getByText(/Re-Form Mind Counselling Centre is a professional mental health/i)).toBeInTheDocument()
  })

  it('renders the paragraph about confidential environment', () => {
    render(<About />)
    expect(screen.getByText(/The centre provides a confidential, respectful, and client-focused/i)).toBeInTheDocument()
  })

  it('renders the paragraph about structured counselling', () => {
    render(<About />)
    expect(screen.getByText(/Through structured counselling sessions, awareness programmes/i)).toBeInTheDocument()
  })

  it('renders all three value cards', () => {
    render(<About />)
    expect(screen.getByText('Confidential')).toBeInTheDocument()
    expect(screen.getByText('Professional')).toBeInTheDocument()
    expect(screen.getByText('Compassionate')).toBeInTheDocument()
  })

  it('renders value descriptions', () => {
    render(<About />)
    expect(screen.getByText('Your privacy and trust are our highest priority')).toBeInTheDocument()
    expect(screen.getByText('Evidence-based interventions by qualified experts')).toBeInTheDocument()
    expect(screen.getByText('Caring support tailored to your unique needs')).toBeInTheDocument()
  })

  it('renders value icons', () => {
    render(<About />)
    const valueIcons = document.querySelectorAll('.value-icon')
    expect(valueIcons).toHaveLength(3)
  })
})

