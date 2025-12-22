import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Footer from './Footer'

describe('Footer', () => {
  it('renders the banner text', () => {
    render(<Footer />)
    expect(screen.getByText('CONFIDENTIAL • PROFESSIONAL • COMPASSIONATE SUPPORT')).toBeInTheDocument()
  })

  it('renders the brand name', () => {
    render(<Footer />)
    expect(screen.getByText('Re-Form Mind')).toBeInTheDocument()
  })

  it('renders Counselling Centre text', () => {
    render(<Footer />)
    expect(screen.getByText('Counselling Centre')).toBeInTheDocument()
  })

  it('renders the tagline', () => {
    render(<Footer />)
    expect(screen.getByText('Your space to heal, grow, and transform')).toBeInTheDocument()
  })

  it('renders Quick Links section', () => {
    render(<Footer />)
    expect(screen.getByText('Quick Links')).toBeInTheDocument()
  })

  it('renders all navigation links', () => {
    render(<Footer />)
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Services' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Team' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Contact' })).toBeInTheDocument()
  })

  it('navigation links have correct href attributes', () => {
    render(<Footer />)
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '#home')
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '#about')
    expect(screen.getByRole('link', { name: 'Services' })).toHaveAttribute('href', '#services')
    expect(screen.getByRole('link', { name: 'Team' })).toHaveAttribute('href', '#team')
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#contact')
  })

  it('renders Get in Touch section', () => {
    render(<Footer />)
    expect(screen.getByText('Get in Touch')).toBeInTheDocument()
  })

  it('renders location', () => {
    render(<Footer />)
    expect(screen.getByText('Bharananganam, Kerala')).toBeInTheDocument()
  })

  it('renders phone number with correct link', () => {
    render(<Footer />)
    const phoneLink = screen.getByRole('link', { name: '9747252539' })
    expect(phoneLink).toHaveAttribute('href', 'tel:9747252539')
  })

  it('renders email with correct link', () => {
    render(<Footer />)
    const emailLink = screen.getByRole('link', { name: 'reformmind25@gmail.com' })
    expect(emailLink).toHaveAttribute('href', 'mailto:reformmind25@gmail.com')
  })
})

