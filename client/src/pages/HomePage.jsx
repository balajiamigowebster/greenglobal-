import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Droplets,
  Home as HomeIcon,
  Leaf,
  MapPin,
  Phone,
  Sprout,
  Trees,
} from 'lucide-react';
import HeroSlider from '../components/common/HeroSlider';
import ProductCard from '../components/common/ProductCard';
import { api } from '../services/api';
import './HomePage.css';

const PILLAR_ICONS = {
  residential: HomeIcon,
  commercial: Building2,
  arbor: Trees,
  irrigation: Droplets,
  landscape: Sprout,
};

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [services, setServices] = useState([]);
  const [pillars, setPillars] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      api.getProducts({ featured: 'true' }),
      api.getServices(),
      api.getBlogs(),
    ])
      .then(([prodRes, svcRes, blogRes]) => {
        if (!mounted) return;
        setFeaturedProducts(prodRes.data || []);
        setServices(svcRes.data || []);
        setPillars(svcRes.managementPillars || []);
        setBlogs((blogRes.data || []).slice(0, 3));
      })
      .catch(() => {})
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="home-page">
      <HeroSlider />

      {/* Section 1: Garden Services */}
      <section className="section">
        <div className="container split-layout">
          <div className="split-content">
            <span className="section-eyebrow">
              <Leaf size={14} /> Garden Services
            </span>
            <h2 className="section-title">Garden Services</h2>
            <p className="lead-text">
              Garden Services provides full &amp; comprehensive services in
              irrigation, landscape, maintenance and professional tree care
              management.
            </p>
            <p className="body-text">
              Garden services encompass a wide range of professional support for
              maintaining, designing, and enhancing outdoor spaces. These
              services typically include lawn care, landscaping, tree and shrub
              maintenance, irrigation system installation, seasonal clean-ups,
              and pest control. Whether for residential homes, commercial
              properties, or public spaces, garden services help keep green
              areas healthy, visually appealing, and environmentally
              sustainable.
            </p>
            <div className="service-quick-tags">
              {services.slice(0, 6).map((svc) => (
                <Link
                  key={svc.slug}
                  to={`/services/${svc.slug}`}
                  className="service-chip"
                >
                  {svc.shortTitle}
                </Link>
              ))}
            </div>
            <Link to="/services" className="btn btn-primary">
              Explore All Services <ArrowRight size={17} />
            </Link>
          </div>

          <div className="split-gallery">
            <img
              src="/images/garden-service-1.jpg"
              alt="Lush lawn and garden landscaping by Green Global Landscape"
              className="gallery-main"
            />
            <img
              src="/images/garden-service-2.jpg"
              alt="Outdoor tropical planting and walkway design"
              className="gallery-secondary"
            />
          </div>
        </div>
      </section>

      {/* Section 2: Landscaping — What is landscaping */}
      <section className="section section-surface">
        <div className="container split-layout split-reverse">
          <div className="landscape-visual">
            <img
              src="/images/landscape-feature.jpg"
              alt="Landscape at Green Global"
            />
            <div className="landscape-badge-card">
              <strong>Landscape at Green Global</strong>
              <span>Custom Rooftop, Villa &amp; Commercial Creations</span>
            </div>
          </div>

          <div className="split-content">
            <span className="section-eyebrow">LandScaping</span>
            <h2 className="section-title">What is landscaping</h2>
            <p className="body-text">
              Landscaping refers to the practice of modifying and improving the
              outdoor environment, typically around homes, buildings, parks, or
              other areas, to enhance their aesthetic appeal, functionality, and
              overall value. It involves designing, planning, installing, and
              maintaining various elements such as plants, trees, shrubs, grass,
              hardscape features, water features, and other decorative elements
              to create visually pleasing and functional outdoor spaces.
            </p>
            <div className="landscape-highlights">
              <div>
                <strong>2021</strong>
                <span>Established</span>
              </div>
              <div>
                <strong>9+</strong>
                <span>Specialized Services</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Tailored Green Design</span>
              </div>
            </div>
            <Link to="/garden-projects" className="btn btn-outline">
              See Landscape Projects <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 3: Shop Our Products — Most Popular Products */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">SHOP OUR PRODUCTS</span>
              <h2 className="section-title">Most Popular Products</h2>
              <p className="section-subtitle">
                Curated glazed planters, vertical garden kits, and smart
                irrigation essentials directly from Green Global Landscape.
              </p>
            </div>
            <Link to="/products" className="btn btn-outline">
              View All Products <ArrowRight size={17} />
            </Link>
          </div>

          {loading ? (
            <div className="grid-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="skeleton-card" />
              ))}
            </div>
          ) : (
            <div className="grid-3">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Section 4: We are available for Garden Services (5 Core Pillars) */}
      <section className="section section-surface">
        <div className="container">
          <div className="pillars-header">
            <span className="section-eyebrow">Garden Services</span>
            <h2 className="section-title">
              We are available for Garden Services
            </h2>
            <p className="section-subtitle">
              Green Global Landscape, established in 2021, is dedicated to
              delivering the highest quality professional design, landscaping,
              and installation services for rooftop and outdoor environments.
              With a team rich in experience and creativity, we bring innovative
              solutions to every terrace gardening and landscape development
              project.
            </p>
          </div>

          <div className="pillars-grid">
            {pillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id] || Leaf;
              return (
                <div key={pillar.id} className="pillar-card">
                  <div className="pillar-icon">
                    <Icon size={24} />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: Local SEO Blog Guides (Karmelaram & Sarjapur Road, Bangalore) */}
      {blogs.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header-row">
              <div>
                <span className="section-eyebrow">
                  <MapPin size={14} /> Karmelaram &bull; Sarjapur Road &bull; Bangalore
                </span>
                <h2 className="section-title">Latest Landscaping Guides</h2>
                <p className="section-subtitle">
                  Practical terrace gardening, vertical living wall, drip
                  irrigation, and villa landscaping tips for Bangalore homeowners.
                </p>
              </div>
              <Link to="/blog" className="btn btn-outline">
                Read All Guides <ArrowRight size={17} />
              </Link>
            </div>

            <div className="grid-3">
              {blogs.map((post) => (
                <article key={post.id} className="service-card">
                  <Link to={`/blog/${post.slug}`} className="service-card-img">
                    <img src={post.image} alt={post.title} loading="lazy" />
                    <span className="product-category-pill">
                      {post.category}
                    </span>
                  </Link>
                  <div className="service-card-body">
                    <div className="project-meta">
                      <span>
                        <MapPin size={14} /> {post.locationTag}
                      </span>
                    </div>
                    <Link to={`/blog/${post.slug}`}>
                      <h3>{post.title}</h3>
                    </Link>
                    <p>{post.excerpt}</p>
                    <Link to={`/blog/${post.slug}`} className="text-link">
                      Read Guide <ArrowRight size={15} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 6: Consultation CTA */}
      <section className="cta-band">
        <div className="container cta-band-inner">
          <div>
            <h2>Ready to Transform Your Outdoor or Terrace Space?</h2>
            <p>
              Speak with our Chennai landscaping experts for a free site visit
              and personalized garden proposal.
            </p>
          </div>
          <div className="cta-band-actions">
            <Link to="/contact" className="btn btn-light">
              Book Free Consultation <ArrowRight size={17} />
            </Link>
            <a href="tel:+917603892417" className="btn btn-warm">
              <Phone size={16} /> +91 7603892417
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
