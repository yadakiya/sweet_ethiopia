import { useState } from 'react'
import { isValidEmail } from '../utils/validation'
import { showNotification } from '../utils/notifications'

function NewsletterSignup() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!email) {
      showNotification('Please enter your email address.', 'error')
      return
    }
    
    if (!isValidEmail(email)) {
      showNotification('Please enter a valid email address.', 'error')
      return
    }
    
    showNotification('Thank you for subscribing to our newsletter!')
    setEmail('')
    console.log('Newsletter subscription:', email)
  }

  return (
    <div className="newsletter-signup">
      <h3>Sweet Updates</h3>
      <p>Subscribe to get news about new products and special offers!</p>
      <form className="newsletter-form" onSubmit={handleSubmit}>
        <input 
          type="email" 
          placeholder="Your email address" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required 
        />
        <button type="submit" className="btn">Subscribe</button>
      </form>
      <p className="newsletter-note">We respect your privacy. Unsubscribe at any time.</p>
    </div>
  )
}

export default NewsletterSignup

