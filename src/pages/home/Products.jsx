import React, { useState, useEffect } from 'react';
import ProductCard from '../../components/ProductCard';
import { getAllProducts, getAllCategories, searchProducts } from '../../data/products';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 500 });

  useEffect(() => {
    // Load all products
    setProducts(getAllProducts());
    setCategories(['all', ...getAllCategories()]);
    
    // Get max price for price range slider
    const allProducts = getAllProducts();
    const maxPrice = Math.max(...allProducts.map(p => p.price));
    setPriceRange(prev => ({ ...prev, max: Math.ceil(maxPrice) }));
  }, []);

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    
    if (query.trim() === '') {
      applyFilters(selectedCategory, priceRange);
    } else {
      const searchResults = searchProducts(query);
      const filteredResults = applyCategoryAndPriceFilter(searchResults, selectedCategory, priceRange);
      setProducts(sortProducts(filteredResults, sortBy));
    }
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    applyFilters(category, priceRange);
  };

  const handlePriceRangeChange = (min, max) => {
    const newRange = { min, max };
    setPriceRange(newRange);
    applyFilters(selectedCategory, newRange);
  };

  const handleSortChange = (e) => {
    const sortValue = e.target.value;
    setSortBy(sortValue);
    setProducts(sortProducts(products, sortValue));
  };

  const applyFilters = (category, priceRange) => {
    let filteredProducts = getAllProducts();
    
    // Filter by category
    if (category !== 'all') {
      filteredProducts = filteredProducts.filter(p => p.category === category);
    }
    
    // Filter by price range
    filteredProducts = filteredProducts.filter(p => 
      p.price >= priceRange.min && p.price <= priceRange.max
    );
    
    setProducts(sortProducts(filteredProducts, sortBy));
  };

  const applyCategoryAndPriceFilter = (productList, category, priceRange) => {
    let filtered = productList;
    
    if (category !== 'all') {
      filtered = filtered.filter(p => p.category === category);
    }
    
    filtered = filtered.filter(p => 
      p.price >= priceRange.min && p.price <= priceRange.max
    );
    
    return filtered;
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
    
    alert(`${product.name} added to cart!`);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortBy('default');
    setPriceRange({ min: 0, max: priceRange.max });
    setProducts(getAllProducts());
  };

  return (
    <div className="products-page">
      {/* Page Header */}
      <div className="page-header">
        <h1>Our Products</h1>
        <p>Browse our wide selection of amazing products</p>
        
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search products by name, category, or description..."
            value={searchQuery}
            onChange={handleSearch}
            className="search-input"
          />
          <button className="search-btn">Search</button>
        </div>
      </div>

      <div className="products-container">
        {/* Sidebar Filters */}
        <aside className="filters-sidebar">
          <div className="filter-section">
            <h3>Filters</h3>
            <button className="reset-filters" onClick={resetFilters}>
              Reset All Filters
            </button>
          </div>

          <div className="filter-section">
            <h4>Categories</h4>
            <div className="category-list">
              {categories.map(category => (
                <div 
                  key={category} 
                  className={`category-item ${selectedCategory === category ? 'selected' : ''}`}
                  onClick={() => handleCategoryChange(category)}
                >
                  <span>{category === 'all' ? 'All Categories' : category}</span>
                  <span className="category-count">
                    {category === 'all' 
                      ? getAllProducts().length 
                      : getAllProducts().filter(p => p.category === category).length
                    }
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h4>Price Range</h4>
            <div className="price-range">
              <div className="price-values">
                <span>${priceRange.min}</span>
                <span>${priceRange.max}</span>
              </div>
              <div className="range-slider">
                <input
                  type="range"
                  min="0"
                  max={priceRange.max}
                  value={priceRange.min}
                  onChange={(e) => handlePriceRangeChange(Number(e.target.value), priceRange.max)}
                  className="range-min"
                />
                <input
                  type="range"
                  min="0"
                  max={priceRange.max}
                  value={priceRange.max}
                  onChange={(e) => handlePriceRangeChange(priceRange.min, Number(e.target.value))}
                  className="range-max"
                />
              </div>
            </div>
          </div>

          <div className="filter-section">
            <h4>Availability</h4>
            <div className="availability-filter">
              <label className="checkbox-label">
                <input type="checkbox" defaultChecked />
                <span>In Stock Only</span>
              </label>
              <label className="checkbox-label">
                <input type="checkbox" />
                <span>Featured Products</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Main Products Area */}
        <main className="products-main">
          <div className="products-header">
            <div className="results-info">
              <span className="results-count">{products.length} products found</span>
            </div>
            <div className="sort-controls">
              <label htmlFor="sort-products">Sort by:</label>
              <select 
                id="sort-products" 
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

          {products.length > 0 ? (
            <div className="products-grid">
              {products.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          ) : (
            <div className="no-products-message">
              <h3>No products found</h3>
              <p>Try adjusting your filters or search criteria.</p>
              <button onClick={resetFilters} className="reset-btn">
                Reset All Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Products;