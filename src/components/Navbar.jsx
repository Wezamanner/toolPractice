import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCurrentUser, getInitials } from '../data/users';

const Navbar = () => {
  const [cartCount, setCartCount] = useState(0);
  const [currentUser, setCurrentUser] = useState(() => getCurrentUser());
  const [searchQuery, setSearchQuery] = useState('');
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

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <Link to="/" className="logo-link">
            <span className="logo-text">E-Commerce Store</span>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="navbar-search">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-button">
              🔍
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
          <div className="nav-dropdown">
            <span className="nav-link">Categories</span>
            <div className="dropdown-content">
              <Link to="/products?category=Electronics" className="dropdown-item">
                Electronics
              </Link>
              <Link to="/products?category=Fashion" className="dropdown-item">
                Fashion
              </Link>
              <Link to="/products?category=Home" className="dropdown-item">
                Home
              </Link>
              <Link to="/products?category=Sports" className="dropdown-item">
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
          <button className="action-btn" title="Search">
            🔍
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
          
          <button className="action-btn menu-btn" title="Menu">
            ☰
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="mobile-menu-btn">
          ☰
        </button>
      </div>

      {/* Mobile Menu (Hidden by default) */}
      <div className="mobile-menu">
        <Link to="/" className="mobile-nav-link">
          Home
        </Link>
        <Link to="/products" className="mobile-nav-link">
          Products
        </Link>
        <div className="mobile-categories">
          <span className="mobile-nav-link">Categories</span>
          <div className="mobile-submenu">
            <Link to="/products?category=Electronics" className="mobile-submenu-item">
              Electronics
            </Link>
            <Link to="/products?category=Fashion" className="mobile-submenu-item">
              Fashion
            </Link>
            <Link to="/products?category=Home" className="mobile-submenu-item">
              Home
            </Link>
            <Link to="/products?category=Sports" className="mobile-submenu-item">
              Sports
            </Link>
          </div>
        </div>
        <Link to="/about" className="mobile-nav-link">
          About
        </Link>
        <Link to="/contact" className="mobile-nav-link">
          Contact
        </Link>
        <Link
          to={currentUser ? '/profile' : '/login'}
          className="mobile-nav-link"
        >
          {currentUser ? `Profile (${currentUser.name})` : 'Sign In'}
        </Link>
        {currentUser && (
          <Link to="/orders" className="mobile-nav-link">
            Order History
          </Link>
        )}
        <Link to="/cart" className="mobile-nav-link cart-link">
          Cart {cartCount > 0 && `(${cartCount})`}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;