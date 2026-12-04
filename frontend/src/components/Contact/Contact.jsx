import { useState } from 'react'
import useScrollReveal from '../../hooks/useScrollReveal'
import { BsGithub } from "react-icons/bs";
import { MdEmail } from 'react-icons/md'

import './Contact.css'

function resolveApiBaseUrl() {
  const configured = import.meta.env.VITE_API_BASE_URL
  if (typeof configured === 'string' && configured.trim()) {
    return configured.trim().replace(/\/$/, '')
  }
  if (import.meta.env.DEV) {
    return 'http://localhost:8082'
  }
  return ''
}

function Contact() {
  const contactRef = useScrollReveal()
  const [formStatus, setFormStatus] = useState({ type: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (isSubmitting) return

    const form = event.currentTarget
    const formData = new FormData(form)
    const payload = {
      name: formData.get('name').trim(),
      email: formData.get('email').trim(),
      message: formData.get('message').trim(),
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)
    if (payload.name.length < 2 || payload.name.length > 100 || !emailOk || payload.message.length < 10 || payload.message.length > 5000) {
      setFormStatus({
        type: 'error',
        message: 'Please enter a name (2–100 characters), a valid email address, and a message (10–5000 characters).',
      })
      return
    }

    const apiBaseUrl = resolveApiBaseUrl()
    if (!apiBaseUrl) {
      setFormStatus({
        type: 'error',
        message: 'The contact service is not available right now. Please email rpabasara216@gmail.com directly.',
      })
      return
    }

    setIsSubmitting(true)
    setFormStatus({ type: 'loading', message: 'Sending your message…' })
    try {
      const response = await fetch(`${apiBaseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) {
        throw new Error(result.message || (response.status === 400
          ? 'Please check your details and try again.'
          : 'Your message could not be sent. Please try again later.'))
      }
      form.reset()
      setFormStatus({ type: 'success', message: result.message || 'Your message has been sent successfully.' })
    } catch (error) {
      setFormStatus({
        type: 'error',
        message: error instanceof TypeError
          ? 'Could not reach the email service. Please try again later.'
          : error.message,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      className="contact scroll-reveal"
      id="contact"
      ref={contactRef}
    >
      <div className="contact-container">

        <div className="contact-heading">
          <p className="section-label">GET IN TOUCH</p>

          <h2>
            Let's create something
            <span> meaningful together.</span>
          </h2>

          <p>
            Have a project idea, collaboration opportunity, or simply
            want to connect? I'd love to hear from you.
          </p>
        </div>

        <div className="contact-content">

          <div className="contact-info">

            {/* Email */}
            <div className="contact-item">
              <span className="contact-icon">
                <MdEmail />
              </span>

              <div>
                <span>Email</span>
                <a href="mailto:rpabasara216@gmail.com">
                  rpabasara216@gmail.com
                </a>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="contact-item">
              <span className="contact-icon">in</span>

              <div>
                <span>LinkedIn</span>
                <a
                  href="https://www.linkedin.com/in/pabasara-ranasinghe-359523313?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
                  target="_blank"
                  rel="noreferrer"
                >
                  Connect with me
                </a>
              </div>
            </div>

            {/* GitHub */}
            <div className="contact-item">
              <span className="contact-icon">
                <BsGithub />
              </span>

              <div>
                <span>GitHub</span>
                <a
                  href="https://github.com/Pabasara-Ranasinghe"
                  target="_blank"
                  rel="noreferrer"
                >
                  View my repositories
                </a>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <form className="contact-form" onSubmit={handleSubmit}>

            <div className="form-group">
              <label htmlFor="name">Your Name</label>

              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                autoComplete="name"
                minLength="2"
                maxLength="100"
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                autoComplete="email"
                maxLength="254"
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>

              <textarea
                id="message"
                name="message"
                rows="6"
                placeholder="Tell me about your project or idea..."
                minLength="10"
                maxLength="5000"
                required
                disabled={isSubmitting}
              ></textarea>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending…' : 'Send Message'}
            </button>

            {formStatus.message && (
              <p className={`form-status form-status--${formStatus.type}`} role="status" aria-live="polite">
                {formStatus.message}
              </p>
            )}

          </form>

        </div>

      </div>
    </section>
  )
}

export default Contact
