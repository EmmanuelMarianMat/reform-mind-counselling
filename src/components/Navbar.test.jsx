import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import Navbar from './Navbar'

describe('Navbar', () => {
  beforeEach(() => {
    // Reset scroll position
    Object.defineProperty(window, 'scrollY', { value: 0, writable: true })
    // Reset body overflow
    document.body.style.overflow = ''
  })

  afterEach(() => {
    document.body.style.overflow = ''
  })

  it('renders the logo text', () => {
    render(<Navbar />)
    expect(screen.getByText('Re-Form Mind')).toBeInTheDocument()
  })

  it('renders all navigation links', () => {
    render(<Navbar />)
    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('About')).toBeInTheDocument()
    expect(screen.getByText('Services')).toBeInTheDocument()
    expect(screen.getByText('Team')).toBeInTheDocument()
    expect(screen.getByText('Contact')).toBeInTheDocument()
  })

  it('navigation links have correct href attributes', () => {
    render(<Navbar />)
    expect(screen.getByText('Home').closest('a')).toHaveAttribute('href', '#home')
    expect(screen.getByText('About').closest('a')).toHaveAttribute('href', '#about')
    expect(screen.getByText('Services').closest('a')).toHaveAttribute('href', '#services')
    expect(screen.getByText('Team').closest('a')).toHaveAttribute('href', '#team')
    expect(screen.getByText('Contact').closest('a')).toHaveAttribute('href', '#contact')
  })

  it('renders mobile menu button with aria-label', () => {
    render(<Navbar />)
    const menuButton = document.querySelector('.mobile-menu-btn')
    expect(menuButton).toBeInTheDocument()
    expect(menuButton).toHaveAttribute('aria-label', 'Open menu')
  })

  it('mobile menu button has aria-expanded attribute', () => {
    render(<Navbar />)
    const menuButton = document.querySelector('.mobile-menu-btn')
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    
    fireEvent.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')
    expect(menuButton).toHaveAttribute('aria-label', 'Close menu')
  })

  it('mobile menu button toggles class on click', () => {
    render(<Navbar />)
    const menuButton = document.querySelector('.mobile-menu-btn')
    
    // Click to open
    fireEvent.click(menuButton)
    expect(menuButton.className).toContain('active')
    
    // Click to close
    fireEvent.click(menuButton)
    expect(menuButton.className).not.toContain('active')
  })

  it('closes mobile menu when navigation link is clicked', () => {
    render(<Navbar />)
    const menuButton = document.querySelector('.mobile-menu-btn')
    const navLinks = document.querySelector('.navbar-links')
    
    // Open mobile menu
    fireEvent.click(menuButton)
    expect(navLinks).toHaveClass('active')
    
    // Click a navigation link
    const homeLink = screen.getByText('Home')
    fireEvent.click(homeLink)
    
    // Menu should be closed
    expect(navLinks).not.toHaveClass('active')
  })

  it('adds scrolled class when page is scrolled', () => {
    render(<Navbar />)
    const navbar = document.querySelector('.navbar')
    
    // Initially not scrolled
    expect(navbar).not.toHaveClass('scrolled')
    
    // Simulate scroll
    Object.defineProperty(window, 'scrollY', { value: 100 })
    fireEvent.scroll(window)
    
    expect(navbar).toHaveClass('scrolled')
  })

  it('removes scrolled class when scrolled back to top', () => {
    render(<Navbar />)
    const navbar = document.querySelector('.navbar')
    
    // Scroll down
    Object.defineProperty(window, 'scrollY', { value: 100 })
    fireEvent.scroll(window)
    expect(navbar).toHaveClass('scrolled')
    
    // Scroll back up
    Object.defineProperty(window, 'scrollY', { value: 0 })
    fireEvent.scroll(window)
    expect(navbar).not.toHaveClass('scrolled')
  })

  // Accessibility tests
  describe('Accessibility', () => {
    it('closes mobile menu when Escape key is pressed', () => {
      render(<Navbar />)
      const menuButton = document.querySelector('.mobile-menu-btn')
      const navLinks = document.querySelector('.navbar-links')
      
      // Open menu
      fireEvent.click(menuButton)
      expect(navLinks).toHaveClass('active')
      
      // Press Escape
      fireEvent.keyDown(document, { key: 'Escape' })
      
      // Menu should be closed
      expect(navLinks).not.toHaveClass('active')
    })

    it('returns focus to menu button when Escape closes menu', async () => {
      render(<Navbar />)
      const menuButton = document.querySelector('.mobile-menu-btn')
      
      // Open menu
      fireEvent.click(menuButton)
      
      // Press Escape
      fireEvent.keyDown(document, { key: 'Escape' })
      
      // Focus should return to menu button
      await waitFor(() => {
        expect(document.activeElement).toBe(menuButton)
      })
    })

    it('locks body scroll when mobile menu is open', () => {
      render(<Navbar />)
      const menuButton = document.querySelector('.mobile-menu-btn')
      
      // Initially no overflow lock
      expect(document.body.style.overflow).toBe('')
      
      // Open menu
      fireEvent.click(menuButton)
      expect(document.body.style.overflow).toBe('hidden')
      
      // Close menu
      fireEvent.click(menuButton)
      expect(document.body.style.overflow).toBe('')
    })

    it('has dialog role and aria-modal on mobile menu when open', () => {
      render(<Navbar />)
      const navLinks = document.querySelector('.navbar-links')
      const menuButton = document.querySelector('.mobile-menu-btn')
      
      expect(navLinks).toHaveAttribute('role', 'dialog')
      
      // Open menu
      fireEvent.click(menuButton)
      expect(navLinks).toHaveAttribute('aria-modal', 'true')
    })

    it('traps focus within mobile menu when open', async () => {
      render(<Navbar />)
      const menuButton = document.querySelector('.mobile-menu-btn')
      
      // Open menu
      fireEvent.click(menuButton)
      
      // Wait for focus to move to first link
      await waitFor(() => {
        const firstLink = screen.getByText('Home')
        expect(document.activeElement).toBe(firstLink)
      })
    })
  })
})
