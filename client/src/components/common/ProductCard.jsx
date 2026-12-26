import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatINR } from '../../services/api';
import { openWhatsAppProductOrder } from '../../utils/whatsapp';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, 1);
    openWhatsAppProductOrder(product, 1);
  };

  return (
    <article className="product-card reveal reveal-scale">
      <Link to={`/products/${product.slug}`} className="product-card-media">
        <img
          src={product.image}
          alt={`${product.name} — ${product.variant}`}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = '/images/product-glaze.jpg';
          }}
        />
        <span className="product-shimmer" aria-hidden="true" />
        <span className="product-category-pill">{product.category}</span>
      </Link>

      <div className="product-card-body">
        <div className="product-meta-row">
          <span className="product-rating">
            <Star size={14} fill="currentColor" /> {product.rating || 4.8}
          </span>
          <span className="product-stock">
            {product.inStock === false ? 'Out of Stock' : 'In Stock'}
          </span>
        </div>

        <Link to={`/products/${product.slug}`}>
          <h3>{product.name}</h3>
          <p className="product-variant">{product.variant}</p>
        </Link>

        <div className="product-card-footer">
          <span className="product-price">
            {product.price > 0 ? formatINR(product.price) : 'Price on Request'}
          </span>
          {product.price > 0 ? (
            <button
              type="button"
              className="btn btn-primary product-atc-btn"
              onClick={handleAddToCart}
            >
              <ShoppingCart size={16} /> Add to Cart
            </button>
          ) : (
            <Link
              to={`/contact?service=${encodeURIComponent(product.name)}`}
              className="btn btn-outline product-atc-btn"
            >
              Enquire
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
