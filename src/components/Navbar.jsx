import { useState, useEffect, useCallback, useRef } from 'react'
import './Navbar.css'
import { navLinks } from '../data'

const SCROLL_THRESHOLD = 50

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const navLinksRef = useRef(null)
  const menuButtonRef = useRef(null)
  const firstLinkRef = useRef(null)

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false)
  }, [])

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev)
  }, [])

  // Handle scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Handle body scroll lock when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  // Handle Escape key to close menu
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        closeMobileMenu()
        menuButtonRef.current?.focus()
      }
    }

    if (isMobileMenuOpen) {
      document.addEventListener('keydown', handleKeyDown)
    }
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMobileMenuOpen, closeMobileMenu])

  // Focus trap for mobile menu
  useEffect(() => {
    const handleTabKey = (e) => {
      if (!isMobileMenuOpen || e.key !== 'Tab') return

      const focusableElements = navLinksRef.current?.querySelectorAll('a')
      if (!focusableElements?.length) return

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (e.shiftKey) {
        // Shift + Tab
        if (document.activeElement === firstElement) {
          e.preventDefault()
          lastElement.focus()
        }
      } else {
        // Tab
        if (document.activeElement === lastElement) {
          e.preventDefault()
          firstElement.focus()
        }
      }
    }

    if (isMobileMenuOpen) {
      document.addEventListener('keydown', handleTabKey)
      // Focus first link when menu opens
      setTimeout(() => firstLinkRef.current?.focus(), 100)
    }
    return () => document.removeEventListener('keydown', handleTabKey)
  }, [isMobileMenuOpen])

  // Close menu when clicking overlay area
  const handleOverlayClick = useCallback((e) => {
    if (e.target === navLinksRef.current) {
      closeMobileMenu()
      menuButtonRef.current?.focus()
    }
  }, [closeMobileMenu])

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <a href="#home" className="navbar-logo">
          <span className="logo-text">Re-Form Mind</span>
        </a>

        <div 
          ref={navLinksRef}
          className={`navbar-links ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={handleOverlayClick}
          role="dialog"
          aria-modal={isMobileMenuOpen}
          aria-label="Navigation menu"
        >
          <div className="navbar-links-inner">
            {navLinks.map((link, index) => (
              <a 
                key={link.href} 
                href={link.href} 
                onClick={closeMobileMenu}
                ref={index === 0 ? firstLinkRef : null}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <button
          ref={menuButtonRef}
          className={`mobile-menu-btn ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-nav"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar
