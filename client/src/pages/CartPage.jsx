import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../services/api';
import { openWhatsAppCartOrder } from '../utils/whatsapp';
import './Pages.css';

export default function CartPage() {
  const { items, summary, updateQuantity, removeFromCart } = useCart();

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <h1>Your Cart</h1>
          <p>Review your selected planters, garden kits, and irrigation gear.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {items.length === 0 ? (
            <div className="empty-state">
              <ShoppingBag size={42} color="var(--color-primary)" />
              <h3>Your cart is currently empty</h3>
              <p>
                Browse our Glaze ceramic planters and landscaping products to
                get started.
              </p>
              <Link to="/products" className="btn btn-primary">
                Shop Products
              </Link>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-items-list">
                {items.map((item) => (
                  <div key={item.id} className="cart-item-row">
                    <img src={item.image} alt={item.name} />
                    <div className="cart-item-info">
                      <Link to={`/products/${item.slug}`}>
                        <h3>{item.name}</h3>
                      </Link>
                      <p>{item.variant}</p>
                      <span className="cart-unit-price">
                        {formatINR(item.price)}
                      </span>
                    </div>

                    <div className="qty-stepper">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>

                    <div className="cart-line-total">
                      {formatINR(item.price * item.quantity)}
                    </div>

                    <button
                      type="button"
                      className="icon-danger-btn"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>

              <aside className="summary-card">
                <h3>Order Summary</h3>
                <div className="summary-row">
                  <span>Subtotal ({summary.itemCount} items)</span>
                  <strong>{formatINR(summary.subtotal)}</strong>
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <strong>
                    {summary.shipping === 0
                      ? 'FREE'
                      : formatINR(summary.shipping)}
                  </strong>
                </div>
                <p className="shipping-hint">
                  Free shipping on orders above ₹5,000.
                </p>
                <div className="summary-total">
                  <span>Total</span>
                  <strong>{formatINR(summary.total)}</strong>
                </div>
                <button
                  type="button"
                  className="btn btn-whatsapp"
                  style={{ width: '100%', marginBottom: 10 }}
                  onClick={() => openWhatsAppCartOrder(items, summary)}
                >
                  <MessageCircle size={17} /> Order via WhatsApp
                </button>
                <Link
                  to="/checkout"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                >
                  Proceed to Checkout <ArrowRight size={17} />
                </Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
