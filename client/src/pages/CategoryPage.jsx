import { useEffect, useState } from 'react';
import api from '../api';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import ProductCard from '../components/ProductCard';
import usePageTitle from '../hooks/usePageTitle';
import '../styles/iphone.css';

export default function CategoryPage({ category, pageTitle, video }) {
  usePageTitle(pageTitle);
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let active = true;
    setStatus('loading');

    api
      .get('/products', { params: { category } })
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
  }, [category]);

  return (
    <>
      <SiteHeader />
      <div className="video-banner">
        <video src={video} autoPlay loop muted playsInline></video>
      </div>

      <br />
      <br />
      <br />

      {status === 'loading' && <p className="page-status">Loading products...</p>}

      {status === 'error' && (
        <p className="page-status">
          Unable to load products right now. Please make sure the API server is running.
        </p>
      )}

      {status === 'ready' && (
        <center>
          <div className="cat-container">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </center>
      )}

      <br />
      <br />
      <SiteFooter />
    </>
  );
}
