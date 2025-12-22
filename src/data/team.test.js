import { describe, it, expect } from 'vitest'
import { teamMembers } from './team'

describe('teamMembers data', () => {
  it('exports an array of team members', () => {
    expect(Array.isArray(teamMembers)).toBe(true)
  })

  it('contains 6 team members', () => {
    expect(teamMembers).toHaveLength(6)
  })

  it('each team member has required properties', () => {
    teamMembers.forEach((member) => {
      expect(member).toHaveProperty('id')
      expect(member).toHaveProperty('name')
      expect(member).toHaveProperty('credentials')
      expect(member).toHaveProperty('role')
    })
  })

  it('each team member has a unique id', () => {
    const ids = teamMembers.map((m) => m.id)
    const uniqueIds = new Set(ids)
    expect(uniqueIds.size).toBe(ids.length)
  })

  it('contains expected team member names', () => {
    const names = teamMembers.map((m) => m.name)
    expect(names).toContain('Mrs. Sherly Mathew')
    expect(names).toContain('Mr. Mathew V. M.')
    expect(names).toContain('Mr. Rolince John')
    expect(names).toContain('Mr. Jeemon M. K.')
    expect(names).toContain('Sr. Anupa S. H.')
    expect(names).toContain('Dr. Mary Nisha')
  })

  it('some team members have contact information', () => {
    const membersWithPhone = teamMembers.filter((m) => m.phone)
    const membersWithEmail = teamMembers.filter((m) => m.email)
    expect(membersWithPhone.length).toBeGreaterThan(0)
    expect(membersWithEmail.length).toBeGreaterThan(0)
  })
})

