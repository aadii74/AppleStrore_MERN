import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import CartModal from './CartModal';

export default function SiteHeader({ active }) {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname === '/search') {
      setQuery(new URLSearchParams(location.search).get('q') || '');
    }
  }, [location.pathname, location.search]);

  const handleLogout = (event) => {
    event.preventDefault();
    logout();
    navigate('/login');
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();

    if (!searchOpen) {
      setSearchOpen(true);
      return;
    }

    const term = query.trim();
    if (!term) return;

    navigate(`/search?q=${encodeURIComponent(term)}`);
    setSearchOpen(false);
  };

  return (
    <>
      <header>
        <div className="header-menu">
          <nav className="header-nav header-nav-left">
            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              <i className={menuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'}></i>
            </button>
            <ul className={`mainmenu${menuOpen ? ' open' : ''}`}>
              <li className={active === 'home' ? 'active' : ''}>
                <Link to="/">Home</Link>
              </li>
              <li className="has-submenu">
                <Link to="/all">Shop</Link>
                <ul className="submenu">
                  <li>
                    <Link to="/mac">Macs</Link>
                  </li>
                  <li>
                    <Link to="/iphone">iPhones</Link>
                  </li>
                  <li>
                    <Link to="/ipad">iPads</Link>
                  </li>
                  <li>
                    <Link to="/watch">Watch</Link>
                  </li>
                </ul>
              </li>
              <li className={active === 'contact' ? 'active' : ''}>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </nav>

          <nav className="header-nav header-brand">
            <Link to="/">
              <img src="/Images/Logo/login-logo.png" alt="Apple Store" />
            </Link>
          </nav>

          <nav className="header-nav header-actions">
            <div
              className="cart-container"
              onClick={() => setCartOpen(true)}
              title="Open cart"
            >
              <i className="fa-solid fa-cart-shopping"></i>
              <span
                className="cart-badge"
                style={{ display: totalItems > 0 ? 'flex' : 'none' }}
              >
                {totalItems}
              </span>
            </div>

            <form className="nav-search" onSubmit={handleSearchSubmit} role="search">
              {searchOpen && (
                <input
                  type="search"
                  className="nav-search-input"
                  placeholder="Search products..."
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  autoFocus
                />
              )}
              <button
                type="submit"
                className="nav-search-btn"
                title="Search products"
                aria-label="Search products"
              >
                <i className="fa-solid fa-magnifying-glass"></i>
              </button>
            </form>

            <i className="fa-regular fa-heart"></i>

            {user ? (
              <div className="user-dropdown">
                <div className="username-display">
                  <strong>{user.fullName}</strong> <i className="fas fa-caret-down"></i>
                </div>
                <div className="user-dropdown-content">
                  {user.role === 'admin' && (
                    <Link to="/admin">
                      <i className="fas fa-user-shield"></i> Admin Panel
                    </Link>
                  )}
                  <Link to="/dashboard">
                    <i className="fas fa-tachometer-alt"></i> Dashboard
                  </Link>
                  <a href="#logout" onClick={handleLogout}>
                    <i className="fas fa-sign-out-alt"></i> Logout
                  </a>
                </div>
              </div>
            ) : (
              <div className="auth-links">
                <Link to="/login">
                  <button id="login-button" type="button">
                    Login
                  </button>
                </Link>
                <span id="slash">/</span>
                <Link to="/register">
                  <button id="register-button" type="button">
                    Register
                  </button>
                </Link>
              </div>
            )}
          </nav>
        </div>
      </header>

      <CartModal open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
