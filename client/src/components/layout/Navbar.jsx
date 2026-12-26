import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  ChevronDown,
  Mail,
  Menu,
  Phone,
  ShoppingCart,
  X,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './Navbar.css';

const SERVICE_LINKS = [
  { label: 'Drip Irrigation', path: '/services/drip-irrigation' },
  { label: 'Indoor Plants', path: '/services/indoor-plants' },
  { label: 'Outdoor Plants', path: '/services/outdoor-plants' },
  { label: 'Vertical Garden', path: '/services/vertical-garden' },
  { label: 'Hydroponics', path: '/services/hydroponics' },
  { label: 'Swimming Pool Works', path: '/services/swimming-pool-works' },
  { label: 'Complete Garden Solution', path: '/services/complete-garden-solution' },
  { label: 'Lawn Work', path: '/services/lawn-work' },
  { label: 'Terrace Garden', path: '/services/terrace-garden' },
];

export default function Navbar() {
  const { summary } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeAll = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  return (
    <header className="site-header">
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-contact">
            <a href="tel:+917603892417">
              <Phone size={14} /> +91 7603892417
            </a>
            <a href="mailto:greengloballandscape93@gmail.com">
              <Mail size={14} /> greengloballandscape93@gmail.com
            </a>
          </div>
          <div className="top-bar-note">
            Karmelaram &amp; Sarjapur Road, Bangalore &bull; Chennai &bull; Est. 2021
          </div>
        </div>
      </div>

      <nav className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand" onClick={closeAll}>
            <img
              src="/images/logo.png"
              alt="Green Global Landscape"
              className="brand-logo-img"
            />
          </Link>

          <ul className={`nav-links ${mobileOpen ? 'open' : ''}`}>
            <li>
              <NavLink to="/" end onClick={closeAll}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/products" onClick={closeAll}>
                Products
              </NavLink>
            </li>
            <li
              className={`nav-dropdown ${servicesOpen ? 'open' : ''}`}
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <div className="dropdown-trigger">
                <NavLink to="/services" onClick={closeAll}>
                  Services
                </NavLink>
                <button
                  type="button"
                  className="dropdown-toggle-btn"
                  aria-label="Toggle services submenu"
                  onClick={() => setServicesOpen((prev) => !prev)}
                >
                  <ChevronDown size={15} />
                </button>
              </div>
              <ul className="dropdown-menu">
                {SERVICE_LINKS.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} onClick={closeAll}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <NavLink to="/garden-projects" onClick={closeAll}>
                Garden Projects
              </NavLink>
            </li>
            <li>
              <NavLink to="/blog" onClick={closeAll}>
                Blog
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" onClick={closeAll}>
                Contact
              </NavLink>
            </li>
          </ul>

          <div className="nav-actions">
            <Link to="/cart" className="cart-pill" onClick={closeAll}>
              <ShoppingCart size={18} />
              <span>Cart</span>
              {summary.itemCount > 0 && (
                <span className="cart-count">{summary.itemCount}</span>
              )}
            </Link>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
