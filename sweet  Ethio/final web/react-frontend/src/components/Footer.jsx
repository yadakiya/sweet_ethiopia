import { Link } from 'react-router-dom'
import NewsletterSignup from './NewsletterSignup'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-container">
          <div className="footer-about">
            <div className="footer-logo">Sweet Ethiopia</div>
            <p>We create delightful pastries and cakes that combine traditional Ethiopian flavors with modern pastry art.</p>
            <NewsletterSignup />
            <div className="social-icons">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-tiktok"></i></a>
            </div>
          </div>
          
          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className="footer-contact">
            <h3>Contact Us</h3>
            <p><i className="fas fa-map-marker-alt"></i> Tewdros Square, Addis Ababa</p>
            <p><i className="fas fa-phone"></i> +251 123 456 789</p>
            <p><i className="fas fa-envelope"></i> info@sweetethiopia.com</p>
            <p><i className="fas fa-clock"></i> Mon-Sat: 8am-8pm, Sun: 10am-6pm</p>
          </div>
        </div>
        
        <div className="copyright">
          <p>&copy; 2026 Sweet Ethiopia Cake & Pastry Shop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

