import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';

const CartContext = createContext(null);
const CART_KEY = 'cart';
const TAX_RATE = 0.18;

function readStoredCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CART_KEY));
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        item.productId &&
        item.name &&
        Number.isFinite(Number(item.price)) &&
        Number(item.quantity) > 0
    );
  } catch (error) {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(readStoredCart);
  const [feedback, setFeedback] = useState('');
  const feedbackTimer = useRef(null);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    return () => {
      if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
    };
  }, []);

  const notify = useCallback((message) => {
    if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
    setFeedback(message);
    feedbackTimer.current = setTimeout(() => setFeedback(''), 3000);
  }, []);

  const addItem = useCallback(
    (product) => {
      const productId = product._id || product.productId;
      if (!productId) return;

      if (product.inStock === false) {
        notify(`${product.name} is out of stock.`);
        return;
      }

      setCart((previous) => {
        const existing = previous.find((item) => item.productId === productId);
        if (existing) {
          return previous.map((item) =>
            item.productId === productId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        return [
          ...previous,
          {
            productId,
            name: product.name,
            price: Number(product.price),
            image: product.image,
            quantity: 1
          }
        ];
      });

      notify(`${product.name} added to cart!`);
    },
    [notify]
  );

  const removeItem = useCallback((productId) => {
    setCart((previous) => previous.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const { totalItems, subtotal, tax, total } = useMemo(() => {
    const items = cart.reduce((sum, item) => sum + Number(item.quantity), 0);
    const sub = cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
    const taxAmount = sub * TAX_RATE;
    return {
      totalItems: items,
      subtotal: sub,
      tax: taxAmount,
      total: sub + taxAmount
    };
  }, [cart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        clearCart,
        totalItems,
        subtotal,
        tax,
        total,
        feedback
      }}
    >
      {children}
      {feedback && (
        <div className="cart-feedback">
          <span>{feedback}</span>
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used inside a CartProvider');
  }
  return context;
}
