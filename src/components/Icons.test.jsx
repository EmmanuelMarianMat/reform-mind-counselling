import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import {
  ShieldIcon,
  CheckCircleIcon,
  HeartIcon,
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  CalendarIcon,
  SendIcon,
  GraduationCapIcon,
  HomeIcon,
  LightbulbIcon,
  RocketIcon,
  SmileIcon,
  BrokenChainIcon,
  iconMap,
} from './Icons'

describe('Icons', () => {
  const iconComponents = [
    { name: 'ShieldIcon', IconComponent: ShieldIcon },
    { name: 'CheckCircleIcon', IconComponent: CheckCircleIcon },
    { name: 'HeartIcon', IconComponent: HeartIcon },
    { name: 'PhoneIcon', IconComponent: PhoneIcon },
    { name: 'MailIcon', IconComponent: MailIcon },
    { name: 'MapPinIcon', IconComponent: MapPinIcon },
    { name: 'CalendarIcon', IconComponent: CalendarIcon },
    { name: 'SendIcon', IconComponent: SendIcon },
    { name: 'GraduationCapIcon', IconComponent: GraduationCapIcon },
    { name: 'HomeIcon', IconComponent: HomeIcon },
    { name: 'LightbulbIcon', IconComponent: LightbulbIcon },
    { name: 'RocketIcon', IconComponent: RocketIcon },
    { name: 'SmileIcon', IconComponent: SmileIcon },
    { name: 'BrokenChainIcon', IconComponent: BrokenChainIcon },
  ]

  iconComponents.forEach(({ name, IconComponent }) => {
    describe(name, () => {
      it('renders an SVG element', () => {
        const { container } = render(<IconComponent />)
        const svg = container.querySelector('svg')
        expect(svg).toBeInTheDocument()
      })

      it('renders with default size of 24', () => {
        const { container } = render(<IconComponent />)
        const svg = container.querySelector('svg')
        expect(svg).toHaveAttribute('width', '24')
        expect(svg).toHaveAttribute('height', '24')
      })

      it('renders with custom size when provided', () => {
        const { container } = render(<IconComponent size={32} />)
        const svg = container.querySelector('svg')
        expect(svg).toHaveAttribute('width', '32')
        expect(svg).toHaveAttribute('height', '32')
      })

      it('renders with custom className when provided', () => {
        const { container } = render(<IconComponent className="custom-class" />)
        const svg = container.querySelector('svg')
        expect(svg).toHaveClass('custom-class')
      })

      it('has correct SVG attributes', () => {
        const { container } = render(<IconComponent />)
        const svg = container.querySelector('svg')
        expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
        expect(svg).toHaveAttribute('fill', 'none')
        expect(svg).toHaveAttribute('stroke', 'currentColor')
      })
    })
  })

  describe('iconMap export', () => {
    it('exports iconMap with service icons', () => {
      expect(iconMap).toBeDefined()
      expect(iconMap.GraduationCap).toBe(GraduationCapIcon)
      expect(iconMap.Heart).toBe(HeartIcon)
      expect(iconMap.Home).toBe(HomeIcon)
      expect(iconMap.Lightbulb).toBe(LightbulbIcon)
      expect(iconMap.Rocket).toBe(RocketIcon)
      expect(iconMap.Smile).toBe(SmileIcon)
      expect(iconMap.BrokenChain).toBe(BrokenChainIcon)
    })

    it('iconMap has exactly 7 entries for services', () => {
      expect(Object.keys(iconMap)).toHaveLength(7)
    })
  })
})
