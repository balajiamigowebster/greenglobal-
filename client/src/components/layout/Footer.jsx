import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <Link to="/" className="footer-brand">
            <img
              src="/images/logo.png"
              alt="Green Global Landscape"
              className="footer-logo-img"
            />
          </Link>
          <p className="footer-tagline">
            Transforming outdoor spaces into lush, sustainable, and breathtaking
            gardens. Established in 2021, delivering turnkey terrace gardening,
            landscaping, irrigation, and maintenance across Chennai.
          </p>
        </div>

        <div className="footer-col">
          <h3>Company</h3>
          <ul>
            <li>
              <Link to="/services">Features &amp; Services</Link>
            </li>
            <li>
              <Link to="/garden-projects">Awards &amp; Projects</Link>
            </li>
            <li>
              <Link to="/contact">Career</Link>
            </li>
            <li>
              <Link to="/contact">Location</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Help</h3>
          <ul>
            <li>
              <Link to="/contact">Terms &amp; Conditions</Link>
            </li>
            <li>
              <Link to="/services">FAQ</Link>
            </li>
            <li>
              <Link to="/services">About</Link>
            </li>
            <li>
              <Link to="/garden-projects">How It Works</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Get in Touch</h3>
          <ul className="footer-contact-list">
            <li>
              <Phone size={16} />
              <a href="tel:+917603892417">+91 7603892417</a>
            </li>
            <li>
              <Mail size={16} />
              <a href="mailto:greengloballandscape93@gmail.com">
                greengloballandscape93@gmail.com
              </a>
            </li>
            <li>
              <MapPin size={16} />
              <span>
                No: 388, Sengalamman Nagar, Sholipalayam, Solavaram (PO),
                Chennai 600067.
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            &copy; {new Date().getFullYear()} Green Global Landscape. All rights
            reserved. &bull; Designed and developed by{' '}
            <a
              href="https://amigowebster.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-credit-link"
            >
              amigowebster.com
            </a>
          </p>
          <div className="footer-bottom-links">
            <Link to="/products">Shop</Link>
            <Link to="/services">Services</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
