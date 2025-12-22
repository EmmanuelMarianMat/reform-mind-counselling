import PropTypes from 'prop-types'
import './Logo.css'
import defaultLogo from '../assets/logo-placeholder.png'

const DEFAULT_SIZE = 250
const DEFAULT_ALT = 'Re-Form Mind Counselling Centre'

/**
 * Logo component with configurable source and alt text.
 * Uses a local placeholder by default, can be overridden for branding.
 * 
 * @param {Object} props
 * @param {number} props.size - Width and height in pixels
 * @param {string} props.src - Image source URL or import
 * @param {string} props.alt - Alt text for accessibility
 */
function Logo({ size = DEFAULT_SIZE, src = defaultLogo, alt = DEFAULT_ALT }) {
  return (
    <div className="logo-wrapper" style={{ width: size, height: size }}>
      <img
        src={src}
        alt={alt}
        className="logo-image"
        width={size}
        height={size}
        loading="eager"
      />
    </div>
  )
}

Logo.propTypes = {
  size: PropTypes.number,
  src: PropTypes.string,
  alt: PropTypes.string,
}

export default Logo
