/**
 * Extracts initials from a name.
 * Takes the first letter of the first two name parts after any title/prefix.
 * Handles hyphenated names by treating each part as a separate name.
 * 
 * @param {string} name - Full name, optionally with a title prefix
 * @returns {string} Two-letter initials
 * 
 * @example
 * getInitials("Mrs. Sherly Mathew") // => "SM"
 * getInitials("Dr. Mary Nisha") // => "MN"
 * getInitials("Mrs. Mary-Jane Watson") // => "MJ" (hyphen splits the name)
 * getInitials("John Doe") // => "JD"
 * getInitials("Cher") // => "C"
 * getInitials("") // => ""
 */
// Comprehensive prefix list (case-insensitive, with and without periods)
// Includes religious titles, academic titles, and honorifics
const PREFIXES = new Set([
  // With period
  'mr.', 'mrs.', 'ms.', 'miss.', 'dr.', 'sr.', 'jr.',
  'prof.', 'rev.', 'fr.', 'mx.',
  // Without period
  'mr', 'mrs', 'ms', 'miss', 'dr', 'sr', 'jr',
  'prof', 'rev', 'fr', 'mx',
  // Full word titles
  'father', 'sister', 'brother', 'pastor', 'rabbi',
  'imam', 'bishop', 'deacon', 'minister',
  'captain', 'colonel', 'major', 'general', 'admiral',
  'sir', 'dame', 'lord', 'lady',
])

export function getInitials(name) {
  if (!name || typeof name !== 'string') {
    return ''
  }

  // Normalize: trim and collapse whitespace
  const normalized = name.trim().replace(/\s+/g, ' ')
  
  if (!normalized) {
    return ''
  }

  const parts = normalized.split(' ')
  
  // Remove leading prefixes (handles multi-word like "Rev. Fr.")
  while (parts.length > 0 && PREFIXES.has(parts[0].toLowerCase())) {
    parts.shift()
  }

  if (parts.length === 0) {
    return ''
  }

  // Expand hyphenated parts into separate name parts
  // "Mary-Jane Watson" → ["Mary", "Jane", "Watson"]
  const expandedParts = parts.flatMap((part) => part.split('-').filter(Boolean))

  if (expandedParts.length === 0) {
    return ''
  }

  // Take first letter of first two name parts
  return expandedParts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('')
}

export default getInitials
