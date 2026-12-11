import { useCart } from '../context/CartContext';
import { formatINR } from '../utils';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const outOfStock = product.inStock === false;

  return (
    <>
      <div className={`contain ${outOfStock ? 'is-out-of-stock' : ''}`}>
        {outOfStock && <span className="stock-badge">Out of Stock</span>}
        <div className="product-img2">
          <img src={product.image} alt={product.name} className="cat-img" />
        </div>
        <div className="product-info">
          <h1 className="cat-title">{product.name}</h1>
          <br />
          {(product.specs || []).map((spec) => (
            <p key={`${product.sku}-${spec.label}`}>
              {spec.label} :{spec.value}
            </p>
          ))}
          <p className="cat-price">Price :{formatINR(product.price)}</p>
        </div>
        <div className="buy">
          <i
            className={`fa-solid fa-cart-shopping cat-cart-icon ${
              outOfStock ? 'stock-disabled' : ''
            }`}
            onClick={() => {
              if (!outOfStock) addItem(product);
            }}
            title={outOfStock ? 'Out of stock' : `Add ${product.name} to cart`}
            aria-disabled={outOfStock}
          ></i>
        </div>
      </div>
      <br />
    </>
  );
}
