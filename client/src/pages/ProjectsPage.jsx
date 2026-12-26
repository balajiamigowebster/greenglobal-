import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Maximize2, X } from 'lucide-react';
import { api } from '../services/api';
import './Pages.css';

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [selected, setSelected] = useState('All');
  const [loading, setLoading] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    setLoading(true);
    api
      .getProjects(selected)
      .then((res) => {
        setProjects(res.data || []);
        if (res.categories) setCategories(res.categories);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [selected]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((i) => (i + 1) % projects.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) => (i - 1 + projects.length) % projects.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, projects.length]);

  const activeProject =
    lightboxIndex !== null ? projects[lightboxIndex] : null;

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <h1>Garden Projects &amp; Gallery</h1>
          <p>
            Explore our residential terrace gardens, illuminated garden
            pathways, gated villa parks, lush lawns, and vertical living walls
            crafted across Bangalore &amp; Chennai.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-pills" style={{ marginBottom: 32 }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${selected === cat ? 'active' : ''}`}
                onClick={() => setSelected(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="skeleton-card" />
              ))}
            </div>
          ) : (
            <div className="grid-3">
              {projects.map((proj, idx) => (
                <article
                  key={proj.id}
                  className={`project-immersive-card reveal reveal-scale delay-${(idx % 3) + 1}`}
                  onClick={() => setLightboxIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setLightboxIndex(idx);
                    }
                  }}
                >
                  <img src={proj.image} alt={proj.title} loading="lazy" />
                  <span className="product-category-pill">{proj.category}</span>
                  <div className="project-immersive-overlay">
                    <div className="project-immersive-meta">
                      <span>
                        <MapPin size={13} /> {proj.location}
                      </span>
                      <span>
                        <Maximize2 size={13} /> {proj.area}
                      </span>
                    </div>
                    <h3>{proj.title}</h3>
                    <p>{proj.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {activeProject && (
        <div
          className="lightbox-backdrop"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
        >
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close"
              aria-label="Close gallery preview"
              onClick={() => setLightboxIndex(null)}
            >
              <X size={22} />
            </button>

            <button
              type="button"
              className="lightbox-nav lightbox-prev"
              aria-label="Previous photo"
              onClick={() =>
                setLightboxIndex((i) => (i - 1 + projects.length) % projects.length)
              }
            >
              <ChevronLeft size={24} />
            </button>

            <img src={activeProject.image} alt={activeProject.title} />

            <button
              type="button"
              className="lightbox-nav lightbox-next"
              aria-label="Next photo"
              onClick={() =>
                setLightboxIndex((i) => (i + 1) % projects.length)
              }
            >
              <ChevronRight size={24} />
            </button>

            <div className="lightbox-caption">
              <span className="badge">{activeProject.category}</span>
              <h3>{activeProject.title}</h3>
              <p>
                {activeProject.location} &bull; {activeProject.area} —{' '}
                {activeProject.summary}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
