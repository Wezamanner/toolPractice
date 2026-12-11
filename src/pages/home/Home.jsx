import React, { useState, useEffect } from 'react';
import ProductCard from '../../components/ProductCard';
import { getAllProducts, getFeaturedProducts, getAllCategories, searchProducts } from '../../data/products';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    // Load all products and featured products
    setProducts(getAllProducts());
    setFeaturedProducts(getFeaturedProducts());
    setCategories(['all', ...getAllCategories()]);
  }, []);

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    
    if (query.trim() === '') {
      // If search is empty, show all products or filtered by category
      let filteredProducts = getAllProducts();
      if (selectedCategory !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === selectedCategory);
      }
      setProducts(sortProducts(filteredProducts, sortBy));
    } else {
      // Search products
      const searchResults = searchProducts(query);
      setProducts(sortProducts(searchResults, sortBy));
    }
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    
    if (category === 'all') {
      setProducts(sortProducts(getAllProducts(), sortBy));
    } else {
      const filteredProducts = getAllProducts().filter(p => p.category === category);
      setProducts(sortProducts(filteredProducts, sortBy));
    }
  };

  const handleSortChange = (e) => {
    const sortValue = e.target.value;
    setSortBy(sortValue);
    setProducts(sortProducts(products, sortValue));
  };

  const sortProducts = (productList, sortType) => {
    const sorted = [...productList];
    switch (sortType) {
      case 'price-low':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-high':
        return sorted.sort((a, b) => b.price - a.price);
      case 'rating':
        return sorted.sort((a, b) => b.rating - a.rating);
      case 'name':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return sorted;
    }
  };

  const handleAddToCart = (product) => {
    // Get current cart from localStorage
    const currentCart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    // Check if product already exists in cart
    const existingItemIndex = currentCart.findIndex(item => item.id === product.id);
    
    if (existingItemIndex !== -1) {
      // Update quantity if already in cart
      currentCart[existingItemIndex].quantity += 1;
    } else {
      // Add new item to cart
      currentCart.push({
        ...product,
        quantity: 1
      });
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(currentCart));
    
    // Show success message (in a real app, you might use a toast notification)
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to Our E-Commerce Store</h1>
          <p>Discover amazing products at unbeatable prices</p>
          <div className="search-container">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={handleSearch}
              className="search-input"
            />
            <button className="search-button">Search</button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <h2>Featured Products</h2>
        <div className="featured-products-grid">
          {featuredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </section>

      {/* Main Products Section */}
      <section className="products-section">
        <div className="products-header">
          <h2>All Products</h2>
          <div className="controls">
            <div className="category-filters">
              <span>Filter by:</span>
              {categories.map(category => (
                <button
                  key={category}
                  className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(category)}
                >
                  {category === 'all' ? 'All Categories' : category}
                </button>
              ))}
            </div>
            <div className="sort-controls">
              <label htmlFor="sort">Sort by:</label>
              <select 
                id="sort" 
                value={sortBy} 
                onChange={handleSortChange}
                className="sort-select"
              >
                <option value="default">Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="name">Name A-Z</option>
              </select>
            </div>
          </div>
        </div>

        <div className="products-grid">
          {products.length > 0 ? (
            products.map(product => (
              <ProductCard 
                key={product.id} 
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))
          ) : (
            <div className="no-products">
              <p>No products found. Try a different search or category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <h2>Shop by Category</h2>
        <div className="categories-grid">
          {getAllCategories().map(category => (
            <div 
              key={category} 
              className="category-card"
              onClick={() => handleCategoryChange(category)}
            >
              <h3>{category}</h3>
              <p>Browse our {category.toLowerCase()} collection</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;