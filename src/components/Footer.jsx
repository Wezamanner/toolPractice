import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Main Footer Content */}
        <div className="footer-main">
          
          {/* Company Info */}
          <div className="footer-section">
            <h3 className="footer-logo">E-Commerce Store</h3>
            <p className="footer-description">
              Your one-stop shop for all your shopping needs. 
              We offer high-quality products at unbeatable prices 
              with excellent customer service.
            </p>
            <div className="social-links">
              <a href="https://facebook.com" className="social-link" target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
              <a href="https://twitter.com" className="social-link" target="_blank" rel="noopener noreferrer">
                Twitter
              </a>
              <a href="https://instagram.com" className="social-link" target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
              <a href="https://linkedin.com" className="social-link" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link to="/" className="footer-link">Home</Link>
              </li>
              <li>
                <Link to="/products" className="footer-link">Products</Link>
              </li>
              <li>
                <Link to="/about" className="footer-link">About Us</Link>
              </li>
              <li>
                <Link to="/contact" className="footer-link">Contact</Link>
              </li>
              <li>
                <Link to="/faq" className="footer-link">FAQ</Link>
              </li>
              <li>
                <Link to="/privacy" className="footer-link">Privacy Policy</Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="footer-section">
            <h4 className="footer-heading">Categories</h4>
            <ul className="footer-links">
              <li>
                <Link to="/products?category=Electronics" className="footer-link">Electronics</Link>
              </li>
              <li>
                <Link to="/products?category=Fashion" className="footer-link">Fashion</Link>
              </li>
              <li>
                <Link to="/products?category=Home" className="footer-link">Home & Garden</Link>
              </li>
              <li>
                <Link to="/products?category=Sports" className="footer-link">Sports & Outdoors</Link>
              </li>
              <li>
                <Link to="/products?category=Beauty" className="footer-link">Beauty & Health</Link>
              </li>
              <li>
                <Link to="/products?category=Books" className="footer-link">Books & Media</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h4 className="footer-heading">Contact Us</h4>
            <ul className="footer-contact">
              <li className="contact-item">
                <span className="contact-icon">📍</span>
                <span>123 Commerce Street, City, Country 12345</span>
              </li>
              <li className="contact-item">
                <span className="contact-icon">📞</span>
                <span>+1 (234) 567-8900</span>
              </li>
              <li className="contact-item">
                <span className="contact-icon">✉️</span>
                <span>support@ecommerce-store.com</span>
              </li>
              <li className="contact-item">
                <span className="contact-icon">🕒</span>
                <span>Mon-Fri: 9AM-6PM</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Newsletter Subscription */}
        <div className="footer-newsletter">
          <h4 className="newsletter-title">Subscribe to Our Newsletter</h4>
          <p className="newsletter-description">
            Get the latest updates on new products and upcoming sales
          </p>
          <form className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email"
              className="newsletter-input"
              required
            />
            <button type="submit" className="newsletter-button">
              Subscribe
            </button>
          </form>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="payment-methods">
            <span className="payment-icon">💳</span>
            <span className="payment-icon">📱</span>
            <span className="payment-icon">🏦</span>
            <span className="payment-icon">🔒</span>
            <span className="payment-text">Secure Payment</span>
          </div>
          
          <div className="copyright">
            <p>© {currentYear} E-Commerce Store. All rights reserved.</p>
            <div className="legal-links">
              <Link to="/terms" className="legal-link">Terms of Service</Link>
              <span className="separator">|</span>
              <Link to="/privacy" className="legal-link">Privacy Policy</Link>
              <span className="separator">|</span>
              <Link to="/cookies" className="legal-link">Cookie Policy</Link>
            </div>
          </div>
          
          <div className="developer-info">
            <p>Developed with ❤️ by Wezir & Team</p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;