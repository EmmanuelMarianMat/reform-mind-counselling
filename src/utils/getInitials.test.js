import { describe, it, expect } from 'vitest'
import { getInitials } from './getInitials'

describe('getInitials', () => {
  describe('standard names with prefix (with period)', () => {
    it('extracts initials from "Mrs. Sherly Mathew"', () => {
      expect(getInitials('Mrs. Sherly Mathew')).toBe('SM')
    })

    it('extracts initials from "Mr. Mathew V. M."', () => {
      expect(getInitials('Mr. Mathew V. M.')).toBe('MV')
    })

    it('extracts initials from "Dr. Mary Nisha"', () => {
      expect(getInitials('Dr. Mary Nisha')).toBe('MN')
    })

    it('extracts initials from "Sr. Anupa S. H."', () => {
      expect(getInitials('Sr. Anupa S. H.')).toBe('AS')
    })

    it('extracts initials from "Prof. John Smith"', () => {
      expect(getInitials('Prof. John Smith')).toBe('JS')
    })

    it('extracts initials from "Rev. William James"', () => {
      expect(getInitials('Rev. William James')).toBe('WJ')
    })

    it('extracts initials from "Fr. Michael Brown"', () => {
      expect(getInitials('Fr. Michael Brown')).toBe('MB')
    })
  })

  describe('prefixes without periods', () => {
    it('extracts initials from "Ms John Doe" (no period)', () => {
      expect(getInitials('Ms John Doe')).toBe('JD')
    })

    it('extracts initials from "Miss Jane Smith"', () => {
      expect(getInitials('Miss Jane Smith')).toBe('JS')
    })

    it('extracts initials from "Mr Bob Wilson"', () => {
      expect(getInitials('Mr Bob Wilson')).toBe('BW')
    })

    it('extracts initials from "Dr Alice Cooper"', () => {
      expect(getInitials('Dr Alice Cooper')).toBe('AC')
    })

    it('extracts initials from "Mx Taylor Swift"', () => {
      expect(getInitials('Mx Taylor Swift')).toBe('TS')
    })
  })

  describe('full word prefixes', () => {
    it('extracts initials from "Father Michael Brown"', () => {
      expect(getInitials('Father Michael Brown')).toBe('MB')
    })

    it('extracts initials from "Sister Mary Joseph"', () => {
      expect(getInitials('Sister Mary Joseph')).toBe('MJ')
    })

    it('extracts initials from "Brother John Paul"', () => {
      expect(getInitials('Brother John Paul')).toBe('JP')
    })

    it('extracts initials from "Pastor David Lee"', () => {
      expect(getInitials('Pastor David Lee')).toBe('DL')
    })

    it('extracts initials from "Captain James Kirk"', () => {
      expect(getInitials('Captain James Kirk')).toBe('JK')
    })

    it('extracts initials from "Sir Patrick Stewart"', () => {
      expect(getInitials('Sir Patrick Stewart')).toBe('PS')
    })
  })

  describe('multi-word prefixes', () => {
    it('extracts initials from "Rev. Fr. John Smith" (stacked prefixes)', () => {
      expect(getInitials('Rev. Fr. John Smith')).toBe('JS')
    })

    it('extracts initials from "Dr. Prof. Jane Doe"', () => {
      expect(getInitials('Dr. Prof. Jane Doe')).toBe('JD')
    })
  })

  describe('names without prefix', () => {
    it('extracts initials from "John Doe"', () => {
      expect(getInitials('John Doe')).toBe('JD')
    })

    it('extracts initials from "Alice Bob Charlie"', () => {
      expect(getInitials('Alice Bob Charlie')).toBe('AB')
    })
  })

  describe('hyphenated names', () => {
    it('extracts initials from "Mrs. Mary-Jane Watson"', () => {
      // Hyphen splits: Mary-Jane → Mary, Jane → MJ
      expect(getInitials('Mrs. Mary-Jane Watson')).toBe('MJ')
    })

    it('extracts initials from "Jean-Pierre Dupont"', () => {
      expect(getInitials('Jean-Pierre Dupont')).toBe('JP')
    })

    it('extracts initials from "Anna-Maria Smith-Jones"', () => {
      // Anna-Maria → Anna, Maria → AM
      expect(getInitials('Anna-Maria Smith-Jones')).toBe('AM')
    })

    it('extracts initials from "Dr. Mary-Kate Olsen"', () => {
      expect(getInitials('Dr. Mary-Kate Olsen')).toBe('MK')
    })

    it('handles triple-hyphenated names', () => {
      expect(getInitials('Mary-Jane-Ann Watson')).toBe('MJ')
    })
  })

  describe('edge cases - single word names', () => {
    it('handles single word name "Cher"', () => {
      expect(getInitials('Cher')).toBe('C')
    })

    it('handles prefixed single name "Dr. Madonna"', () => {
      expect(getInitials('Dr. Madonna')).toBe('M')
    })
  })

  describe('edge cases - empty/invalid input', () => {
    it('returns empty string for empty string', () => {
      expect(getInitials('')).toBe('')
    })

    it('returns empty string for null', () => {
      expect(getInitials(null)).toBe('')
    })

    it('returns empty string for undefined', () => {
      expect(getInitials(undefined)).toBe('')
    })

    it('returns empty string for whitespace only', () => {
      expect(getInitials('   ')).toBe('')
    })

    it('returns empty string for non-string input', () => {
      expect(getInitials(123)).toBe('')
      expect(getInitials({})).toBe('')
      expect(getInitials([])).toBe('')
    })
  })

  describe('edge cases - unusual formatting', () => {
    it('handles extra whitespace', () => {
      expect(getInitials('  Mrs.   Sherly   Mathew  ')).toBe('SM')
    })

    it('handles lowercase prefix', () => {
      expect(getInitials('mrs. sherly mathew')).toBe('SM')
    })

    it('handles mixed case', () => {
      expect(getInitials('MRS. SHERLY MATHEW')).toBe('SM')
    })

    it('handles prefix-only input', () => {
      expect(getInitials('Dr.')).toBe('')
    })

    it('handles multiple prefixes only', () => {
      expect(getInitials('Rev. Fr.')).toBe('')
    })
  })

  describe('edge cases - long names', () => {
    it('only takes first two initials from long names', () => {
      expect(getInitials('Dr. Maria Jose Santos Rodriguez Garcia')).toBe('MJ')
    })
  })

  describe('edge cases - apostrophes', () => {
    it('handles names with apostrophes', () => {
      expect(getInitials("Mr. O'Brien Smith")).toBe('OS')
    })

    it('handles Irish names', () => {
      expect(getInitials("O'Connor McCarthy")).toBe('OM')
    })
  })
})
