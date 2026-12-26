import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Droplets,
  Flower2,
  Home as HomeIcon,
  Layers,
  Leaf,
  MapPin,
  MessageCircle,
  Phone,
  Sprout,
  Trees,
} from 'lucide-react';
import HeroSlider from '../components/common/HeroSlider';
import ProductCard from '../components/common/ProductCard';
import { api } from '../services/api';
import { getWhatsAppUrl } from '../utils/whatsapp';
import './HomePage.css';

const PILLAR_ICONS = {
  residential: HomeIcon,
  commercial: Building2,
  arbor: Trees,
  irrigation: Droplets,
  landscape: Sprout,
};

const QUICK_SPECIALTIES = [
  {
    title: 'Terrace Garden',
    subtitle: 'Waterproofed rooftops',
    to: '/services/terrace-garden',
    icon: HomeIcon,
  },
  {
    title: 'Vertical Garden',
    subtitle: 'Modular living walls',
    to: '/services/vertical-garden',
    icon: Layers,
  },
  {
    title: 'Drip Irrigation',
    subtitle: 'Smart 70% water savings',
    to: '/services/drip-irrigation',
    icon: Droplets,
  },
  {
    title: 'Hydroponics',
    subtitle: 'Soil-free home greens',
    to: '/services/hydroponics',
    icon: Sprout,
  },
  {
    title: 'Lawn & Turf',
    subtitle: 'Mexican & Korean grass',
    to: '/services/lawn-work',
    icon: Trees,
  },
  {
    title: 'Designer Planters',
    subtitle: '472+ FRP & GRC pots',
    to: '/products',
    icon: Flower2,
  },
];

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [services, setServices] = useState([]);
  const [pillars, setPillars] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      api.getProducts({ featured: 'true', limit: 6 }),
      api.getServices(),
      api.getBlogs(),
    ])
      .then(([prodRes, svcRes, blogRes]) => {
        if (!mounted) return;
        setFeaturedProducts((prodRes.data || []).slice(0, 6));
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

  const whatsappUrl = getWhatsAppUrl(
    'Hello Green Global Landscape! I would like to book a free landscaping consultation.'
  );

  return (
    <div className="home-page">
      <HeroSlider />

      {/* Specialty Quick-Access Ribbon */}
      <section className="specialty-ribbon">
        <div className="container">
          <div className="specialty-grid">
            {QUICK_SPECIALTIES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  to={item.to}
                  className={`specialty-tile reveal delay-${(idx % 6) + 1}`}
                >
                  <span className="specialty-icon">
                    <Icon size={20} />
                  </span>
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.subtitle}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 1: Garden Services (Asymmetric Collage) */}
      <section className="section">
        <div className="container split-layout">
          <div className="split-content">
            <span className="section-eyebrow">
              <Leaf size={14} /> Garden Services
            </span>
            <h2 className="section-title">
              Crafted Outdoor Living &amp; Botanical Care
            </h2>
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
              and pest control — keeping green areas healthy, visually
              appealing, and environmentally sustainable.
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

          <div className="editorial-collage reveal reveal-right">
            <div className="collage-primary">
              <img
                src="/images/garden-service-1.jpg"
                alt="Lush lawn and garden landscaping by Green Global Landscape"
              />
            </div>
            <div className="collage-accent">
              <img
                src="/images/garden-service-2.jpg"
                alt="Outdoor tropical planting and walkway design"
              />
            </div>
            <div className="collage-seal float-slow">
              <strong>Est. 2021</strong>
              <span>Turnkey Garden Specialists</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Dark Architectural Feature — What is Landscaping */}
      <section className="section dark-feature-band">
        <div className="container split-layout">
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
            <span className="section-eyebrow">LandScaping Philosophy</span>
            <h2 className="section-title dark-title">What is Landscaping</h2>
            <p className="dark-body-text">
              Landscaping refers to the practice of modifying and improving the
              outdoor environment, typically around homes, buildings, parks, or
              other areas, to enhance their aesthetic appeal, functionality, and
              overall value. It involves designing, planning, installing, and
              maintaining plants, trees, shrubs, grass, hardscape features, and
              water elements to create serene, living outdoor spaces.
            </p>
            <div className="dark-metrics-row">
              <div>
                <strong>2021</strong>
                <span>Established</span>
              </div>
              <div>
                <strong>9+</strong>
                <span>Core Services</span>
              </div>
              <div>
                <strong>472+</strong>
                <span>Garden Products</span>
              </div>
            </div>
            <Link to="/garden-projects" className="btn hero-primary-btn">
              View Our Portfolio <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 3: Shop Our Products */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Shop Our Collection</span>
              <h2 className="section-title">Most Popular Products</h2>
              <p className="section-subtitle">
                Signature Glaze &amp; designer FRP planters, drip irrigation
                fittings, and hydroponic systems — order directly via WhatsApp.
              </p>
            </div>
            <Link to="/products" className="btn btn-outline">
              Browse All 472 Products <ArrowRight size={17} />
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

      {/* Section 4: 5 Architectural Pillars */}
      <section className="section section-surface">
        <div className="container">
          <div className="pillars-header">
            <span className="section-eyebrow">Garden Services</span>
            <h2 className="section-title">
              We Are Available for Garden Services
            </h2>
            <p className="section-subtitle">
              Green Global Landscape, established in 2021, is dedicated to
              delivering the highest quality professional design, landscaping,
              and installation services for rooftop and outdoor environments.
            </p>
          </div>

          <div className="pillars-grid">
            {pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[pillar.id] || Leaf;
              return (
                <div
                  key={pillar.id}
                  className={`pillar-card reveal delay-${(index % 5) + 1}`}
                >
                  <div className="pillar-top-row">
                    <div className="pillar-icon">
                      <Icon size={22} />
                    </div>
                    <span className="pillar-index">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: Local SEO Blog Guides */}
      {blogs.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header-row">
              <div>
                <span className="section-eyebrow">
                  <MapPin size={14} /> Karmelaram &bull; Sarjapur Road &bull;
                  Bangalore
                </span>
                <h2 className="section-title">Latest Landscaping Guides</h2>
                <p className="section-subtitle">
                  Practical terrace gardening, vertical living wall, drip
                  irrigation, and villa landscaping tips for Bangalore
                  homeowners.
                </p>
              </div>
              <Link to="/blog" className="btn btn-outline">
                Read All Guides <ArrowRight size={17} />
              </Link>
            </div>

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
            <span className="section-eyebrow" style={{ color: '#f4d896' }}>
              Start Your Project
            </span>
            <h2>Ready to Transform Your Outdoor or Terrace Space?</h2>
            <p>
              Speak with our Karmelaram, Sarjapur Road &amp; Chennai landscaping
              experts for a free site visit and tailored garden proposal.
            </p>
          </div>
          <div className="cta-band-actions">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={17} /> Chat on WhatsApp
            </a>
            <a href="tel:+917603892417" className="btn btn-light">
              <Phone size={16} /> +91 7603892417
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
