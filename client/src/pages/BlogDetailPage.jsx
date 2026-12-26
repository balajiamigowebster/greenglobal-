import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, MapPin, MessageCircle } from 'lucide-react';
import { api } from '../services/api';
import { getWhatsAppUrl } from '../utils/whatsapp';
import './Pages.css';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .getBlog(slug)
      .then((res) => {
        setBlog(res.data);
        setRelated(res.related || []);
      })
      .catch(() => setBlog(null))
      .finally(() => setLoading(false));
  }, [slug]);

  useEffect(() => {
    if (!blog) return;
    document.title = blog.metaTitle || `${blog.title} | Green Global Landscape`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && blog.metaDescription) {
      metaDesc.setAttribute('content', blog.metaDescription);
    }
  }, [blog]);

  if (loading) {
    return (
      <section className="section">
        <div className="container">Loading article...</div>
      </section>
    );
  }

  if (!blog) {
    return (
      <section className="section">
        <div className="container empty-state">
          <h2>Article Not Found</h2>
          <Link to="/blog" className="btn btn-primary">
            Back to Blog
          </Link>
        </div>
      </section>
    );
  }

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: blog.title,
    description: blog.metaDescription,
    datePublished: blog.publishedAt,
    author: {
      '@type': 'Organization',
      name: 'Green Global Landscape',
    },
    about: blog.areasCovered,
  };

  const whatsappConsultUrl = getWhatsAppUrl(
    `Hello Green Global Landscape! I just read "${blog.title}" and would like to book a free landscaping site visit in ${blog.locationTag}.`
  );

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <section className="page-hero">
        <div className="container">
          <span className="badge" style={{ marginBottom: 14 }}>
            {blog.category} &bull; {blog.locationTag}
          </span>
          <h1>{blog.title}</h1>
          <div className="blog-hero-meta">
            <span>
              <MapPin size={15} /> {blog.locationTag}
            </span>
            <span>
              <Calendar size={15} /> {blog.publishedAt}
            </span>
            <span>
              <Clock size={15} /> {blog.readTime}
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container blog-article-container">
          <Link to="/blog" className="back-link">
            <ArrowLeft size={16} /> Back to All Guides
          </Link>

          <div className="blog-cover-image">
            <img src={blog.image} alt={blog.title} />
          </div>

          <p className="blog-lead">{blog.excerpt}</p>

          <div className="blog-body">
            {blog.sections.map((sec) => (
              <div key={sec.heading} className="blog-section-block">
                <h2>{sec.heading}</h2>
                <p>{sec.body}</p>
              </div>
            ))}
          </div>

          <div className="seo-areas-box">
            <h3>Areas Covered</h3>
            <div className="seo-area-tags">
              {blog.areasCovered.map((area) => (
                <span key={area} className="seo-area-chip">
                  <MapPin size={13} /> {area}, Bangalore
                </span>
              ))}
            </div>
          </div>

          <div className="blog-cta-box">
            <div>
              <h3>Need {blog.category} Services in {blog.locationTag}?</h3>
              <p>
                Book a free on-site consultation with Green Global Landscape
                experts across Karmelaram, Sarjapur Road, and Bangalore.
              </p>
            </div>
            <a
              href={whatsappConsultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={18} /> Book Free Site Visit on WhatsApp
            </a>
          </div>

          {related.length > 0 && (
            <div className="related-blogs">
              <h3>More Bangalore Landscaping Guides</h3>
              <div className="grid-3">
                {related.map((post) => (
                  <article key={post.id} className="service-card">
                    <Link to={`/blog/${post.slug}`} className="service-card-img">
                      <img src={post.image} alt={post.title} loading="lazy" />
                      <span className="product-category-pill">
                        {post.category}
                      </span>
                    </Link>
                    <div className="service-card-body">
                      <Link to={`/blog/${post.slug}`}>
                        <h3>{post.title}</h3>
                      </Link>
                      <p>{post.excerpt}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
