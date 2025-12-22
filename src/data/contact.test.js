import { describe, it, expect } from 'vitest'
import { contactInfo } from './contact'

describe('contactInfo data', () => {
  it('exports contact info object', () => {
    expect(contactInfo).toBeDefined()
    expect(typeof contactInfo).toBe('object')
  })

  it('has name and tagline', () => {
    expect(contactInfo.name).toBe('Re-Form Mind')
    expect(contactInfo.tagline).toBe('Counselling Centre')
    expect(contactInfo.slogan).toBe('Your space to heal, grow, and transform')
  })

  it('has address information', () => {
    expect(contactInfo.address).toBeDefined()
    expect(contactInfo.address.building).toBe('Parankulangara Building')
    expect(contactInfo.address.landmark).toBe('(Opp. Alphonsa Residential School)')
    expect(contactInfo.address.locality).toBe('Bharananganam')
    expect(contactInfo.address.state).toBe('Kerala')
  })

  it('has phone information', () => {
    expect(contactInfo.phone).toBeDefined()
    expect(contactInfo.phone.primary).toBe('9747252539')
  })

  it('has email information', () => {
    expect(contactInfo.email).toBeDefined()
    expect(contactInfo.email.primary).toBe('reformmind25@gmail.com')
  })

  it('has license information', () => {
    expect(contactInfo.license).toBeDefined()
    expect(contactInfo.license.number).toBe('BFIF01 - G050501-00048-2025')
  })

  it('has form endpoint', () => {
    expect(contactInfo.formEndpoint).toBeDefined()
    expect(contactInfo.formEndpoint).toContain('formsubmit.co')
  })

  it('has values array', () => {
    expect(Array.isArray(contactInfo.values)).toBe(true)
    expect(contactInfo.values).toContain('CONFIDENTIAL')
    expect(contactInfo.values).toContain('PROFESSIONAL')
    expect(contactInfo.values).toContain('COMPASSIONATE SUPPORT')
  })
})

