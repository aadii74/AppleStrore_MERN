import { useEffect, useState } from 'react';
import api from '../api';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import ProductCard from '../components/ProductCard';
import usePageTitle from '../hooks/usePageTitle';
import '../styles/iphone.css';

const sections = [
  { key: 'iphone', title: 'iPhones' },
  { key: 'mac', title: 'Macs' },
  { key: 'ipad', title: 'iPads' },
  { key: 'watch', title: 'Apple Watch' }
];

export default function AllProducts() {
  usePageTitle('All Products');
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let active = true;

    api
      .get('/products')
      .then(({ data }) => {
        if (!active) return;
        setProducts(data);
        setStatus('ready');
      })
      .catch(() => {
        if (active) setStatus('error');
      });

    return () => {
      active = false;
    };
  }, []);

  const grouped = sections.map((section) => ({
    ...section,
    products: products.filter((product) => product.category === section.key)
  }));

  return (
    <>
      <SiteHeader />
      <br />
      <br />

      {status === 'loading' && <p className="page-status">Loading products...</p>}

      {status === 'error' && (
        <p className="page-status">
          Unable to load products right now. Please make sure the API server is running.
        </p>
      )}

      {status === 'ready' &&
        grouped.map((section) => (
          <div key={section.key}>
            <div className="subproduct">
              <h2>{section.title}</h2>
            </div>
            <br />
            <center>
              <div className="cat-container">
                {section.products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            </center>
            <br />
            <br />
          </div>
        ))}

      <SiteFooter />
    </>
  );
}
