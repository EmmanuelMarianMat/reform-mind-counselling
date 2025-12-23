import PropTypes from 'prop-types'
import './Logo.css'
import defaultLogo from '../assets/logo.png'

const DEFAULT_WIDTH = 320
const DEFAULT_ALT = 'Re-Form Mind Counselling Centre'

/**
 * Logo component with configurable width.
 * Height adjusts automatically to maintain aspect ratio.
 * 
 * @param {Object} props
 * @param {number} props.width - Width in pixels (height auto-scales)
 * @param {string} props.src - Image source URL or import
 * @param {string} props.alt - Alt text for accessibility
 */
function Logo({ width = DEFAULT_WIDTH, src = defaultLogo, alt = DEFAULT_ALT }) {
  return (
    <div className="logo-wrapper" style={{ width }}>
      <img
        src={src}
        alt={alt}
        className="logo-image"
        width={width}
        loading="eager"
      />
    </div>
  )
}

Logo.propTypes = {
  width: PropTypes.number,
  src: PropTypes.string,
  alt: PropTypes.string,
}

export default Logo
