import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, MessageCircle, User } from 'lucide-react'
import { send } from '@emailjs/browser'

// EmailJS Configuration - Replace these with your actual EmailJS credentials
// 1. Sign up at https://emailjs.com/ and get your free account
// 2. Create an Email Service (Gmail, Outlook, etc.)
// 3. Create an Email Template named "template_contact_form"
// 4. Get your Service ID, Template ID, and Public Key
const emailjsConfig = {
  serviceId: 'service_x99ujv4',              // ← Your Service ID
  templateId: 'template_04s5mga',            // ← Your Template ID
  publicKey: 'h8OZoCOk7KoEHswyK',          // ← Your Public Key
  recipientEmail: 'anumanchipallicharukesh@gmail.com',
}

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [showError, setShowError] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Client-side validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setShowError(true)
      setErrorMessage('Please fill in all required fields.')
      return
    }

    // Email format validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(formData.email)) {
      setShowError(true)
      setErrorMessage('Please enter a valid email address.')
      return
    }

    setIsSubmitting(true)

    try {
      // Send via EmailJS
      await send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: emailjsConfig.recipientEmail,
        },
        emailjsConfig.publicKey
      )

      setIsSubmitting(false)
      setShowSuccess(true)

      // Reset form after success
      setTimeout(() => {
        setFormData({ name: '', email: '', subject: '', message: '' })
        setShowSuccess(false)
      }, 5000)
    } catch (error) {
      setIsSubmitting(false)
      setShowError(true)
      setErrorMessage(
        'Failed to send message. Please try again later or contact me directly at anumanchipallicharukesh@gmail.com'
      )
    }
  }

  return (
    <section id="contact">
      <div className="container">
        <div className="section-title">
          <h2>Get In Touch</h2>
          <p>I'm always open to discussing new opportunities and collaborations.</p>
        </div>

        <div className="grid grid-cols-2" style={{ gap: '4rem' }}>
          <div>
            <h3>Let's Connect</h3>
            <p className="text-secondary" style={{ marginBottom: '2rem' }}>
              Feel free to reach out to discuss data science, machine learning projects, or potential opportunities.
            </p>
            <div className="flex flex-col gap-4">
              {['Email', 'Phone', 'Location'].map((label, index) => {
                const info =
                  label === 'Email'
                    ? { icon: <Mail />, value: 'anumanchipallicharukesh@gmail.com' }
                    : label === 'Phone'
                    ? { icon: <Phone />, value: '+91 8970068415' }
                    : { icon: <MapPin />, value: 'Bengaluru, India' }
                return (
                  <div key={label} className="card-small flex items-center">
                    <div className="icon icon-size-6 text-primary" style={{ marginRight: '1rem' }}>
                      {info.icon}
                    </div>
                    <div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--secondary)' }}>{label}</p>
                      <p style={{ margin: 0, fontWeight: 500 }}>{info.value}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="card"
          >
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="name">Name</label>
                <input
                  className="form-input"
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="email">Email</label>
                <input
                  className="form-input"
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Your Email"
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="subject">Subject</label>
                <input
                  className="form-input"
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Subject"
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="message">Message</label>
                <textarea
                  className="form-input form-textarea"
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Your Message..."
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </motion.div>

          {/* Success message */}
          {showSuccess && (
            <div className="alert alert-success mt-4" role="alert">
              Your message has been sent successfully! I'll get back to you soon.
            </div>
          )}

          {/* Error message */}
          {showError && (
            <div className="alert alert-error mt-4" role="alert">
              {errorMessage}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact