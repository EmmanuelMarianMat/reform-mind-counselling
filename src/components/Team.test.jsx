import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Team from './Team'

describe('Team', () => {
  it('renders the section title', () => {
    render(<Team />)
    expect(screen.getByText('Resource Team')).toBeInTheDocument()
  })

  it('has correct section id for navigation', () => {
    render(<Team />)
    const section = document.getElementById('team')
    expect(section).toBeInTheDocument()
    expect(section).toHaveClass('team')
  })

  it('renders all 6 team member cards', () => {
    render(<Team />)
    const teamCards = document.querySelectorAll('.team-card')
    expect(teamCards).toHaveLength(6)
  })

  it('renders Sherly Mathew info', () => {
    render(<Team />)
    expect(screen.getByText('Mrs. Sherly Mathew')).toBeInTheDocument()
  })

  it('renders Mathew V.M. info', () => {
    render(<Team />)
    expect(screen.getByText('Mr. Mathew V. M.')).toBeInTheDocument()
  })

  it('renders Rolince John info', () => {
    render(<Team />)
    expect(screen.getByText('Mr. Rolince John')).toBeInTheDocument()
  })

  it('renders Jeemon M.K. info', () => {
    render(<Team />)
    expect(screen.getByText('Mr. Jeemon M. K.')).toBeInTheDocument()
  })

  it('renders Anupa S.H. info', () => {
    render(<Team />)
    expect(screen.getByText('Sr. Anupa S. H.')).toBeInTheDocument()
  })

  it('renders Mary Nisha info', () => {
    render(<Team />)
    expect(screen.getByText('Dr. Mary Nisha')).toBeInTheDocument()
  })

  it('renders phone links for team members', () => {
    render(<Team />)
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]')
    expect(phoneLinks.length).toBeGreaterThan(0)
  })

  it('renders email links for team members', () => {
    render(<Team />)
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]')
    expect(emailLinks.length).toBeGreaterThan(0)
  })

  it('renders avatar initials for each team member', () => {
    render(<Team />)
    const avatars = document.querySelectorAll('.avatar-initials')
    expect(avatars).toHaveLength(6)
  })
})
