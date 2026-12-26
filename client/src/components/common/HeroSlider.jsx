import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Sparkles,
} from 'lucide-react';
import './HeroSlider.css';

const SLIDES = [
  {
    image: '/images/hero-terrace.jpg',
    eyebrow: 'Bespoke Landscape Architecture • Est. 2021',
    title: 'Crafting Lush, Living Sanctuaries For Modern Homes',
    description:
      'Turnkey terrace gardens, architectural vertical walls, smart drip irrigation, hydroponics, and 470+ designer planters — serving Karmelaram, Sarjapur Road, Bangalore & Chennai.',
    primaryCta: { label: 'Explore Services', to: '/services' },
    secondaryCta: { label: 'Shop 472+ Products', to: '/products' },
  },
  {
    image: '/images/garden-service-1.jpg',
    eyebrow: 'Terrace Gardens • Villa Lawns • Poolside Decks',
    title: 'Timeless Outdoor Spaces Designed To Thrive Year-Round',
    description:
      'From 3D concept design and lightweight rooftop waterproofing to precision irrigation and monthly garden AMC, our specialists bring nature effortlessly to your doorstep.',
    primaryCta: { label: 'View Garden Projects', to: '/garden-projects' },
    secondaryCta: { label: 'Book Free Site Visit', to: '/contact' },
  },
];

const HERO_STATS = [
  { value: '2021', label: 'Established' },
  { value: '472+', label: 'Curated Products' },
  { value: '9+', label: 'Turnkey Services' },
  { value: 'BLR & CHN', label: 'Service Corridors' },
];

export default function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const nextSlide = () => setActive((prev) => (prev + 1) % SLIDES.length);

  const slide = SLIDES[active];

  return (
    <section className="hero-slider">
      {SLIDES.map((s, idx) => (
        <div
          key={s.title}
          className={`hero-slide-bg ${idx === active ? 'active' : ''}`}
          style={{ backgroundImage: `url(${s.image})` }}
          aria-hidden={idx !== active}
        />
      ))}
      <div className="hero-overlay" />

      <div className="container hero-layout">
        <div className="hero-content">
          <span className="hero-eyebrow">
            <Sparkles size={14} /> {slide.eyebrow}
          </span>
          <h1>{slide.title}</h1>
          <p>{slide.description}</p>
          <div className="hero-cta-group">
            <Link to={slide.primaryCta.to} className="btn btn-primary hero-primary-btn">
              {slide.primaryCta.label} <ArrowRight size={17} />
            </Link>
            <Link to={slide.secondaryCta.to} className="btn btn-glass">
              {slide.secondaryCta.label}
            </Link>
          </div>
          <div className="hero-location-pill">
            <MapPin size={14} /> Serving Karmelaram, Sarjapur Road, Bangalore &amp; Chennai
          </div>
        </div>

        <div className="hero-bottom-bar">
          <div className="hero-stats-strip">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="hero-stat-item">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="hero-controls">
            <button
              type="button"
              className="hero-arrow"
              onClick={prevSlide}
              aria-label="Previous slide"
            >
              <ChevronLeft size={19} />
            </button>
            <div className="hero-dots">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.title}
                  type="button"
                  className={`hero-dot ${idx === active ? 'active' : ''}`}
                  onClick={() => setActive(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              className="hero-arrow"
              onClick={nextSlide}
              aria-label="Next slide"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
