import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import useBootstrap from '../hooks/useBootstrap';
import usePageTitle from '../hooks/usePageTitle';
import { formatINR, formatMoney } from '../utils';

const statusClasses = {
  Placed: 'text-bg-primary',
  Processing: 'text-bg-warning',
  Shipped: 'text-bg-info',
  Delivered: 'text-bg-success',
  Cancelled: 'text-bg-danger'
};

export default function Dashboard() {
  usePageTitle('Dashboard');
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useBootstrap();

  useEffect(() => {
    let active = true;

    api
      .get('/orders/mine')
      .then(({ data }) => {
        if (active) setOrders(data);
      })
      .catch((requestError) => {
        if (!active) return;
        if (requestError.response?.status === 401) {
          logout();
          navigate('/login');
        } else {
          setError('Unable to load your orders right now.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [logout, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const downloadBill = (order) => {
    let billText = `Apple Store - Bill Details\n\n`;
    billText += `Order: ${order.orderNumber}\n`;
    billText += `Date: ${new Date(order.createdAt).toLocaleString('en-IN')}\n\n`;

    order.items.forEach((item, index) => {
      billText += `${index + 1}. ${item.name} - ${formatINR(item.price)} x ${item.quantity} = ${formatINR(
        item.price * item.quantity
      )}\n`;
    });

    billText += `\nSubtotal: ${formatMoney(order.subtotal)}`;
    billText += `\nTax (18%): ${formatMoney(order.tax)}`;
    billText += `\nTotal: ${formatMoney(order.total)}`;

    const blob = new Blob([billText], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `bill-${order.orderNumber}.txt`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="dashboard-container container mt-4">
      <div className="card mb-4">
        <div className="card-body">
          <h2 className="card-title">Welcome, {user.fullName}!</h2>
          <p className="card-text">Email: {user.email}</p>
          <button type="button" className="btn btn-danger" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h3 className="card-title h4">My Orders</h3>
          {loading && <p className="mt-3">Loading your orders...</p>}
          {error && <div className="alert alert-danger mt-3">{error}</div>}
          {!loading && !error && orders.length === 0 && (
            <p className="mt-3">You have not placed any orders yet.</p>
          )}
          {!loading && orders.length > 0 && (
            <div className="table-responsive mt-3">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Order</th>
                    <th>Date</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order._id}>
                      <td>{order.orderNumber}</td>
                      <td>{new Date(order.createdAt).toLocaleDateString('en-IN')}</td>
                      <td>
                        {order.items.reduce((sum, item) => sum + item.quantity, 0)}
                      </td>
                      <td>{formatMoney(order.total)}</td>
                      <td>
                        <span className={`badge ${statusClasses[order.status] || 'text-bg-secondary'}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => downloadBill(order)}
                        >
                          Download Bill
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
