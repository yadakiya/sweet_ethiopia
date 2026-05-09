import { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { isValidEmail, isValidPhone } from '../utils/validation'
import { contactAPI } from '../api'
import { showNotification } from '../utils/notifications'

function Contact() {
  useScrollAnimation()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateField = (name, value) => {
    let error = ''
    if (name === 'name' && !value.trim()) error = 'Name is required'
    else if (name === 'email') {
      if (!value.trim()) error = 'Email is required'
      else if (!isValidEmail(value)) error = 'Please enter a valid email address'
    } else if (name === 'phone' && value && !isValidPhone(value)) {
      error = 'Please enter a valid phone number'
    } else if (name === 'message' && !value.trim()) error = 'Message is required'
    return error
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    const error = validateField(name, value)
    setErrors(prev => ({ ...prev, [name]: error }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = {}
    Object.keys(formData).forEach(key => {
      if (key !== 'phone' && key !== 'subject') {
        const error = validateField(key, formData[key])
        if (error) newErrors[key] = error
      } else if (key === 'phone' && formData[key]) {
        const error = validateField(key, formData[key])
        if (error) newErrors[key] = error
      }
    })

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setMessage('')
      return
    }

    setIsSubmitting(true)
    try {
      // Logic: Using the fixed API helper
      const response = await contactAPI.create(formData)
      if (response && response.success) {
        setMessage('Thank you for your message! It has been saved.')
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
        setErrors({})
        showNotification('Message sent successfully!')
        setTimeout(() => setMessage(''), 5000)
      }
    } catch (error) {
      console.error('Error:', error)
      setMessage('Failed to send message. Is your backend running?')
      showNotification('Failed to send message.', 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1 className="slide-up">Get in Touch</h1>
          <p className="slide-up delay-1">We'd love to hear from you! Visit us, call, or send a message.</p>
        </div>
      </section>

      <section className="page-content">
        <div className="container">
          <div className="contact-container">
            <div className="contact-info fade-in">
              <h2>Contact Information</h2>
              <div className="contact-detail">
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <h3>Our Location</h3>
                  <p>Tewdros Square<br />Addis Ababa, Ethiopia</p>
                </div>
              </div>
              
              <div className="contact-detail">
                <i className="fas fa-phone"></i>
                <div>
                  <h3>Phone Number</h3>
                  <p>+251 123 456 789</p>
                  <p>+251 987 654 321</p>
                </div>
              </div>
              
              <div className="contact-detail">
                <i className="fas fa-envelope"></i>
                <div>
                  <h3>Email Address</h3>
                  <p>info@sweetethiopia.com</p>
                  <p>orders@sweetethiopia.com</p>
                </div>
              </div>
              
              <div className="contact-detail">
                <i className="fas fa-clock"></i>
                <div>
                  <h3>Opening Hours</h3>
                  <p>Monday - Saturday: 8:00 AM - 8:00 PM</p>
                  <p>Sunday: 10:00 AM - 6:00 PM</p>
                </div>
              </div>
              
              <div className="social-contact">
                <h3>Follow Us</h3>
                <div className="social-icons">
                  <a href="#"><i className="fab fa-facebook-f"></i></a>
                  <a href="#"><i className="fab fa-instagram"></i></a>
                  <a href="#"><i className="fab fa-twitter"></i></a>
                  <a href="#"><i className="fab fa-tiktok"></i></a>
                </div>
              </div>
            </div>
            
            <div className="contact-form fade-in delay-1">
              <h2>Send Us a Message</h2>
              {message && (
                <div className="form-message success" style={{
                  padding: '15px',
                  borderRadius: '8px',
                  marginBottom: '20px',
                  backgroundColor: '#d4edda',
                  color: '#155724',
                  border: '1px solid #c3e6cb'
                }}>
                  {message}
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={errors.name ? 'error' : ''}
                    required
                  />
                  {errors.name && <div className="field-error">{errors.name}</div>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={errors.email ? 'error' : ''}
                    required
                  />
                  {errors.email && <div className="field-error">{errors.email}</div>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={errors.phone ? 'error' : ''}
                  />
                  {errors.phone && <div className="field-error">{errors.phone}</div>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                  >
                    <option value="">Select a subject</option>
                    <option value="order">Order Inquiry</option>
                    <option value="custom">Custom Cake Request</option>
                    <option value="catering">Catering Services</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Your Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={errors.message ? 'error' : ''}
                    required
                  ></textarea>
                  {errors.message && <div className="field-error">{errors.message}</div>}
                </div>
                
                <button type="submit" className="btn" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
          
          <div className="map-section fade-in delay-2">
            <h2>Find Us Here</h2>
            <div className="map-placeholder">
              <div className="map-content">
                <i className="fas fa-map-marked-alt"></i>
                <h3>Sweet Ethiopia Location</h3>
                <p>Tewdros Square, Addis Ababa</p>
                <p>We're located in the heart of the city, near the main market area. Look for our pink and purple storefront!</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact


 