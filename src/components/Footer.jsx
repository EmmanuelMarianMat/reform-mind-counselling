import './Footer.css'
import { contactInfo, navLinks } from '../data'

function Footer() {
  const bannerText = contactInfo.values.join(' • ')

  return (
    <footer className="footer">
      <div className="footer-banner">
        <p>{bannerText}</p>
      </div>

      <div className="footer-content">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <h3>{contactInfo.name}</h3>
              <p>{contactInfo.tagline}</p>
              <span className="footer-tagline">{contactInfo.slogan}</span>
            </div>

            <div className="footer-links">
              <h4>Quick Links</h4>
              <nav>
                {navLinks.map((link) => (
                  <a key={link.href} href={link.href}>
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="footer-contact">
              <h4>Get in Touch</h4>
              <p>
                {contactInfo.address.locality}, {contactInfo.address.state}
              </p>
              <a href={`tel:${contactInfo.phone.primary}`}>
                {contactInfo.phone.display}
              </a>
              <a href={`mailto:${contactInfo.email.primary}`}>
                {contactInfo.email.display}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
