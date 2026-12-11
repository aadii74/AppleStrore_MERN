import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import ProductCard from '../components/ProductCard';
import usePageTitle from '../hooks/usePageTitle';
import '../styles/iphone.css';

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = (searchParams.get('q') || '').trim();
  usePageTitle(query ? `Search: ${query}` : 'Search');
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    if (!query) {
      setProducts([]);
      setStatus('ready');
      return undefined;
    }

    let active = true;
    setStatus('loading');

    api
      .get('/products', { params: { q: query } })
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
  }, [query]);

  return (
    <>
      <SiteHeader />
      <div className="search-results">
        <h2 className="search-page-title">
          {query ? `Search results for "${query}"` : 'Search'}
        </h2>

        {status === 'loading' && <p className="page-status">Searching products...</p>}

        {status === 'error' && (
          <p className="page-status">
            Unable to load products right now. Please make sure the API server is running.
          </p>
        )}

        {status === 'ready' && !query && (
          <p className="page-status">Type a product name in the search bar above.</p>
        )}

        {status === 'ready' && query && products.length === 0 && (
          <p className="page-status">No products matched "{query}".</p>
        )}

        {status === 'ready' && products.length > 0 && (
          <center>
            <div className="cat-container">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </center>
        )}
      </div>
      <br />
      <br />
      <SiteFooter />
    </>
  );
}
