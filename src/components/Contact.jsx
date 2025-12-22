import { useState, useRef, useEffect } from 'react'
import './Contact.css'
import { contactInfo } from '../data'
import { MapPinIcon, PhoneIcon, MailIcon, CalendarIcon, SendIcon } from './Icons'

const INITIAL_FORM_STATE = {
  name: '',
  email: '',
  phone: '',
  message: '',
}

// Request timeout in milliseconds
const REQUEST_TIMEOUT = 15000

function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [errorDetails, setErrorDetails] = useState(null)
  const abortControllerRef = useRef(null)

  // Cleanup abort controller on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
    }
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)
    setErrorDetails(null)

    // Create new AbortController for this request
    abortControllerRef.current = new AbortController()
    const timeoutId = setTimeout(() => {
      abortControllerRef.current?.abort()
    }, REQUEST_TIMEOUT)

    try {
      const response = await fetch(contactInfo.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || 'Not provided',
          message: formData.message,
          _subject: `New Contact Form Submission from ${formData.name}`,
        }),
        signal: abortControllerRef.current.signal,
      })

      clearTimeout(timeoutId)

      if (response.ok) {
        setSubmitStatus('success')
        setFormData(INITIAL_FORM_STATE)
      } else {
        // Try to get error details from response
        let details = `Server returned ${response.status}`
        try {
          const errorData = await response.json()
          if (errorData.message) {
            details = errorData.message
          }
        } catch {
          // Response wasn't JSON, use status text
          details = response.statusText || details
        }
        setSubmitStatus('error')
        setErrorDetails(details)
      }
    } catch (error) {
      clearTimeout(timeoutId)
      
      if (error.name === 'AbortError') {
        setSubmitStatus('error')
        setErrorDetails('Request timed out. Please check your connection and try again.')
      } else {
        console.error('Error submitting form:', error)
        setSubmitStatus('error')
        setErrorDetails(error.message || 'Network error occurred')
      }
    } finally {
      setIsSubmitting(false)
      abortControllerRef.current = null
    }
  }

  const handleRetry = () => {
    setSubmitStatus(null)
    setErrorDetails(null)
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Contact Us</h2>

        <div className="contact-content">
          <div className="card card--large contact-info-card">
            <div className="contact-header">
              <h3>RE-FORM MIND</h3>
              <p className="contact-tagline">{contactInfo.tagline}</p>
            </div>

            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon icon-container icon-container--rounded icon-container--gradient">
                  <MapPinIcon size={20} />
                </div>
                <div className="contact-text">
                  <strong>Address</strong>
                  <p>{contactInfo.address.building}</p>
                  <p>{contactInfo.address.landmark}</p>
                  <p>{contactInfo.address.locality}</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon icon-container icon-container--rounded icon-container--gradient">
                  <PhoneIcon size={20} />
                </div>
                <div className="contact-text">
                  <strong>Phone</strong>
                  <a href={`tel:${contactInfo.phone.primary}`}>
                    {contactInfo.phone.display}
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon icon-container icon-container--rounded icon-container--gradient">
                  <MailIcon size={20} />
                </div>
                <div className="contact-text">
                  <strong>Email</strong>
                  <a href={`mailto:${contactInfo.email.primary}`}>
                    {contactInfo.email.display}
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon icon-container icon-container--rounded icon-container--gradient">
                  <CalendarIcon size={20} />
                </div>
                <div className="contact-text">
                  <strong>{contactInfo.license.label}</strong>
                  <p>{contactInfo.license.number}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card card--large contact-form-card">
            <h3>Send us a Message</h3>
            <p className="form-note">
              Fields marked with <span className="required-star">*</span> are required
            </p>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">
                  Name <span className="required-star">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  disabled={isSubmitting}
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">
                  Email <span className="required-star">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                  disabled={isSubmitting}
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Your Phone (optional)"
                  disabled={isSubmitting}
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">
                  Message <span className="required-star">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Your Message"
                  required
                  disabled={isSubmitting}
                ></textarea>
              </div>

              {submitStatus === 'success' && (
                <div className="form-success" role="alert">
                  ✓ Thank you! Your message has been sent successfully. We'll get back
                  to you soon.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="form-error" role="alert">
                  <p>✗ Sorry, there was an error sending your message.</p>
                  {errorDetails && <p className="error-details">{errorDetails}</p>}
                  <div className="error-actions">
                    <button type="button" className="retry-btn" onClick={handleRetry}>
                      Try Again
                    </button>
                    <span className="error-fallback">
                      or email us directly at{' '}
                      <a href={`mailto:${contactInfo.email.primary}`}>
                        {contactInfo.email.display}
                      </a>
                    </span>
                  </div>
                </div>
              )}

              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <SendIcon size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
