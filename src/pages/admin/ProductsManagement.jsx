import { useState } from 'react';
import Button from '../../components/Button';
import { getStockStatus, PRODUCT_CATEGORIES } from '../../data/products';
import {
  downloadCsv,
  FALLBACK_PRODUCT_IMAGE,
  formatCurrency,
  getStockBadgeClass,
} from './adminUtils';

const EMPTY_FORM = {
  name: '',
  sku: '',
  category: PRODUCT_CATEGORIES[0],
  price: '',
  stock: '',
  badge: '',
  featured: false,
  image: '',
  description: '',
};

function ProductsManagement({
  products,
  onSaveProducts,
  onResetProducts,
  onNotify,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [stockFilter, setStockFilter] = useState('All');
  const [sortBy, setSortBy] = useState('updated');
  const [selectedIds, setSelectedIds] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [formState, setFormState] = useState(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [deleteTarget, setDeleteTarget] = useState(null);

  const availableCategories = Array.from(
    new Set([
      ...PRODUCT_CATEGORIES,
      ...products.map((product) => product.category).filter(Boolean),
    ])
  );

  const filteredProducts = products
    .filter((product) => {
      const query = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        (product.sku || '').toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);

      const matchesCategory =
        categoryFilter === 'All' || product.category === categoryFilter;

      const status = getStockStatus(product.stock);
      const matchesStock = stockFilter === 'All' || status === stockFilter;

      return matchesSearch && matchesCategory && matchesStock;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'stock-asc') return a.stock - b.stock;
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      return (b.updatedAt || '').localeCompare(a.updatedAt || '');
    });

  const visibleIds = filteredProducts.map((p) => p.id);
  const activeSelectedIds = selectedIds.filter((id) =>
    products.some((p) => p.id === id)
  );
  const allVisibleSelected =
    visibleIds.length > 0 &&
    visibleIds.every((id) => activeSelectedIds.includes(id));

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  const toggleSelectOne = (productId) => {
    setSelectedIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const openAddModal = () => {
    setEditingProductId(null);
    setFormState({
      ...EMPTY_FORM,
      sku: `VLT-NEW-${String(products.length + 1).padStart(3, '0')}`,
    });
    setFormErrors({});
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProductId(product.id);
    setFormState({
      name: product.name,
      sku: product.sku || '',
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      badge: product.badge || '',
      featured: Boolean(product.featured),
      image: product.image || '',
      description: product.description || '',
    });
    setFormErrors({});
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProductId(null);
    setFormErrors({});
  };

  const validateForm = () => {
    const errors = {};
    if (!formState.name.trim()) {
      errors.name = 'Product name is required.';
    }
    const priceValue = Number(formState.price);
    if (!Number.isFinite(priceValue) || priceValue <= 0) {
      errors.price = 'Enter a valid price greater than 0.';
    }
    const stockText = formState.stock.trim();
    const stockValue = Number(stockText);
    if (stockText === '' || !Number.isInteger(stockValue) || stockValue < 0) {
      errors.stock = 'Stock must be a whole number (0 or higher).';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    const today = new Date().toISOString().slice(0, 10);
    const nextRecord = {
      name: formState.name.trim(),
      sku: formState.sku.trim() || `VLT-SKU-${Date.now()}`,
      category: formState.category,
      price: Number(Number(formState.price).toFixed(2)),
      stock: Number(formState.stock),
      badge: formState.badge,
      featured: formState.featured,
      image: formState.image.trim() || FALLBACK_PRODUCT_IMAGE,
      description: formState.description.trim(),
      rating: 4.7,
      updatedAt: today,
    };

    if (editingProductId !== null) {
      const updated = products.map((item) =>
        item.id === editingProductId ? { ...item, ...nextRecord } : item
      );
      onSaveProducts(updated);
      onNotify?.(`Updated "${nextRecord.name}" in catalog.`, 'success');
    } else {
      const maxId = products.reduce((max, item) => Math.max(max, item.id), 0);
      onSaveProducts([{ id: maxId + 1, ...nextRecord }, ...products]);
      onNotify?.(`Added "${nextRecord.name}" to catalog.`, 'success');
    }

    closeModal();
  };

  const handleQuickStockAdjust = (product, delta) => {
    const today = new Date().toISOString().slice(0, 10);
    const nextStock = Math.max(0, (Number(product.stock) || 0) + delta);
    const updated = products.map((item) =>
      item.id === product.id
        ? { ...item, stock: nextStock, updatedAt: today }
        : item
    );
    onSaveProducts(updated);
    onNotify?.(
      `${product.name} stock updated to ${nextStock} unit${nextStock === 1 ? '' : 's'}.`,
      'info'
    );
  };

  const handleToggleFeatured = (product) => {
    const nextFeatured = !product.featured;
    const updated = products.map((item) =>
      item.id === product.id ? { ...item, featured: nextFeatured } : item
    );
    onSaveProducts(updated);
    onNotify?.(
      `${product.name} ${nextFeatured ? 'featured on storefront' : 'removed from featured'}.`,
      'info'
    );
  };

  const handleBulkRestock = () => {
    const today = new Date().toISOString().slice(0, 10);
    const updated = products.map((item) =>
      activeSelectedIds.includes(item.id)
        ? { ...item, stock: item.stock + 10, updatedAt: today }
        : item
    );
    onSaveProducts(updated);
    onNotify?.(
      `Added +10 stock to ${activeSelectedIds.length} selected product(s).`,
      'success'
    );
    setSelectedIds([]);
  };

  const handleBulkFeatured = (featuredValue) => {
    const updated = products.map((item) =>
      activeSelectedIds.includes(item.id)
        ? { ...item, featured: featuredValue }
        : item
    );
    onSaveProducts(updated);
    onNotify?.(
      `${activeSelectedIds.length} product(s) ${featuredValue ? 'marked Featured' : 'unfeatured'}.`,
      'info'
    );
    setSelectedIds([]);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.mode === 'bulk') {
      const count = activeSelectedIds.length;
      onSaveProducts(
        products.filter((item) => !activeSelectedIds.includes(item.id))
      );
      setSelectedIds([]);
      onNotify?.(`Removed ${count} selected product(s).`, 'info');
    } else if (deleteTarget.product) {
      const targetName = deleteTarget.product.name;
      onSaveProducts(
        products.filter((item) => item.id !== deleteTarget.product.id)
      );
      setSelectedIds((prev) =>
        prev.filter((id) => id !== deleteTarget.product.id)
      );
      onNotify?.(`Removed "${targetName}" from catalog.`, 'info');
    }
    setDeleteTarget(null);
  };

  const handleExportCsv = () => {
    downloadCsv(
      'volt-products.csv',
      ['ID', 'SKU', 'Name', 'Category', 'Price', 'Stock', 'Status', 'Featured'],
      filteredProducts.map((p) => [
        p.id,
        p.sku || '',
        p.name,
        p.category,
        p.price,
        p.stock,
        getStockStatus(p.stock),
        p.featured ? 'Yes' : 'No',
      ])
    );
    onNotify?.(
      `Exported ${filteredProducts.length} products to volt-products.csv.`,
      'success'
    );
  };

  const inStockCount = products.filter((p) => p.stock > 7).length;
  const lowStockCount = products.filter((p) => p.stock > 0 && p.stock <= 7).length;
  const outStockCount = products.filter((p) => p.stock <= 0).length;

  return (
    <section className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Products Management</h1>
          <p className="admin-page-subtitle">
            {products.length} total items • {inStockCount} in stock •{' '}
            {lowStockCount} low stock • {outStockCount} out of stock
          </p>
        </div>

        <div className="admin-page-actions">
          <Button variant="secondary" size="sm" onClick={handleExportCsv}>
            Export CSV
          </Button>
          <Button variant="secondary" size="sm" onClick={onResetProducts}>
            Reset Sample Data
          </Button>
          <Button variant="primary" onClick={openAddModal}>
            + Add Product
          </Button>
        </div>
      </div>

      <div className="admin-panel">
        <div className="admin-toolbar">
          <input
            type="search"
            className="admin-search-input"
            placeholder="Search by product name, SKU, or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search products"
          />

          <div className="admin-filter-group">
            <select
              className="admin-select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter by category"
            >
              <option value="All">All Categories</option>
              {availableCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <select
              className="admin-select"
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value)}
              aria-label="Filter by stock status"
            >
              <option value="All">All Stock Levels</option>
              <option value="In Stock">In Stock</option>
              <option value="Low Stock">Low Stock</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>

            <select
              className="admin-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
            >
              <option value="updated">Sort: Recently Updated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="stock-asc">Stock: Lowest First</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </div>

        {activeSelectedIds.length > 0 && (
          <div className="bulk-bar">
            <span className="bulk-bar__count">
              {activeSelectedIds.length} product
              {activeSelectedIds.length > 1 ? 's' : ''} selected
            </span>
            <div className="bulk-bar__actions">
              <Button variant="primary" size="sm" onClick={handleBulkRestock}>
                +10 Stock
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleBulkFeatured(true)}
              >
                Mark Featured
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleBulkFeatured(false)}
              >
                Unfeature
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => setDeleteTarget({ mode: 'bulk' })}
              >
                Delete Selected
              </Button>
            </div>
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <div className="empty-state">
            <h3>No products match your filters</h3>
            <p>Try clearing your search query or adding a new product.</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>
                    <input
                      type="checkbox"
                      className="table-checkbox"
                      checked={allVisibleSelected}
                      onChange={toggleSelectAll}
                      aria-label="Select all visible products"
                    />
                  </th>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock Control</th>
                  <th>Badge</th>
                  <th>Featured</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => {
                  const isChecked = activeSelectedIds.includes(product.id);
                  return (
                    <tr key={product.id}>
                      <td>
                        <input
                          type="checkbox"
                          className="table-checkbox"
                          checked={isChecked}
                          onChange={() => toggleSelectOne(product.id)}
                          aria-label={`Select ${product.name}`}
                        />
                      </td>
                      <td>
                        <div className="product-cell">
                          <img
                            src={product.image || FALLBACK_PRODUCT_IMAGE}
                            alt={product.name}
                            className="product-cell__img"
                            onError={(e) => {
                              e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                            }}
                          />
                          <div>
                            <div className="product-cell__name">
                              {product.name}
                            </div>
                            <div className="product-cell__sku">
                              {product.sku || `ID-${product.id}`}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="status-badge status-badge--neutral">
                          {product.category}
                        </span>
                      </td>
                      <td className="num-cell">
                        {formatCurrency(product.price)}
                      </td>
                      <td>
                        <div className="stock-stepper">
                          <button
                            type="button"
                            className="stock-stepper__btn"
                            disabled={product.stock <= 0}
                            onClick={() => handleQuickStockAdjust(product, -1)}
                            aria-label={`Decrease stock for ${product.name}`}
                          >
                            −
                          </button>
                          <span className={getStockBadgeClass(product.stock)}>
                            {getStockStatus(product.stock)} ({product.stock})
                          </span>
                          <button
                            type="button"
                            className="stock-stepper__btn"
                            onClick={() => handleQuickStockAdjust(product, 1)}
                            aria-label={`Increase stock for ${product.name}`}
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td>
                        {product.badge ? (
                          <span
                            className={`status-badge ${
                              product.badge === 'NEW'
                                ? 'status-badge--lime'
                                : 'status-badge--info'
                            }`}
                          >
                            {product.badge}
                          </span>
                        ) : (
                          <span className="product-cell__sku">Standard</span>
                        )}
                      </td>
                      <td>
                        <Button
                          variant={product.featured ? 'dark' : 'secondary'}
                          size="sm"
                          onClick={() => handleToggleFeatured(product)}
                        >
                          {product.featured ? 'Featured' : 'Hidden'}
                        </Button>
                      </td>
                      <td>
                        <div className="table-actions">
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => openEditModal(product)}
                          >
                            Edit
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() =>
                              setDeleteTarget({ mode: 'single', product })
                            }
                          >
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Product Modal */}
      {isModalOpen && (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <div className="admin-modal">
            <div className="admin-modal__header">
              <h2 className="admin-modal__title" id="product-modal-title">
                {editingProductId !== null ? 'Edit Product' : 'Add New Product'}
              </h2>
              <Button variant="ghost" size="sm" onClick={closeModal}>
                Close
              </Button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="admin-modal__body">
                <div className="form-grid">
                  <div className="form-field form-field--full">
                    <label htmlFor="prod-name">Product Name</label>
                    <input
                      id="prod-name"
                      type="text"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      placeholder="e.g., Soniq Pro Max"
                    />
                    {formErrors.name && (
                      <span className="form-error">{formErrors.name}</span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="prod-sku">SKU</label>
                    <input
                      id="prod-sku"
                      type="text"
                      value={formState.sku}
                      onChange={(e) =>
                        setFormState({ ...formState, sku: e.target.value })
                      }
                      placeholder="VLT-ELC-011"
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="prod-category">Category</label>
                    <select
                      id="prod-category"
                      value={formState.category}
                      onChange={(e) =>
                        setFormState({ ...formState, category: e.target.value })
                      }
                    >
                      {availableCategories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="prod-price">Price (USD)</label>
                    <input
                      id="prod-price"
                      type="number"
                      step="0.01"
                      min="0"
                      value={formState.price}
                      onChange={(e) =>
                        setFormState({ ...formState, price: e.target.value })
                      }
                      placeholder="149.00"
                    />
                    {formErrors.price && (
                      <span className="form-error">{formErrors.price}</span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="prod-stock">Stock Quantity</label>
                    <input
                      id="prod-stock"
                      type="number"
                      min="0"
                      step="1"
                      value={formState.stock}
                      onChange={(e) =>
                        setFormState({ ...formState, stock: e.target.value })
                      }
                      placeholder="20"
                    />
                    {formErrors.stock && (
                      <span className="form-error">{formErrors.stock}</span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="prod-badge">Storefront Badge</label>
                    <select
                      id="prod-badge"
                      value={formState.badge}
                      onChange={(e) =>
                        setFormState({ ...formState, badge: e.target.value })
                      }
                    >
                      <option value="">None (Standard)</option>
                      <option value="NEW">NEW</option>
                      <option value="POPULAR">POPULAR</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="prod-image">Image URL</label>
                    <input
                      id="prod-image"
                      type="url"
                      value={formState.image}
                      onChange={(e) =>
                        setFormState({ ...formState, image: e.target.value })
                      }
                      placeholder="https://images.unsplash.com/..."
                    />
                  </div>

                  <div className="form-field form-field--full">
                    <div className="modal-image-preview">
                      <img
                        src={formState.image.trim() || FALLBACK_PRODUCT_IMAGE}
                        alt="Product preview"
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                        }}
                      />
                      <div className="modal-image-preview__meta">
                        Live thumbnail preview (shown on Storefront &amp; Admin
                        tables)
                      </div>
                    </div>
                  </div>

                  <div className="form-field form-field--full">
                    <label htmlFor="prod-desc">Description</label>
                    <textarea
                      id="prod-desc"
                      rows={3}
                      value={formState.description}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          description: e.target.value,
                        })
                      }
                      placeholder="Short product summary shown on storefront cards and details..."
                    />
                  </div>

                  <div className="form-field form-field--full">
                    <label className="form-checkbox">
                      <input
                        type="checkbox"
                        checked={formState.featured}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            featured: e.target.checked,
                          })
                        }
                      />
                      <span>Feature on Storefront Homepage</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="admin-modal__footer">
                <Button variant="secondary" onClick={closeModal}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  {editingProductId !== null ? 'Save Changes' : 'Create Product'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
        >
          <div className="admin-modal">
            <div className="admin-modal__header">
              <h2 className="admin-modal__title" id="delete-modal-title">
                Confirm Removal
              </h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setDeleteTarget(null)}
              >
                Close
              </Button>
            </div>
            <div className="admin-modal__body">
              <p>
                {deleteTarget.mode === 'bulk'
                  ? `Are you sure you want to remove ${activeSelectedIds.length} selected product(s) from the catalog?`
                  : `Are you sure you want to remove "${deleteTarget.product?.name}" from the catalog?`}
              </p>
            </div>
            <div className="admin-modal__footer">
              <Button
                variant="secondary"
                onClick={() => setDeleteTarget(null)}
              >
                Cancel
              </Button>
              <Button variant="danger" onClick={confirmDelete}>
                Yes, Remove
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default ProductsManagement;
