import { describe, it, expect } from 'vitest'
import { navLinks } from './navigation'

describe('navLinks data', () => {
  it('exports an array of navigation links', () => {
    expect(Array.isArray(navLinks)).toBe(true)
  })

  it('contains 5 navigation links', () => {
    expect(navLinks).toHaveLength(5)
  })

  it('each link has href and label properties', () => {
    navLinks.forEach((link) => {
      expect(link).toHaveProperty('href')
      expect(link).toHaveProperty('label')
      expect(link.href.startsWith('#')).toBe(true)
    })
  })

  it('contains expected navigation items', () => {
    const labels = navLinks.map((l) => l.label)
    expect(labels).toEqual(['Home', 'About', 'Services', 'Team', 'Contact'])
  })

  it('has correct href values', () => {
    const hrefs = navLinks.map((l) => l.href)
    expect(hrefs).toEqual(['#home', '#about', '#services', '#team', '#contact'])
  })
})

