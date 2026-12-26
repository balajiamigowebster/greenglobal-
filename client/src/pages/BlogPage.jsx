import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, Search } from 'lucide-react';
import { api } from '../services/api';
import './Pages.css';

const BANGALORE_AREAS = [
  'Karmelaram',
  'Sarjapur Road',
  'Kasavanahalli',
  'Doddakannelli',
  'Bellandur',
  'Haralur Road',
  'HSR Layout',
  'Kodathi',
  'Dommasandra',
  'Varthur',
  'Whitefield',
];

export default function BlogPage() {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title =
      'Landscaping & Terrace Garden Blog — Karmelaram, Sarjapur Road & Bangalore | Green Global Landscape';
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (selectedCategory !== 'All') params.category = selectedCategory;
    if (search.trim()) params.search = search.trim();

    api
      .getBlogs(params)
      .then((res) => {
        setBlogs(res.data || []);
        if (res.categories) setCategories(res.categories);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [selectedCategory, search]);

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="badge" style={{ marginBottom: 12 }}>
            Karmelaram &bull; Sarjapur Road &bull; Bangalore
          </span>
          <h1>Landscaping &amp; Garden Guides</h1>
          <p>
            Expert terrace garden, vertical living wall, drip irrigation,
            hydroponics, and villa landscaping guides tailored for Karmelaram,
            Sarjapur Road, Bellandur, HSR Layout, and East Bangalore homes.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-toolbar">
            <div className="filter-pills">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="search-box">
              <Search size={17} />
              <input
                type="search"
                placeholder="Search Karmelaram, Sarjapur..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {loading ? (
            <div className="grid-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="skeleton-card" />
              ))}
            </div>
          ) : blogs.length === 0 ? (
            <div className="empty-state">
              <h3>No articles matched your search</h3>
              <p>Try another Bangalore area or landscaping topic.</p>
            </div>
          ) : (
            <div className="grid-3">
              {blogs.map((post, idx) => (
                <article
                  key={post.id}
                  className={`magazine-card reveal delay-${(idx % 3) + 1}`}
                >
                  <Link to={`/blog/${post.slug}`} className="magazine-card-img">
                    <img src={post.image} alt={post.title} loading="lazy" />
                    <span className="product-category-pill">
                      {post.category}
                    </span>
                  </Link>
                  <div className="magazine-card-body">
                    <div className="project-meta">
                      <span>
                        <MapPin size={14} /> {post.locationTag}
                      </span>
                      <span>
                        <Clock size={14} /> {post.readTime}
                      </span>
                    </div>
                    <Link to={`/blog/${post.slug}`}>
                      <h3>{post.title}</h3>
                    </Link>
                    <p>{post.excerpt}</p>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="text-link animated-link"
                    >
                      Read Full Guide <ArrowRight size={15} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="seo-areas-box">
            <h3>Bangalore Areas We Serve Along Sarjapur Road</h3>
            <p>
              Our landscaping, terrace garden, vertical garden, drip irrigation,
              and garden AMC teams actively serve residential villas, apartments,
              and commercial campuses across:
            </p>
            <div className="seo-area-tags">
              {BANGALORE_AREAS.map((area) => (
                <button
                  key={area}
                  type="button"
                  className="seo-area-chip"
                  onClick={() => setSearch(area)}
                >
                  <MapPin size={13} /> {area}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
