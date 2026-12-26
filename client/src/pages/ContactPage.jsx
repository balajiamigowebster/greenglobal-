import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { api } from '../services/api';
import './Pages.css';

const SERVICE_OPTIONS = [
  'Complete Garden Solution',
  'Terrace Garden',
  'Vertical Garden',
  'Drip Irrigation',
  'Lawn Work',
  'Indoor Plants',
  'Outdoor Plants',
  'Hydroponics',
  'Swimming Pool Works',
  'Annual Garden Maintenance (AMC)',
];

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService =
    searchParams.get('service') || 'Complete Garden Solution';

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: initialService,
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setSubmitting(true);

    try {
      const res = await api.submitContact(form);
      setSuccessMsg(res.message);
      setForm({
        name: '',
        email: '',
        phone: '',
        service: 'Complete Garden Solution',
        message: '',
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <h1>Get in Touch</h1>
          <p>
            Have a terrace, villa lawn, or commercial landscape in mind? Contact
            Green Global Landscape for a free site consultation.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <div className="contact-info-panel">
            <span className="section-eyebrow">Contact Details</span>
            <h2>Green Global Landscape</h2>
            <p className="body-text">
              Transforming outdoor spaces into lush, sustainable, and
              breathtaking gardens since 2021.
            </p>

            <div className="contact-cards">
              <div className="contact-item-card">
                <Phone size={20} />
                <div>
                  <strong>Phone</strong>
                  <a href="tel:+917603892417">+91 7603892417</a>
                </div>
              </div>

              <div className="contact-item-card">
                <Mail size={20} />
                <div>
                  <strong>Email</strong>
                  <a href="mailto:greengloballandscape93@gmail.com">
                    greengloballandscape93@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-item-card">
                <MapPin size={20} />
                <div>
                  <strong>Office Address</strong>
                  <span>
                    No: 388, Sengalamman Nagar, Sholipalayam, Solavaram (PO),
                    Chennai 600067.
                  </span>
                </div>
              </div>

              <div className="contact-item-card">
                <Clock size={20} />
                <div>
                  <strong>Working Hours</strong>
                  <span>Mon – Sat: 9:00 AM – 7:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          <form className="form-card" onSubmit={handleSubmit}>
            <h3>Send Us an Inquiry</h3>
            {error && <div className="alert-error">{error}</div>}
            {successMsg && (
              <div className="alert-success">
                <CheckCircle2 size={18} /> {successMsg}
              </div>
            )}

            <div className="form-grid-2">
              <div className="form-field">
                <label htmlFor="name">Your Name *</label>
                <input
                  id="name"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                />
              </div>
              <div className="form-field">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  id="phone"
                  name="phone"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 7603892417"
                />
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
              </div>
              <div className="form-field">
                <label htmlFor="service">Service Interested In</label>
                <select
                  id="service"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="message">Project Details / Message *</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your garden area (sq.ft), location, and vision..."
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              <Send size={16} />
              {submitting ? 'Sending...' : 'Send Inquiry'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
