import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { api } from '../services/api';
import './Pages.css';

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [pillars, setPillars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getServices()
      .then((res) => {
        setServices(res.data || []);
        setPillars(res.managementPillars || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <h1>Garden &amp; Landscaping Services</h1>
          <p>
            Full &amp; comprehensive services in irrigation, landscape design,
            terrace gardens, vertical living walls, hydroponics, and ongoing
            tree care management.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {loading ? (
            <div className="grid-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="skeleton-card" />
              ))}
            </div>
          ) : (
            <div className="grid-3">
              {services.map((svc, idx) => (
                <article
                  key={svc.slug}
                  className={`service-feature-card reveal delay-${(idx % 3) + 1}`}
                >
                  <div className="service-feature-img">
                    <img src={svc.image} alt={svc.title} loading="lazy" />
                    <span className="product-category-pill">
                      {svc.category}
                    </span>
                  </div>
                  <div className="service-feature-body">
                    <h3>{svc.title}</h3>
                    <p>{svc.summary}</p>
                    <Link
                      to={`/services/${svc.slug}`}
                      className="text-link animated-link"
                    >
                      Explore Service <ArrowRight size={15} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {pillars.length > 0 && (
        <section className="section section-surface">
          <div className="container">
            <span className="section-eyebrow">Management Expertise</span>
            <h2 className="section-title">
              Our 5 Core Landscape Management Pillars
            </h2>
            <div className="pillars-grid" style={{ marginTop: 32 }}>
              {pillars.map((p) => (
                <div key={p.id} className="pillar-card">
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
