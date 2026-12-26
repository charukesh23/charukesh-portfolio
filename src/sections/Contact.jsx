import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, MessageCircle, User } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    alert('Form submission is currently simulating. Please configure a backend service like Formspree or EmailJS.')
    setFormData({ name: '', email: '', subject: '', message: '' })
    setIsSubmitting(false)
  }

  const contactInfo = [
    { icon: <Mail />, label: 'Email', value: 'anumanchipallicharukesh@gmail.com' },
    { icon: <Phone />, label: 'Phone', value: '+91 8970068415' },
    { icon: <MapPin />, label: 'Location', value: 'Bengaluru, India' }
  ]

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
              {contactInfo.map((info, index) => (
                <div key={index} className="card-small flex items-center">
                  <div className="icon icon-size-6 text-primary" style={{ marginRight: '1rem' }}>{info.icon}</div>
                  <div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--secondary)' }}>{info.label}</p>
                    <p style={{ margin: 0, fontWeight: 500 }}>{info.value}</p>
                  </div>
                </div>
              ))}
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
                <input className="form-input" type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Your Name" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="email">Email</label>
                <input className="form-input" type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="Your Email" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="subject">Subject</label>
                <input className="form-input" type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required placeholder="Subject" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="message">Message</label>
                <textarea className="form-input form-textarea" id="message" name="message" value={formData.message} onChange={handleChange} required placeholder="Your Message..." />
              </div>
              <button type="submit" className="btn btn-primary w-full" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact