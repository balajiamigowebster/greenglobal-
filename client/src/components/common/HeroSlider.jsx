import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import './HeroSlider.css';

const SLIDES = [
  {
    image: '/images/hero-banner.jpg',
    eyebrow: 'Green Global Landscape • Est. 2021',
    title: 'Transforming Outdoor Spaces Into Lush, Sustainable Gardens',
    description:
      'Complete garden solutions, rooftop terrace gardens, vertical living walls, drip irrigation, and professional landscape management tailored for residential and commercial spaces.',
    primaryCta: { label: 'Explore Services', to: '/services' },
    secondaryCta: { label: 'Shop Our Products', to: '/products' },
  },
  {
    image: '/images/landscape-feature.jpg',
    eyebrow: 'Bespoke Rooftop & Outdoor Design',
    title: 'Terrace Gardens, Lawn Works & Resort-Style Landscaping',
    description:
      'From architectural concept to turnkey installation and ongoing arbor care, our creative landscape team crafts serene outdoor sanctuaries built to thrive year-round.',
    primaryCta: { label: 'View Garden Projects', to: '/garden-projects' },
    secondaryCta: { label: 'Request Free Consultation', to: '/contact' },
  },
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

      <div className="container hero-content">
        <span className="hero-eyebrow">
          <Sparkles size={15} /> {slide.eyebrow}
        </span>
        <h1>{slide.title}</h1>
        <p>{slide.description}</p>
        <div className="hero-cta-group">
          <Link to={slide.primaryCta.to} className="btn btn-primary">
            {slide.primaryCta.label} <ArrowRight size={17} />
          </Link>
          <Link to={slide.secondaryCta.to} className="btn btn-light">
            {slide.secondaryCta.label}
          </Link>
        </div>
      </div>

      <div className="hero-controls">
        <button
          type="button"
          className="hero-arrow"
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft size={20} />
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
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}
