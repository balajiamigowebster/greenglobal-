import { useEffect, useState } from 'react';
import { MapPin, Maximize2 } from 'lucide-react';
import { api } from '../services/api';
import './Pages.css';

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [selected, setSelected] = useState('All');
  const [loading, setLoading] = useState(true);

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

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <h1>Garden Projects</h1>
          <p>
            Explore our residential terrace gardens, lush lawns, vertical living
            walls, and turnkey commercial landscapes crafted across Chennai.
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
              {projects.map((proj) => (
                <article key={proj.id} className="service-card">
                  <div className="service-card-img">
                    <img src={proj.image} alt={proj.title} />
                    <span className="product-category-pill">
                      {proj.category}
                    </span>
                  </div>
                  <div className="service-card-body">
                    <h3>{proj.title}</h3>
                    <div className="project-meta">
                      <span>
                        <MapPin size={14} /> {proj.location}
                      </span>
                      <span>
                        <Maximize2 size={14} /> {proj.area}
                      </span>
                    </div>
                    <p>{proj.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
