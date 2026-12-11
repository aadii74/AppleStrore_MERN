import { Link } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import usePageTitle from '../hooks/usePageTitle';

export default function NotFound() {
  usePageTitle('Page Not Found');

  return (
    <>
      <SiteHeader />
      <div className="page-status">
        <h2>Page not found</h2>
        <p style={{ marginTop: '12px' }}>
          The page you are looking for does not exist. <Link to="/">Go back to Home</Link>
        </p>
      </div>
      <SiteFooter />
    </>
  );
}
