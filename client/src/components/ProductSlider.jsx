import { useCallback, useEffect, useRef, useState } from 'react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils';

export default function ProductSlider({ title, products }) {
  const { addItem } = useCart();
  const [index, setIndex] = useState(0);
  const sliderContentRef = useRef(null);

  useEffect(() => {
    setIndex(0);
  }, [products]);

  const updatePosition = useCallback(() => {
    const content = sliderContentRef.current;
    if (!content) return;
    const items = content.querySelectorAll('.slider-item');
    const firstItem = items[0];
    const step =
      items.length > 1
        ? items[1].offsetLeft - items[0].offsetLeft
        : (firstItem ? firstItem.clientWidth : 300) + 15;
    content.style.transform = `translateX(${-step * index}px)`;
    content.style.transition = 'transform 0.4s ease-in-out';
  }, [index]);

  useEffect(() => {
    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, [updatePosition]);

  const showNext = () => {
    if (products.length === 0) return;
    setIndex((previous) => (previous + 1) % products.length);
  };

  const showPrevious = () => {
    if (products.length === 0) return;
    setIndex((previous) => (previous - 1 + products.length) % products.length);
  };

  return (
    <div className="products">
      <div className="subproduct">
        <h2>{title}</h2> <br />
        <div className="slider-container">
          <div className="slider-content" ref={sliderContentRef}>
            {products.map((product) => {
              const outOfStock = product.inStock === false;

              return (
                <div
                  className={`slider-item ${outOfStock ? 'is-out-of-stock' : ''}`}
                  key={product._id || product.sku}
                >
                  {outOfStock && <span className="stock-badge">Out of Stock</span>}
                  <img src="/Images/shapes/pc.png" className="product-background" alt="" />
                  <img src={product.image} className="product-img" alt={product.name} />
                  <i
                    className={`fa-solid fa-cart-shopping cart-icon1 ${
                      outOfStock ? 'stock-disabled' : ''
                    }`}
                    onClick={() => {
                      if (!outOfStock) addItem(product);
                    }}
                    title={outOfStock ? 'Out of stock' : `Add ${product.name} to cart`}
                    aria-disabled={outOfStock}
                  ></i>
                  <p className="sliderp">{product.name}</p>
                  <p className="priceOfProduct">{formatINR(product.price)}</p>
                </div>
              );
            })}
          </div>
        </div>

        <button type="button" className="prev-btn" onClick={showPrevious}>
          ❮
        </button>
        <button type="button" className="next-btn" onClick={showNext}>
          ❯
        </button>
      </div>
    </div>
  );
}
