import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Logo from './Logo'

describe('Logo', () => {
  it('renders the logo wrapper', () => {
    render(<Logo />)
    const logoWrapper = document.querySelector('.logo-wrapper')
    expect(logoWrapper).toBeInTheDocument()
  })

  it('renders with default size of 250px', () => {
    render(<Logo />)
    const logoWrapper = document.querySelector('.logo-wrapper')
    expect(logoWrapper).toHaveStyle({ width: '250px', height: '250px' })
  })

  it('renders with custom size when provided', () => {
    render(<Logo size={300} />)
    const logoWrapper = document.querySelector('.logo-wrapper')
    expect(logoWrapper).toHaveStyle({ width: '300px', height: '300px' })
  })

  it('renders an image element', () => {
    render(<Logo />)
    const image = screen.getByRole('img')
    expect(image).toBeInTheDocument()
  })

  it('image has default alt text', () => {
    render(<Logo />)
    const image = screen.getByRole('img')
    expect(image).toHaveAttribute('alt', 'Re-Form Mind Counselling Centre')
  })

  it('image has logo-image class', () => {
    render(<Logo />)
    const image = screen.getByRole('img')
    expect(image).toHaveClass('logo-image')
  })

  describe('custom props', () => {
    it('accepts custom src prop', () => {
      const customSrc = '/custom-logo.png'
      render(<Logo src={customSrc} />)
      const image = screen.getByRole('img')
      expect(image).toHaveAttribute('src', customSrc)
    })

    it('accepts custom alt prop', () => {
      const customAlt = 'Custom Brand Logo'
      render(<Logo alt={customAlt} />)
      const image = screen.getByRole('img')
      expect(image).toHaveAttribute('alt', customAlt)
    })

    it('accepts all props together', () => {
      render(<Logo size={400} src="/brand.png" alt="Brand" />)
      const logoWrapper = document.querySelector('.logo-wrapper')
      const image = screen.getByRole('img')
      
      expect(logoWrapper).toHaveStyle({ width: '400px', height: '400px' })
      expect(image).toHaveAttribute('src', '/brand.png')
      expect(image).toHaveAttribute('alt', 'Brand')
    })
  })

  describe('default logo', () => {
    it('uses local placeholder logo by default', () => {
      render(<Logo />)
      const image = screen.getByRole('img')
      // The src should be the imported SVG (Vite transforms this)
      expect(image.getAttribute('src')).toBeTruthy()
    })
  })
})
