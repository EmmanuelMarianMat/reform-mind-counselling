import { describe, it, expect } from 'vitest'
import { services } from './services'

describe('services data', () => {
  it('exports an array of services', () => {
    expect(Array.isArray(services)).toBe(true)
  })

  it('contains 7 services', () => {
    expect(services).toHaveLength(7)
  })

  it('each service has required properties', () => {
    services.forEach((service) => {
      expect(service).toHaveProperty('id')
      expect(service).toHaveProperty('title')
      expect(service).toHaveProperty('description')
      expect(service).toHaveProperty('iconName')
    })
  })

  it('each service has a unique id', () => {
    const ids = services.map((s) => s.id)
    const uniqueIds = new Set(ids)
    expect(uniqueIds.size).toBe(ids.length)
  })

  it('contains expected service titles', () => {
    const titles = services.map((s) => s.title)
    expect(titles).toContain('Student Counselling')
    expect(titles).toContain('Couple Counselling')
    expect(titles).toContain('Family Counselling')
    expect(titles).toContain('Awareness Programme for Students')
    expect(titles).toContain('Staff Empowerment Programme')
    expect(titles).toContain('Emotional Management for Groups and Communities')
    expect(titles).toContain('Alcohol De-addiction Counselling')
  })
})

