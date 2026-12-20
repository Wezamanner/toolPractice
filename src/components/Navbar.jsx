import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCurrentUser, getInitials } from '../data/users';

const SearchIcon = () => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="11" cy="11" r="7.5" />
    <line x1="20" y1="20" x2="16.35" y2="16.35" />
  </svg>
);

const VoltMark = () => (
  <span className="volt-logo-badge" aria-hidden="true">
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M13.5 2L4 14h6.8l-1.3 8L20 10h-6.8L13.5 2z" />
    </svg>
  </span>
);

const Navbar = () => {
  const [cartCount, setCartCount] = useState(0);
  const [currentUser, setCurrentUser] = useState(() => getCurrentUser());
  const [searchQuery, setSearchQuery] = useState('');
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const searchInputRef = useRef(null);
  const dropdownRef = useRef(null);
  const navRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Load cart count from localStorage
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(totalItems);
    };

    const syncUser = () => {
      setCurrentUser(getCurrentUser());
    };

    updateCartCount();
    syncUser();
    
    // Listen for storage changes (in case cart or user is updated from other tabs)
    const handleStorageChange = () => {
      updateCartCount();
      syncUser();
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Custom events for updates within same tab
    window.addEventListener('cartUpdated', updateCartCount);
    window.addEventListener('userUpdated', syncUser);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('cartUpdated', updateCartCount);
      window.removeEventListener('userUpdated', syncUser);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setCategoriesOpen(false);
      }
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <nav ref={navRef} className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <Link to="/" className="logo-link" aria-label="volt. Home">
            <VoltMark />
            <span className="logo-text">
              volt<span className="logo-dot">.</span>
            </span>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="navbar-search">
          <form onSubmit={handleSearch} className="search-form">
            <input
              ref={searchInputRef}
              type="search"
              placeholder="Search audio, wearables, gear..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
              aria-label="Search products"
            />
            <button
              type="submit"
              className="search-button"
              aria-label="Submit search"
              title="Search"
            >
              <SearchIcon />
            </button>
          </form>
        </div>

        {/* Navigation Links */}
        <div className="navbar-links">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/products" className="nav-link">
            Products
          </Link>
          <div
            ref={dropdownRef}
            className={`nav-dropdown ${categoriesOpen ? 'nav-dropdown--open' : ''}`}
          >
            <button
              type="button"
              className="nav-link nav-dropdown-trigger"
              aria-expanded={categoriesOpen}
              aria-haspopup="true"
              onClick={() => setCategoriesOpen((prev) => !prev)}
            >
              <span>Categories</span>
              <span className="nav-dropdown-caret" aria-hidden="true">▾</span>
            </button>
            <div className="dropdown-content">
              <Link
                to="/products"
                className="dropdown-item"
                onClick={() => setCategoriesOpen(false)}
              >
                All Categories
              </Link>
              <Link
                to="/products?category=Electronics"
                className="dropdown-item"
                onClick={() => setCategoriesOpen(false)}
              >
                Electronics
              </Link>
              <Link
                to="/products?category=Fashion"
                className="dropdown-item"
                onClick={() => setCategoriesOpen(false)}
              >
                Fashion
              </Link>
              <Link
                to="/products?category=Home"
                className="dropdown-item"
                onClick={() => setCategoriesOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/products?category=Sports"
                className="dropdown-item"
                onClick={() => setCategoriesOpen(false)}
              >
                Sports
              </Link>
            </div>
          </div>
          <Link to="/about" className="nav-link">
            About
          </Link>
          <Link to="/contact" className="nav-link">
            Contact
          </Link>
        </div>

        {/* User Actions */}
        <div className="navbar-actions">
          <button
            type="button"
            className="action-btn action-search-btn"
            title="Focus search"
            aria-label="Search products"
            onClick={() => {
              if (searchInputRef.current) {
                searchInputRef.current.focus();
              } else {
                navigate('/products');
              }
            }}
          >
            <SearchIcon />
          </button>
          
          <Link
            to={currentUser ? '/profile' : '/login'}
            className="action-btn navbar-user-pill"
            title={currentUser ? `${currentUser.name} — Profile` : 'Sign In'}
          >
            {currentUser ? (
              <>
                <span className="navbar-user-avatar">
                  {getInitials(currentUser.name)}
                </span>
                <span className="navbar-user-name">
                  {currentUser.name.split(' ')[0]}
                </span>
              </>
            ) : (
              <span>Sign In</span>
            )}
          </Link>
          
          <Link to="/cart" className="action-btn cart-btn" title="Cart">
            🛒
            {cartCount > 0 && (
              <span className="cart-count">{cartCount}</span>
            )}
          </Link>
          
          <button
            type="button"
            className="action-btn menu-btn"
            title={menuOpen ? 'Close menu' : 'Open menu'}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="mobile-menu-btn"
          title={menuOpen ? 'Close menu' : 'Open menu'}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Expandable Navigation Menu */}
      <div className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}>
        <Link to="/" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
          Home
        </Link>
        <Link to="/products" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
          Products
        </Link>
        <div className="mobile-categories">
          <span className="mobile-nav-link">Categories</span>
          <div className="mobile-submenu">
            <Link
              to="/products?category=Electronics"
              className="mobile-submenu-item"
              onClick={() => setMenuOpen(false)}
            >
              Electronics
            </Link>
            <Link
              to="/products?category=Fashion"
              className="mobile-submenu-item"
              onClick={() => setMenuOpen(false)}
            >
              Fashion
            </Link>
            <Link
              to="/products?category=Home"
              className="mobile-submenu-item"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/products?category=Sports"
              className="mobile-submenu-item"
              onClick={() => setMenuOpen(false)}
            >
              Sports
            </Link>
          </div>
        </div>
        <Link to="/about" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
          About
        </Link>
        <Link to="/contact" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
          Contact
        </Link>
        <Link
          to={currentUser ? '/profile' : '/login'}
          className="mobile-nav-link"
          onClick={() => setMenuOpen(false)}
        >
          {currentUser ? `Profile (${currentUser.name})` : 'Sign In'}
        </Link>
        {!currentUser && (
          <Link to="/register" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
            Create Account
          </Link>
        )}
        {currentUser && (
          <Link to="/orders" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
            Order History
          </Link>
        )}
        <Link to="/cart" className="mobile-nav-link cart-link" onClick={() => setMenuOpen(false)}>
          Cart {cartCount > 0 && `(${cartCount})`}
        </Link>
        <Link to="/admin" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
          Admin Dashboard
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;