import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { api, formatINR } from '../services/api';
import { openWhatsAppCartOrder } from '../utils/whatsapp';
import './Pages.css';

export default function CheckoutPage() {
  const { items, summary, clearCart } = useCart();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: 'Chennai',
    pincode: '',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const res = await api.createOrder({
        customer: {
          fullName: form.fullName,
          email: form.email,
          phone: form.phone,
          address: form.address,
          city: form.city,
          pincode: form.pincode,
        },
        notes: form.notes,
        items: items.map((i) => ({ productId: i.id, quantity: i.quantity })),
      });
      openWhatsAppCartOrder(items, summary, res.data);
      setConfirmedOrder(res.data);
      clearCart();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <section className="section">
        <div className="container">
          <div className="confirmation-card">
            <CheckCircle2 size={52} color="var(--color-primary)" />
            <h2>Order Confirmed!</h2>
            <p>
              Thank you, <strong>{confirmedOrder.customer.fullName}</strong>.
              Your order reference is <strong>{confirmedOrder.orderId}</strong>.
            </p>
            <p className="body-text">
              Total Payable:{' '}
              <strong>{formatINR(confirmedOrder.pricing.total)}</strong>. Our
              team will call you on {confirmedOrder.customer.phone} to coordinate
              delivery.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
              <button
                type="button"
                className="btn btn-whatsapp"
                onClick={() =>
                  openWhatsAppCartOrder(
                    confirmedOrder.items.map((i) => ({
                      ...i,
                      price: i.unitPrice,
                    })),
                    confirmedOrder.pricing,
                    confirmedOrder
                  )
                }
              >
                <MessageCircle size={17} /> Send on WhatsApp
              </button>
              <Link to="/products" className="btn btn-primary">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <h1>Checkout</h1>
          <p>Complete your delivery details to place your order.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {items.length === 0 ? (
            <div className="empty-state">
              <h3>Your cart is empty</h3>
              <Link to="/products" className="btn btn-primary">
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="cart-layout">
              <form className="form-card" onSubmit={handleSubmit}>
                <h3>Delivery Information</h3>
                {error && <div className="alert-error">{error}</div>}

                <div className="form-grid-2">
                  <div className="form-field">
                    <label htmlFor="fullName">Full Name *</label>
                    <input
                      id="fullName"
                      name="fullName"
                      required
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      id="phone"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="address">Delivery Address *</label>
                  <textarea
                    id="address"
                    name="address"
                    rows="3"
                    required
                    value={form.address}
                    onChange={handleChange}
                    placeholder="House/Flat no, Street, Locality"
                  />
                </div>

                <div className="form-grid-2">
                  <div className="form-field">
                    <label htmlFor="city">City</label>
                    <input
                      id="city"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="pincode">Pincode</label>
                    <input
                      id="pincode"
                      name="pincode"
                      value={form.pincode}
                      onChange={handleChange}
                      placeholder="600067"
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="notes">Order Notes (Optional)</label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows="2"
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Preferred delivery window or planting instructions"
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting}
                >
                  {submitting
                    ? 'Placing Order...'
                    : `Place Order (${formatINR(summary.total)})`}
                </button>
              </form>

              <aside className="summary-card">
                <h3>Items ({summary.itemCount})</h3>
                <div className="checkout-mini-list">
                  {items.map((item) => (
                    <div key={item.id} className="summary-row">
                      <span>
                        {item.name} ({item.variant.split(' ')[0]}) ×{' '}
                        {item.quantity}
                      </span>
                      <strong>{formatINR(item.price * item.quantity)}</strong>
                    </div>
                  ))}
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <strong>
                    {summary.shipping === 0
                      ? 'FREE'
                      : formatINR(summary.shipping)}
                  </strong>
                </div>
                <div className="summary-total">
                  <span>Total</span>
                  <strong>{formatINR(summary.total)}</strong>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
