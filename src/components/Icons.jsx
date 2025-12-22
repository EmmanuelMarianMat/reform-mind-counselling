import PropTypes from 'prop-types'

/**
 * Icon factory function - creates icon components from path data.
 * Reduces boilerplate and makes adding new icons trivial.
 * 
 * @param {string[]} paths - Array of SVG path data strings
 * @param {Object} options - Default options for the icon
 * @returns {Function} React component
 */
function createIcon(paths, { strokeWidth: defaultStrokeWidth = 2, elements = [] } = {}) {
  function IconComponent({ size = 24, className = '', strokeWidth = defaultStrokeWidth }) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        width={size}
        height={size}
        className={className}
      >
        {paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
        {elements}
      </svg>
    )
  }

  IconComponent.propTypes = {
    size: PropTypes.number,
    className: PropTypes.string,
    strokeWidth: PropTypes.number,
  }

  return IconComponent
}

/**
 * Icon definitions - just path data and options.
 * Adding a new icon = adding one entry here.
 */
const iconDefinitions = {
  // Shield - confidentiality/security
  Shield: {
    paths: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'],
    options: { strokeWidth: 1.5 },
  },

  // Checkmark circle - professional/verified
  CheckCircle: {
    paths: ['M22 11.08V12a10 10 0 1 1-5.93-9.14'],
    options: {
      strokeWidth: 1.5,
      elements: <polyline key="check" points="22 4 12 14.01 9 11.01" />,
    },
  },

  // Heart - compassion/love
  Heart: {
    paths: [
      'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z',
    ],
    options: { strokeWidth: 1.5 },
  },

  // Phone - contact
  Phone: {
    paths: [
      'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z',
    ],
  },

  // Mail - contact
  Mail: {
    paths: [
      'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z',
    ],
    options: {
      elements: <polyline key="flap" points="22,6 12,13 2,6" />,
    },
  },

  // Map pin - address
  MapPin: {
    paths: ['M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z'],
    options: {
      elements: <circle key="dot" cx="12" cy="10" r="3" />,
    },
  },

  // Calendar - appointments/license
  Calendar: {
    paths: [],
    options: {
      elements: (
        <>
          <rect key="box" x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line key="l1" x1="16" y1="2" x2="16" y2="6" />
          <line key="l2" x1="8" y1="2" x2="8" y2="6" />
          <line key="l3" x1="3" y1="10" x2="21" y2="10" />
        </>
      ),
    },
  },

  // Send - form submission
  Send: {
    paths: [],
    options: {
      elements: (
        <>
          <line key="line" x1="22" y1="2" x2="11" y2="13" />
          <polygon key="plane" points="22 2 15 22 11 13 2 9 22 2" />
        </>
      ),
    },
  },

  // Graduation cap - student counselling
  GraduationCap: {
    paths: ['M22 10v6', 'M2 10l10-5 10 5-10 5z', 'M6 12v5c0 2 4 3 6 3s6-1 6-3v-5'],
    options: { strokeWidth: 1.5 },
  },

  // Home - family counselling
  Home: {
    paths: ['M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'],
    options: {
      strokeWidth: 1.5,
      elements: <polyline key="door" points="9 22 9 12 15 12 15 22" />,
    },
  },

  // Lightbulb - awareness programmes
  Lightbulb: {
    paths: [
      'M9 18h6',
      'M10 22h4',
      'M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z',
    ],
    options: { strokeWidth: 1.5 },
  },

  // Rocket - staff empowerment
  Rocket: {
    paths: [
      'M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z',
      'M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z',
      'M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0',
      'M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5',
    ],
    options: { strokeWidth: 1.5 },
  },

  // Smile - emotional management
  Smile: {
    paths: ['M8 14s1.5 2 4 2 4-2 4-2'],
    options: {
      strokeWidth: 1.5,
      elements: (
        <>
          <circle key="face" cx="12" cy="12" r="10" />
          <line key="eye1" x1="9" y1="9" x2="9.01" y2="9" />
          <line key="eye2" x1="15" y1="9" x2="15.01" y2="9" />
        </>
      ),
    },
  },

  // Broken chain - de-addiction
  BrokenChain: {
    paths: [
      'M9 17l-2 2a3.5 3.5 0 0 1-5-5l2-2',
      'M7 12l-2 2',
      'M15 7l2-2a3.5 3.5 0 0 1 5 5l-2 2',
      'M17 12l2-2',
      'M11 10l-1-1',
      'M13 14l1 1',
      'M10 13l-1 1',
      'M14 11l1-1',
    ],
  },
}

// Generate and export all icon components
export const ShieldIcon = createIcon(
  iconDefinitions.Shield.paths,
  iconDefinitions.Shield.options
)
export const CheckCircleIcon = createIcon(
  iconDefinitions.CheckCircle.paths,
  iconDefinitions.CheckCircle.options
)
export const HeartIcon = createIcon(
  iconDefinitions.Heart.paths,
  iconDefinitions.Heart.options
)
export const PhoneIcon = createIcon(
  iconDefinitions.Phone.paths,
  iconDefinitions.Phone.options
)
export const MailIcon = createIcon(
  iconDefinitions.Mail.paths,
  iconDefinitions.Mail.options
)
export const MapPinIcon = createIcon(
  iconDefinitions.MapPin.paths,
  iconDefinitions.MapPin.options
)
export const CalendarIcon = createIcon(
  iconDefinitions.Calendar.paths,
  iconDefinitions.Calendar.options
)
export const SendIcon = createIcon(
  iconDefinitions.Send.paths,
  iconDefinitions.Send.options
)
export const GraduationCapIcon = createIcon(
  iconDefinitions.GraduationCap.paths,
  iconDefinitions.GraduationCap.options
)
export const HomeIcon = createIcon(
  iconDefinitions.Home.paths,
  iconDefinitions.Home.options
)
export const LightbulbIcon = createIcon(
  iconDefinitions.Lightbulb.paths,
  iconDefinitions.Lightbulb.options
)
export const RocketIcon = createIcon(
  iconDefinitions.Rocket.paths,
  iconDefinitions.Rocket.options
)
export const SmileIcon = createIcon(
  iconDefinitions.Smile.paths,
  iconDefinitions.Smile.options
)
export const BrokenChainIcon = createIcon(
  iconDefinitions.BrokenChain.paths,
  iconDefinitions.BrokenChain.options
)

// Export icon map for Services component validation
// eslint-disable-next-line react-refresh/only-export-components
export const iconMap = {
  GraduationCap: GraduationCapIcon,
  Heart: HeartIcon,
  Home: HomeIcon,
  Lightbulb: LightbulbIcon,
  Rocket: RocketIcon,
  Smile: SmileIcon,
  BrokenChain: BrokenChainIcon,
}
