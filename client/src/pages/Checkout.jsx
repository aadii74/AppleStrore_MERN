import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import TopBar from '../components/TopBar';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import usePageTitle from '../hooks/usePageTitle';
import { formatMoney } from '../utils';
import '../styles/checkout.css';

export default function Checkout() {
  usePageTitle('Checkout - Apple Store');
  const { user } = useAuth();
  const { cart, subtotal, tax, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    pincode: '',
    cod: false
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user) return;
    setForm((previous) => ({
      ...previous,
      fullName: previous.fullName || user.fullName || '',
      email: previous.email || user.email || '',
      phone: previous.phone || user.mobileNumber || '',
      address: previous.address || user.shippingAddress || '',
      pincode: previous.pincode || user.pincode || ''
    }));
  }, [user]);

  const updateField = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (cart.length === 0) {
      setError('Your cart is empty. Please add a product before checkout.');
      return;
    }

    setSubmitting(true);

    try {
      const { data } = await api.post('/orders', {
        items: cart.map((item) => ({
          productId: item.productId,
          quantity: item.quantity
        })),
        shipping: {
          fullName: form.fullName,
          email: form.email,
          phone: form.phone,
          address: form.address,
          pincode: form.pincode,
          paymentMethod: 'COD'
        }
      });

      clearCart();
      navigate('/order-success', { state: { order: data.order } });
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          'Unable to place the order right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <TopBar />
      <SiteHeader />

      <main className="checkout-container">
        <div className="checkout-content">
          <div className="checkout-form">
            <h2>Shipping Information</h2>
            <form id="shippingForm" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="fullName">Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={form.fullName}
                  onChange={updateField}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={updateField}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={form.phone}
                  onChange={updateField}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="address">Street Address</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={form.address}
                  onChange={updateField}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="zip">ZIP Code</label>
                  <input
                    type="text"
                    id="zip"
                    name="pincode"
                    value={form.pincode}
                    onChange={updateField}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <input
                  type="checkbox"
                  id="saveAddress"
                  name="cod"
                  checked={form.cod}
                  onChange={updateField}
                />
                <label htmlFor="saveAddress">Cash On Delivery</label>
              </div>
              {error && <p className="form-error">{error}</p>}
              <button type="submit" className="checkout-btn" disabled={submitting}>
                {submitting ? 'Placing order...' : 'Final Submit'}
              </button>
            </form>
          </div>

          <div className="order-summary">
            <h2>Order Summary</h2>
            <div className="summary-items" id="summaryItems">
              {cart.length === 0 ? (
                <p>Your cart is empty</p>
              ) : (
                cart.map((item) => (
                  <div className="summary-item" key={item.productId}>
                    <img src={item.image} alt={item.name} />
                    <div className="item-details">
                      <h4>{item.name}</h4>
                      <p>Qty: {item.quantity}</p>
                    </div>
                    <div className="item-price">
                      {formatMoney(item.price * item.quantity)}
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="summary-totals">
              <div className="summary-row">
                <span>Subtotal</span>
                <span id="subtotal">{formatMoney(subtotal)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>FREE</span>
              </div>
              <div className="summary-row">
                <span>Tax</span>
                <span id="tax">{formatMoney(tax)}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span id="total">{formatMoney(total)}</span>
              </div>
            </div>
            <div className="secure-checkout">
              <i className="fas fa-lock"></i>
              <span>Secure Checkout</span>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
