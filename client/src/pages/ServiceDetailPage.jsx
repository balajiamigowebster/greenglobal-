import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Phone } from 'lucide-react';
import { api } from '../services/api';
import './Pages.css';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .getService(slug)
      .then((res) => setService(res.data))
      .catch(() => setService(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <section className="section">
        <div className="container">Loading service details...</div>
      </section>
    );
  }

  if (!service) {
    return (
      <section className="section">
        <div className="container empty-state">
          <h2>Service Not Found</h2>
          <Link to="/services" className="btn btn-primary">
            View All Services
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="badge" style={{ marginBottom: 14 }}>
            {service.category}
          </span>
          <h1>{service.title}</h1>
          <p>{service.summary}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Link to="/services" className="back-link">
            <ArrowLeft size={16} /> Back to All Services
          </Link>

          <div className="detail-grid">
            <div className="detail-image-box">
              <img src={service.image} alt={service.title} />
            </div>

            <div className="detail-info">
              <h2>About {service.title}</h2>
              <p className="body-text">{service.description}</p>

              <h3 style={{ marginBottom: 14 }}>What&apos;s Included</h3>
              <ul className="highlight-list">
                {service.highlights.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="detail-actions" style={{ marginTop: 28 }}>
                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="btn btn-primary"
                >
                  Request a Free Quote
                </Link>
                <a href="tel:+917603892417" className="btn btn-outline">
                  <Phone size={16} /> Call +91 7603892417
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
