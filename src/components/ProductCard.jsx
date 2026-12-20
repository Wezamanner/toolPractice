import React, { useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';

const ProductCard = ({ product, onAddToCart, onAddToWishlist, showQuickActions = true }) => {
  const [showQuickView, setShowQuickView] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  // Use custom hooks
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const handleAddToCart = useCallback((e) => {
    e.stopPropagation();
    addToCart(product, 1);
    
    if (onAddToCart) {
      onAddToCart(product);
    }
  }, [product, addToCart, onAddToCart]);

  const handleAddToWishlist = useCallback((e) => {
    e.stopPropagation();
    toggleWishlist(product);
    
    if (onAddToWishlist) {
      onAddToWishlist(product, !isInWishlist(product.id));
    }
  }, [product, toggleWishlist, isInWishlist, onAddToWishlist]);

  const handleQuickView = useCallback((e) => {
    e.stopPropagation();
    setShowQuickView(!showQuickView);
  }, [showQuickView]);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const calculateDiscount = () => {
    // Simulate discount calculation
    const originalPrice = product.price * 1.2; // 20% more than current price
    const discount = ((originalPrice - product.price) / originalPrice) * 100;
    return Math.round(discount);
  };

  const getStockStatus = () => {
    if (product.stock === 0) return { text: 'Out of Stock', class: 'out-of-stock' };
    if (product.stock <= 5) return { text: `Only ${product.stock} left`, class: 'low-stock' };
    return { text: `${product.stock} in stock`, class: 'in-stock' };
  };

  const stockStatus = getStockStatus();
  const discount = calculateDiscount();

  return (
    <div className="product-card">
      <div className="product-image-container">
        <div className="product-image">
          <img 
            src={product.image} 
            alt={product.name}
            loading="lazy"
            onLoad={handleImageLoad}
            className={imageLoaded ? 'loaded' : 'loading'}
          />
          {!imageLoaded && <div className="image-skeleton"></div>}
          
          {/* Badges */}
          <div className="product-badges">
            {product.featured && <span className="featured-badge">Featured</span>}
            {discount > 0 && <span className="discount-badge">-{discount}%</span>}
            {product.stock <= 5 && product.stock > 0 && <span className="hot-badge">Hot</span>}
          </div>
          
          {/* Quick Actions */}
          {showQuickActions && (
            <div className="quick-actions">
              <button 
                className={`quick-action-btn wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}`}
                onClick={handleAddToWishlist}
                title={isInWishlist(product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
              >
                {isInWishlist(product.id) ? '❤️' : '🤍'}
              </button>
              <button 
                className="quick-action-btn quickview-btn"
                onClick={handleQuickView}
                title="Quick View"
              >
                👁️
              </button>
              <button 
                className="quick-action-btn compare-btn"
                title="Compare"
              >
                ⚖️
              </button>
            </div>
          )}
        </div>
        
        {/* Quick View Modal */}
        {showQuickView && (
          <div className="quick-view-modal">
            <div className="quick-view-content">
              <button className="close-quickview" onClick={handleQuickView}>×</button>
              <h3>{product.name}</h3>
              <div className="quick-view-price">${product.price.toFixed(2)}</div>
              <button 
                className="quick-view-add-to-cart"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>
          </div>
        )}
      </div>
      
      <div className="product-info">
        <div className="product-header">
          <div className="product-category">{product.category}</div>
          <div className="product-sku">SKU: {product.id.toString().padStart(6, '0')}</div>
        </div>
        
        <h3 className="product-title" title={product.name}>
          {product.name}
        </h3>
        
        <p className="product-description" title={product.description}>
          {product.description}
        </p>
        
        <div className="product-rating">
          <div className="stars-container">
            <span className="stars">{"★".repeat(Math.floor(product.rating))}</span>
            <span className="empty-stars">{"☆".repeat(5 - Math.floor(product.rating))}</span>
            {product.rating % 1 >= 0.5 && <span className="half-star">½</span>}
          </div>
          <div className="rating-details">
            <span className="rating-value">{product.rating.toFixed(1)}</span>
            <span className="rating-count">({Math.floor(Math.random() * 100) + 1} reviews)</span>
          </div>
        </div>
        
        <div className="product-price-section">
          <div className="current-price">${product.price.toFixed(2)}</div>
          {discount > 0 && (
            <div className="original-price">${(product.price * 1.2).toFixed(2)}</div>
          )}
        </div>
        
        <div className="product-footer">
          <div className={`product-stock ${stockStatus.class}`}>
            {stockStatus.text}
          </div>
          
          <div className="product-meta">
            <span className="shipping-info">🚚 Free shipping</span>
            <span className="return-info">↩️ 30-day returns</span>
          </div>
        </div>
        
        <div className="product-actions">
          <button 
            className={`add-to-cart-btn ${isInCart(product.id) ? 'in-cart' : ''}`} 
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            title={isInCart(product.id) ? 'Already in Cart' : 'Add to Cart'}
          >
            <span className="cart-icon">{isInCart(product.id) ? '🛒✓' : '🛒'}</span>
            <span className="cart-text">
              {product.stock > 0 
                ? (isInCart(product.id) ? 'Added to Cart' : 'Add to Cart')
                : 'Out of Stock'
              }
            </span>
          </button>
          
          <div className="secondary-actions">
            <button 
              className={`wishlist-action-btn ${isInWishlist(product.id) ? 'active' : ''}`}
              onClick={handleAddToWishlist}
              title={isInWishlist(product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
            >
              {isInWishlist(product.id) ? '❤️' : '🤍'}
            </button>
            <button 
              className="compare-action-btn"
              title="Compare"
            >
              ⚖️
            </button>
          </div>
        </div>
        
        {/* Product Features */}
        <div className="product-features">
          <div className="feature">
            <span className="feature-icon">✓</span>
            <span className="feature-text">Free Shipping</span>
          </div>
          <div className="feature">
            <span className="feature-icon">✓</span>
            <span className="feature-text">Secure Payment</span>
          </div>
          <div className="feature">
            <span className="feature-icon">✓</span>
            <span className="feature-text">30-Day Returns</span>
          </div>
        </div>
      </div>
    </div>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    category: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    rating: PropTypes.number.isRequired,
    stock: PropTypes.number.isRequired,
    featured: PropTypes.bool
  }).isRequired,
  onAddToCart: PropTypes.func,
  onAddToWishlist: PropTypes.func,
  showQuickActions: PropTypes.bool
};

ProductCard.defaultProps = {
  showQuickActions: true
};

export default React.memo(ProductCard);