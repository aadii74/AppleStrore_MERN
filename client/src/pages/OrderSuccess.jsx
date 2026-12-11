import { Link, useLocation } from 'react-router-dom';
import TopBar from '../components/TopBar';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import usePageTitle from '../hooks/usePageTitle';
import { formatMoney } from '../utils';
import '../styles/checkout.css';

export default function OrderSuccess() {
  usePageTitle('Order Confirmed');
  const location = useLocation();
  const order = location.state?.order;

  return (
    <>
      <TopBar />
      <SiteHeader />

      <main className="checkout-container">
        <div className="checkout-content">
          <div className="checkout-form" style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center' }}>
            <i className="fas fa-circle-check order-success-icon"></i>
            <h2>Order placed successfully!</h2>
            {order ? (
              <>
                <p style={{ marginTop: '12px' }}>
                  Your order number is <strong>{order.orderNumber}</strong>.
                </p>
                <p style={{ marginTop: '8px' }}>
                  Total payable on delivery: <strong>{formatMoney(order.total)}</strong>
                </p>
              </>
            ) : (
              <p style={{ marginTop: '12px' }}>
                Thank you for your order. You can view it from your dashboard.
              </p>
            )}
            <p style={{ marginTop: '12px' }}>
              Thank you for shopping with Apple Store. We'll get your order moving shortly.
            </p>
            <Link to="/">
              <button type="button" className="checkout-btn" style={{ marginTop: '24px' }}>
                Continue Shopping
              </button>
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
