import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Services from './Services'
import { services } from '../data'
import { iconMap } from './Icons'

describe('Services', () => {
  it('renders the section title', () => {
    render(<Services />)
    expect(screen.getByText('Our Services')).toBeInTheDocument()
  })

  it('has correct section id for navigation', () => {
    render(<Services />)
    const section = document.getElementById('services')
    expect(section).toBeInTheDocument()
    expect(section).toHaveClass('services')
  })

  it('renders all 7 service cards', () => {
    render(<Services />)
    const serviceCards = document.querySelectorAll('.service-card')
    expect(serviceCards).toHaveLength(7)
  })

  // Defensive test: ensures all service iconNames have corresponding icons
  it('every service iconName has a corresponding entry in iconMap', () => {
    const missingIcons = services.filter(
      (service) => !iconMap[service.iconName]
    )
    expect(missingIcons).toHaveLength(0)
    if (missingIcons.length > 0) {
      const missing = missingIcons.map((s) => s.iconName).join(', ')
      throw new Error(`Missing icons for: ${missing}`)
    }
  })

  it('renders Student Counselling service', () => {
    render(<Services />)
    expect(screen.getByText('Student Counselling')).toBeInTheDocument()
    expect(screen.getByText(/Personalised guidance for students facing academic stress/i)).toBeInTheDocument()
  })

  it('renders Couple Counselling service', () => {
    render(<Services />)
    expect(screen.getByText('Couple Counselling')).toBeInTheDocument()
    expect(screen.getByText(/A safe space for partners to understand each other/i)).toBeInTheDocument()
  })

  it('renders Family Counselling service', () => {
    render(<Services />)
    expect(screen.getByText('Family Counselling')).toBeInTheDocument()
    expect(screen.getByText(/Supportive sessions that strengthen family relationships/i)).toBeInTheDocument()
  })

  it('renders Awareness Programme for Students service', () => {
    render(<Services />)
    expect(screen.getByText('Awareness Programme for Students')).toBeInTheDocument()
    expect(screen.getByText(/A student-friendly programme that builds emotional awareness/i)).toBeInTheDocument()
  })

  it('renders Staff Empowerment Programme service', () => {
    render(<Services />)
    expect(screen.getByText('Staff Empowerment Programme')).toBeInTheDocument()
    expect(screen.getByText(/A focused capacity-enhancement initiative/i)).toBeInTheDocument()
  })

  it('renders Emotional Management for Groups service', () => {
    render(<Services />)
    expect(screen.getByText('Emotional Management for Groups and Communities')).toBeInTheDocument()
    expect(screen.getByText(/A structured group-based module/i)).toBeInTheDocument()
  })

  it('renders Alcohol De-addiction Counselling service', () => {
    render(<Services />)
    expect(screen.getByText('Alcohol De-addiction Counselling')).toBeInTheDocument()
    expect(screen.getByText(/A compassionate, confidential counselling process/i)).toBeInTheDocument()
  })

  it('renders service icons', () => {
    render(<Services />)
    const serviceIcons = document.querySelectorAll('.service-icon')
    expect(serviceIcons).toHaveLength(7)
  })

  it('applies centered class to the last service card', () => {
    render(<Services />)
    const serviceCards = document.querySelectorAll('.service-card')
    const lastCard = serviceCards[serviceCards.length - 1]
    expect(lastCard).toHaveClass('service-card--centered')
  })
})

