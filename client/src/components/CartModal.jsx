import { useCart } from '../context/CartContext';
import { formatINR, formatMoney } from '../utils';

export default function CartModal({ open, onClose }) {
  const { cart, removeItem, total } = useCart();

  if (!open) return null;

  const handleCheckout = () => {
    window.open('/checkout', '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.7)',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="cart-modal"
        style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '10px',
          maxWidth: '600px',
          width: '90%',
          maxHeight: '80vh',
          overflowY: 'auto',
          position: 'relative'
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close cart"
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            background: 'none',
            border: 'none',
            fontSize: '24px',
            cursor: 'pointer'
          }}
        >
          ×
        </button>

        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Your Shopping Cart</h2>

        {cart.length === 0 ? (
          <p style={{ textAlign: 'center' }}>Your cart is empty</p>
        ) : (
          <>
            <div>
              {cart.map((item) => (
                <div
                  key={item.productId}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '15px',
                    paddingBottom: '15px',
                    borderBottom: '1px solid #eee'
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: '80px',
                      height: '80px',
                      objectFit: 'contain',
                      marginRight: '15px'
                    }}
                  />
                  <div style={{ flexGrow: 1 }}>
                    <h3 style={{ margin: '0 0 5px 0' }}>{item.name}</h3>
                    <p style={{ margin: '0 0 5px 0', fontWeight: 'bold' }}>
                      {formatINR(item.price)}
                    </p>
                    <p style={{ margin: 0 }}>Quantity: {item.quantity}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.productId)}
                    style={{
                      marginLeft: '10px',
                      padding: '5px 10px',
                      backgroundColor: '#ff4444',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: '20px',
                paddingTop: '15px',
                borderTop: '2px solid #333',
                textAlign: 'right',
                fontWeight: 'bold'
              }}
            >
              Total: {formatMoney(total)}
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              style={{
                display: 'block',
                width: '100%',
                padding: '10px',
                marginTop: '15px',
                backgroundColor: '#4CAF50',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Proceed to Checkout
            </button>
          </>
        )}
      </div>
    </div>
  );
}
