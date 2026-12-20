import React, { useState, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { useDebounce } from '../hooks/useDebounce';
import { getCurrentUser, getInitials } from '../data/users';

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => getCurrentUser());
  const searchRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  
  // Use custom hooks
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  // Search suggestions effect
  React.useEffect(() => {
    if (!debouncedSearchQuery.trim()) {
      setSearchSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    // Simulate API call for search suggestions
    const suggestions = [
      { id: 1, name: 'Wireless Headphones', category: 'Electronics' },
      { id: 2, name: 'Smart Watch', category: 'Electronics' },
      { id: 3, name: 'Leather Backpack', category: 'Fashion' },
      { id: 4, name: 'Coffee Maker', category: 'Home' },
      { id: 5, name: 'Running Shoes', category: 'Sports' },
    ].filter(item => 
      item.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
    );
    
    setSearchSuggestions(suggestions);
    setShowSuggestions(suggestions.length > 0);
  }, [debouncedSearchQuery]);

  React.useEffect(() => {
    // Sync user from localStorage
    const syncUser = () => {
      setCurrentUser(getCurrentUser());
    };

    syncUser();
    
    // Close suggestions when clicking outside
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };

    // Listen for user updates
    window.addEventListener('userUpdated', syncUser);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('userUpdated', syncUser);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    navigate(`/products?search=${encodeURIComponent(suggestion.name)}`);
    setSearchQuery(suggestion.name);
    setShowSuggestions(false);
  };

  const handleQuickSearch = (category) => {
    navigate(`/products?category=${encodeURIComponent(category)}`);
    setShowSuggestions(false);
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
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

        {/* Search Bar with Suggestions */}
        <div className="navbar-search" ref={searchRef}>
          <form onSubmit={handleSearch} className="search-form">
            <div className="search-wrapper">
              <input
                type="text"
                placeholder="Search products, categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => searchQuery.trim() && setShowSuggestions(true)}
                className="search-input"
              />
              <div className="quick-search-tags">
                <button 
                  type="button" 
                  className="quick-tag"
                  onClick={() => handleQuickSearch('Electronics')}
                >
                  Electronics
                </button>
                <button 
                  type="button" 
                  className="quick-tag"
                  onClick={() => handleQuickSearch('Fashion')}
                >
                  Fashion
                </button>
                <button 
                  type="button" 
                  className="quick-tag"
                  onClick={() => handleQuickSearch('Home')}
                >
                  Home
                </button>
              </div>
              <button type="submit" className="search-button" title="Search">
                🔍
              </button>
            </div>
            
            {/* Search Suggestions */}
            {showSuggestions && searchSuggestions.length > 0 && (
              <div className="search-suggestions">
                <div className="suggestions-header">
                  <span className="suggestions-title">Suggestions</span>
                  <span className="suggestions-count">{searchSuggestions.length} found</span>
                </div>
                {searchSuggestions.map(suggestion => (
                  <div 
                    key={suggestion.id}
                    className="suggestion-item"
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    <div className="suggestion-text">
                      <span className="suggestion-name">{suggestion.name}</span>
                      <span className="suggestion-category">{suggestion.category}</span>
                    </div>
                    <span className="suggestion-arrow">→</span>
                  </div>
                ))}
              </div>
            )}
          </form>
        </div>

        {/* Navigation Links */}
        <div className="navbar-links">
          <Link to="/" className={`nav-link ${isActive('/')}`}>
            <span className="nav-icon">🏠</span>
            <span className="nav-text">Home</span>
          </Link>
          <Link to="/products" className={`nav-link ${isActive('/products')}`}>
            <span className="nav-icon">📦</span>
            <span className="nav-text">Products</span>
          </Link>
          <div className="nav-dropdown">
            <span className={`nav-link ${location.pathname.includes('/products?category=') ? 'active' : ''}`}>
              <span className="nav-icon">📁</span>
              <span className="nav-text">Categories</span>
              <span className="dropdown-arrow">▼</span>
            </span>
            <div className="dropdown-content">
              <Link 
                to="/products?category=Electronics" 
                className={`dropdown-item ${location.search.includes('category=Electronics') ? 'active' : ''}`}
              >
                <span className="category-icon">📱</span>
                Electronics
              </Link>
              <Link 
                to="/products?category=Fashion" 
                className={`dropdown-item ${location.search.includes('category=Fashion') ? 'active' : ''}`}
              >
                <span className="category-icon">👕</span>
                Fashion
              </Link>
              <Link 
                to="/products?category=Home" 
                className={`dropdown-item ${location.search.includes('category=Home') ? 'active' : ''}`}
              >
                <span className="category-icon">🏠</span>
                Home
              </Link>
              <Link 
                to="/products?category=Sports" 
                className={`dropdown-item ${location.search.includes('category=Sports') ? 'active' : ''}`}
              >
                <span className="category-icon">⚽</span>
                Sports
              </Link>
              <div className="dropdown-divider"></div>
              <Link to="/products" className="dropdown-item view-all">
                View All Categories
              </Link>
            </div>
          </div>
          <Link to="/deals" className={`nav-link ${isActive('/deals')}`}>
            <span className="nav-icon">🔥</span>
            <span className="nav-text">Deals</span>
          </Link>
        </div>

        {/* User Actions */}
        <div className="navbar-actions">
          <div className="action-group">
            <Link to="/wishlist" className="action-btn" title="Wishlist">
              <span className="action-icon">❤️</span>
              {wishlistCount > 0 && (
                <span className="action-count wishlist-count">{wishlistCount}</span>
              )}
            </Link>
            <span className="action-label">Wishlist</span>
          </div>
          
          <div className="action-group">
            <Link to="/cart" className="action-btn cart-btn" title="Cart">
              <span className="action-icon">🛒</span>
              {cartCount > 0 && (
                <span className="action-count cart-count">{cartCount}</span>
              )}
            </Link>
            <span className="action-label">Cart</span>
          </div>

          {/* User Profile - Integrated from main branch */}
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
          
          <button 
            className="mobile-menu-btn"
            onClick={() => {
              const mobileMenu = document.querySelector('.mobile-menu');
              if (mobileMenu) {
                mobileMenu.style.display = mobileMenu.style.display === 'block' ? 'none' : 'block';
              }
            }}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className="mobile-menu">
        <div className="mobile-search">
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="mobile-search-input"
          />
          <button onClick={handleSearch} className="mobile-search-btn">
            🔍
          </button>
        </div>
        
        <Link to="/" className={`mobile-nav-link ${isActive('/')}`}>
          <span className="mobile-nav-icon">🏠</span>
          Home
        </Link>
        <Link to="/products" className={`mobile-nav-link ${isActive('/products')}`}>
          <span className="mobile-nav-icon">📦</span>
          Products
        </Link>
        <div className="mobile-categories">
          <div className={`mobile-nav-link ${location.pathname.includes('/products?category=') ? 'active' : ''}`}>
            <span className="mobile-nav-icon">📁</span>
            Categories
          </div>
          <div className="mobile-submenu">
            <Link to="/products?category=Electronics" className="mobile-submenu-item">
              <span className="mobile-submenu-icon">📱</span>
              Electronics
            </Link>
            <Link to="/products?category=Fashion" className="mobile-submenu-item">
              <span className="mobile-submenu-icon">👕</span>
              Fashion
            </Link>
            <Link to="/products?category=Home" className="mobile-submenu-item">
              <span className="mobile-submenu-icon">🏠</span>
              Home
            </Link>
            <Link to="/products?category=Sports" className="mobile-submenu-item">
              <span className="mobile-submenu-icon">⚽</span>
              Sports
            </Link>
          </div>
        </div>
        <Link to="/deals" className={`mobile-nav-link ${isActive('/deals')}`}>
          <span className="mobile-nav-icon">🔥</span>
          Deals
        </Link>
        <Link to="/wishlist" className={`mobile-nav-link ${isActive('/wishlist')}`}>
          <span className="mobile-nav-icon">❤️</span>
          Wishlist {wishlistCount > 0 && `(${wishlistCount})`}
        </Link>
        <Link
          to={currentUser ? '/profile' : '/login'}
          className="mobile-nav-link"
        >
          {currentUser ? `Profile (${currentUser.name.split(' ')[0]})` : 'Sign In'}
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