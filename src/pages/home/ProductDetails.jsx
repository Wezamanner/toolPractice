import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById, getAllProducts } from '../../data/products';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [selectedImage, setSelectedImage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call delay
    setTimeout(() => {
      const foundProduct = getProductById(parseInt(id));
      
      if (foundProduct) {
        setProduct(foundProduct);
        setSelectedImage(foundProduct.image);
        
        // Get related products (same category)
        const allProducts = getAllProducts();
        const related = allProducts
          .filter(p => p.category === foundProduct.category && p.id !== foundProduct.id)
          .slice(0, 4);
        setRelatedProducts(related);
      }
      
      setLoading(false);
    }, 300);
  }, [id]);

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0 && value <= (product?.stock || 1)) {
      setQuantity(value);
    }
  };

  const handleAddToCart = () => {
    if (!product) return;

    // Get current cart from localStorage
    const currentCart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    // Check if product already exists in cart
    const existingItemIndex = currentCart.findIndex(item => item.id === product.id);
    
    if (existingItemIndex !== -1) {
      // Update quantity if already in cart
      currentCart[existingItemIndex].quantity += quantity;
    } else {
      // Add new item to cart
      currentCart.push({
        ...product,
        quantity: quantity
      });
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(currentCart));
    
    // Show success message
    alert(`${quantity} ${product.name}(s) added to cart!`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/cart');
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    return (
      <div className="stars">
        {'★'.repeat(fullStars)}
        {hasHalfStar && '½'}
        {'☆'.repeat(5 - fullStars - (hasHalfStar ? 1 : 0))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="product-details-loading">
        <div className="loading-spinner"></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <p>The product you're looking for doesn't exist.</p>
        <button onClick={() => navigate('/products')} className="back-to-products">
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="product-details-page">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <button onClick={() => navigate('/')} className="breadcrumb-link">Home</button>
        <span> / </span>
        <button onClick={() => navigate('/products')} className="breadcrumb-link">Products</button>
        <span> / </span>
        <span className="breadcrumb-current">{product.name}</span>
      </div>

      {/* Product Main Info */}
      <div className="product-main">
        <div className="product-images">
          <div className="main-image">
            <img src={selectedImage} alt={product.name} />
          </div>
        </div>

        <div className="product-info">
          <div className="product-header">
            <span className="product-category">{product.category}</span>
            {product.featured && <span className="featured-badge">Featured</span>}
          </div>
          
          <h1 className="product-title">{product.name}</h1>
          
          <div className="product-rating">
            {renderStars(product.rating)}
            <span className="rating-value">{product.rating.toFixed(1)}</span>
            <span className="reviews-count">(12 reviews)</span>
          </div>
          
          <p className="product-description">{product.description}</p>
          
          <div className="product-price-section">
            <div className="current-price">${product.price.toFixed(2)}</div>
            <div className="original-price">${(product.price * 1.2).toFixed(2)}</div>
            <div className="discount">Save 20%</div>
          </div>
          
          <div className="product-availability">
            <span className={`availability-status ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
              {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
            </span>
            <span className="stock-count">
              {product.stock > 0 ? `${product.stock} items available` : 'Currently unavailable'}
            </span>
          </div>
          
          <div className="product-actions">
            <div className="quantity-selector">
              <label htmlFor="quantity">Quantity:</label>
              <input
                type="number"
                id="quantity"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={handleQuantityChange}
                className="quantity-input"
              />
              <div className="quantity-controls">
                <button 
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                  disabled={quantity <= 1}
                  className="quantity-btn"
                >
                  -
                </button>
                <button 
                  onClick={() => setQuantity(prev => Math.min(product.stock, prev + 1))}
                  disabled={quantity >= product.stock}
                  className="quantity-btn"
                >
                  +
                </button>
              </div>
            </div>
            
            <div className="action-buttons">
              <button 
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="add-to-cart-btn"
              >
                Add to Cart
              </button>
              <button 
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="buy-now-btn"
              >
                Buy Now
              </button>
              <button className="wishlist-btn">
                ♡ Add to Wishlist
              </button>
            </div>
          </div>
          
          <div className="product-shipping">
            <h4>Shipping Information</h4>
            <ul>
              <li>✓ Free shipping on orders over $50</li>
              <li>✓ Estimated delivery: 3-5 business days</li>
              <li>✓ 30-day return policy</li>
              <li>✓ Secure payment options</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="product-tabs">
        <div className="tabs-header">
          <button className="tab active">Description</button>
          <button className="tab">Specifications</button>
          <button className="tab">Reviews (12)</button>
          <button className="tab">Shipping & Returns</button>
        </div>
        
        <div className="tab-content">
          <div className="description-content">
            <h3>Product Description</h3>
            <p>{product.description}</p>
            
            <h4>Key Features:</h4>
            <ul>
              <li>High-quality materials for durability</li>
              <li>Designed for optimal performance</li>
              <li>Easy to use and maintain</li>
              <li>Comes with manufacturer's warranty</li>
              <li>Suitable for both beginners and professionals</li>
            </ul>
            
            <h4>What's Included:</h4>
            <ul>
              <li>Main product unit</li>
              <li>User manual</li>
              <li>Warranty card</li>
              <li>All necessary accessories</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="related-products">
          <h2>Related Products</h2>
          <div className="related-products-grid">
            {relatedProducts.map(relatedProduct => (
              <div 
                key={relatedProduct.id} 
                className="related-product-card"
                onClick={() => navigate(`/product/${relatedProduct.id}`)}
              >
                <img src={relatedProduct.image} alt={relatedProduct.name} />
                <div className="related-product-info">
                  <h4>{relatedProduct.name}</h4>
                  <div className="related-product-price">${relatedProduct.price.toFixed(2)}</div>
                  <div className="related-product-rating">
                    {'★'.repeat(Math.floor(relatedProduct.rating))}
                    <span>{relatedProduct.rating.toFixed(1)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;