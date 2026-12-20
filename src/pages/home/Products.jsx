import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../../components/ProductCard';
import {
  getAllCategories,
  getAllProducts,
  searchProducts,
} from '../../data/products';

function sortProductsList(productList, sortType) {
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
}

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const allProducts = useMemo(() => getAllProducts(), []);
  const categories = useMemo(() => ['all', ...getAllCategories()], []);
  const maxCatalogPrice = useMemo(
    () => Math.ceil(Math.max(...allProducts.map((p) => p.price), 500)),
    [allProducts]
  );

  const selectedCategory = searchParams.get('category') || 'all';
  const searchQuery = searchParams.get('search') || '';
  const [sortBy, setSortBy] = useState('default');
  const [priceRange, setPriceRange] = useState(() => ({
    min: 0,
    max: maxCatalogPrice,
  }));

  const products = useMemo(() => {
    const baseList = searchQuery.trim()
      ? searchProducts(searchQuery)
      : allProducts;

    const filtered = baseList.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' ||
        product.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchesPrice =
        product.price >= priceRange.min && product.price <= priceRange.max;
      return matchesCategory && matchesPrice;
    });

    return sortProductsList(filtered, sortBy);
  }, [allProducts, priceRange, searchQuery, selectedCategory, sortBy]);

  const handleSearch = (e) => {
    const query = e.target.value;
    const nextParams = new URLSearchParams(searchParams);
    if (query) {
      nextParams.set('search', query);
    } else {
      nextParams.delete('search');
    }
    setSearchParams(nextParams);
  };

  const handleCategoryChange = (category) => {
    const nextParams = new URLSearchParams(searchParams);
    if (category === 'all') {
      nextParams.delete('category');
    } else {
      nextParams.set('category', category);
    }
    setSearchParams(nextParams);
  };

  const handlePriceRangeChange = (min, max) => {
    setPriceRange({ min, max });
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  const handleAddToCart = (product) => {
    const currentCart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItemIndex = currentCart.findIndex(
      (item) => item.id === product.id
    );

    if (existingItemIndex !== -1) {
      currentCart[existingItemIndex].quantity += 1;
    } else {
      currentCart.push({
        ...product,
        quantity: 1,
      });
    }

    localStorage.setItem('cart', JSON.stringify(currentCart));
    window.dispatchEvent(new Event('cartUpdated'));
    alert(`${product.name} added to cart!`);
  };

  const resetFilters = () => {
    setSearchParams({});
    setSortBy('default');
    setPriceRange({ min: 0, max: maxCatalogPrice });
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
          <button type="button" className="search-btn">
            Search
          </button>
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
              {categories.map((category) => (
                <div
                  key={category}
                  className={`category-item ${
                    selectedCategory.toLowerCase() === category.toLowerCase()
                      ? 'selected'
                      : ''
                  }`}
                  onClick={() => handleCategoryChange(category)}
                >
                  <span>{category === 'all' ? 'All Categories' : category}</span>
                  <span className="category-count">
                    {category === 'all'
                      ? allProducts.length
                      : allProducts.filter((p) => p.category === category).length}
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
                  max={maxCatalogPrice}
                  value={priceRange.min}
                  onChange={(e) =>
                    handlePriceRangeChange(
                      Number(e.target.value),
                      priceRange.max
                    )
                  }
                  className="range-min"
                />
                <input
                  type="range"
                  min="0"
                  max={maxCatalogPrice}
                  value={priceRange.max}
                  onChange={(e) =>
                    handlePriceRangeChange(
                      priceRange.min,
                      Number(e.target.value)
                    )
                  }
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
              <span className="results-count">
                {products.length} products found
              </span>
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
              {products.map((product) => (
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
