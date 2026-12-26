import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShoppingCart, Star } from 'lucide-react';
import { api, formatINR } from '../services/api';
import { useCart } from '../context/CartContext';
import { openWhatsAppProductOrder } from '../utils/whatsapp';
import './Pages.css';

export default function ProductDetailPage() {
  const { idOrSlug } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    api
      .getProduct(idOrSlug)
      .then((res) => setProduct(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [idOrSlug]);

  if (loading) {
    return (
      <section className="section">
        <div className="container">Loading product details...</div>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="section">
        <div className="container empty-state">
          <h2>Product Not Found</h2>
          <p>{error || 'This product could not be found.'}</p>
          <Link to="/products" className="btn btn-primary">
            Back to Products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <Link to="/products" className="back-link">
          <ArrowLeft size={16} /> Back to Products
        </Link>

        <div className="detail-grid">
          <div className="detail-image-box">
            <img
              src={product.image}
              alt={`${product.name} — ${product.variant}`}
              onError={(e) => {
                e.currentTarget.src = '/images/product-glaze.jpg';
              }}
            />
          </div>

          <div className="detail-info">
            <span className="badge">{product.category}</span>
            <h1>{product.name}</h1>
            <p className="detail-variant">{product.variant}</p>

            <div className="detail-rating-row">
              <span className="product-rating">
                <Star size={16} fill="currentColor" /> {product.rating} / 5.0
              </span>
              <span className="in-stock-tag">
                <CheckCircle2 size={15} /> In Stock &amp; Ready to Dispatch
              </span>
            </div>

            <div className="detail-price">
              {product.price > 0 ? formatINR(product.price) : 'Price on Request'}
            </div>
            <p className="body-text" style={{ whiteSpace: 'pre-line' }}>
              {product.description}
            </p>

            {product.price > 0 ? (
              <div className="detail-actions">
                <div className="qty-stepper">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  >
                    −
                  </button>
                  <span>{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    addToCart(product, quantity);
                    openWhatsAppProductOrder(product, quantity);
                  }}
                >
                  <ShoppingCart size={18} /> Add to Cart
                </button>
              </div>
            ) : (
              <div className="detail-actions">
                <Link
                  to={`/contact?service=${encodeURIComponent(product.name)}`}
                  className="btn btn-primary"
                >
                  Request Price Quote
                </Link>
              </div>
            )}

            {product.specs && Object.keys(product.specs).length > 0 && (
              <div className="specs-box">
                <h3>Specifications</h3>
                <dl>
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div key={key} className="spec-row">
                      <dt>{key}</dt>
                      <dd>{val}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
