import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Hero from './Hero'

describe('Hero', () => {
  it('renders the main title', () => {
    render(<Hero />)
    expect(screen.getByText('RE-FORM MIND')).toBeInTheDocument()
  })

  it('renders the subtitle', () => {
    render(<Hero />)
    expect(screen.getByText('COUNSELLING CENTRE')).toBeInTheDocument()
  })

  it('renders the tagline', () => {
    render(<Hero />)
    expect(screen.getByText('Your space to heal, grow, and transform')).toBeInTheDocument()
  })

  it('renders the scroll indicator', () => {
    render(<Hero />)
    expect(screen.getByText('Scroll')).toBeInTheDocument()
  })

  it('has correct section id for navigation', () => {
    render(<Hero />)
    const section = document.getElementById('home')
    expect(section).toBeInTheDocument()
    expect(section).toHaveClass('hero')
  })

  it('renders the Logo component', () => {
    render(<Hero />)
    const logoContainer = document.querySelector('.hero-logo-container')
    expect(logoContainer).toBeInTheDocument()
  })
})

