import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />)
    expect(document.querySelector('.app')).toBeInTheDocument()
  })

  it('renders the Navbar component', () => {
    render(<App />)
    // Use getAllByText since "Re-Form Mind" appears in both navbar and footer
    const reformMindElements = screen.getAllByText('Re-Form Mind')
    expect(reformMindElements.length).toBeGreaterThanOrEqual(1)
  })

  it('renders the Hero section', () => {
    render(<App />)
    // Use getAllByText since "RE-FORM MIND" appears in hero and contact
    const heroElements = screen.getAllByText('RE-FORM MIND')
    expect(heroElements.length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText('COUNSELLING CENTRE')).toBeInTheDocument()
  })

  it('renders the About section', () => {
    render(<App />)
    expect(screen.getByText('About Us')).toBeInTheDocument()
  })

  it('renders the Services section', () => {
    render(<App />)
    expect(screen.getByText('Our Services')).toBeInTheDocument()
  })

  it('renders the Team section', () => {
    render(<App />)
    expect(screen.getByText('Resource Team')).toBeInTheDocument()
  })

  it('renders the Contact section', () => {
    render(<App />)
    expect(screen.getByText('Contact Us')).toBeInTheDocument()
  })

  it('renders the Footer component', () => {
    render(<App />)
    expect(screen.getByText('CONFIDENTIAL • PROFESSIONAL • COMPASSIONATE SUPPORT')).toBeInTheDocument()
  })

  it('has main element wrapping sections', () => {
    render(<App />)
    const main = document.querySelector('main')
    expect(main).toBeInTheDocument()
  })

  it('renders all navigation sections with correct IDs', () => {
    render(<App />)
    expect(document.getElementById('home')).toBeInTheDocument()
    expect(document.getElementById('about')).toBeInTheDocument()
    expect(document.getElementById('services')).toBeInTheDocument()
    expect(document.getElementById('team')).toBeInTheDocument()
    expect(document.getElementById('contact')).toBeInTheDocument()
  })
})
