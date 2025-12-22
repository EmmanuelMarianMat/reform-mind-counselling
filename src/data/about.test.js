import { describe, it, expect } from 'vitest'
import { aboutValues, aboutContent } from './about'

describe('aboutValues data', () => {
  it('exports an array of values', () => {
    expect(Array.isArray(aboutValues)).toBe(true)
  })

  it('contains 3 values', () => {
    expect(aboutValues).toHaveLength(3)
  })

  it('each value has required properties', () => {
    aboutValues.forEach((value) => {
      expect(value).toHaveProperty('id')
      expect(value).toHaveProperty('title')
      expect(value).toHaveProperty('description')
      expect(value).toHaveProperty('iconName')
    })
  })

  it('each value has a unique id', () => {
    const ids = aboutValues.map((v) => v.id)
    const uniqueIds = new Set(ids)
    expect(uniqueIds.size).toBe(ids.length)
  })

  it('contains expected values', () => {
    const titles = aboutValues.map((v) => v.title)
    expect(titles).toContain('Confidential')
    expect(titles).toContain('Professional')
    expect(titles).toContain('Compassionate')
  })
})

describe('aboutContent data', () => {
  it('exports content object', () => {
    expect(aboutContent).toBeDefined()
    expect(typeof aboutContent).toBe('object')
  })

  it('has title', () => {
    expect(aboutContent.title).toBe('About Us')
  })

  it('has paragraphs array', () => {
    expect(Array.isArray(aboutContent.paragraphs)).toBe(true)
    expect(aboutContent.paragraphs.length).toBeGreaterThan(0)
  })

  it('paragraphs contain expected content', () => {
    const allContent = aboutContent.paragraphs.join(' ')
    expect(allContent).toContain('Re-Form Mind Counselling Centre')
    expect(allContent).toContain('mental health')
  })
})

