import { useState } from 'react';
import Button from '../../components/Button';
import { getStockStatus, PRODUCT_CATEGORIES } from '../../data/products';
import {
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

function ProductsManagement({ products, onSaveProducts, onResetProducts }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [stockFilter, setStockFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [formState, setFormState] = useState(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState({});

  const filteredProducts = products.filter((product) => {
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
  });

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
    } else {
      const maxId = products.reduce((max, item) => Math.max(max, item.id), 0);
      onSaveProducts([{ id: maxId + 1, ...nextRecord }, ...products]);
    }

    closeModal();
  };

  const handleDelete = (product) => {
    const confirmed = window.confirm(
      `Remove "${product.name}" from the store catalog?`
    );
    if (!confirmed) return;
    onSaveProducts(products.filter((item) => item.id !== product.id));
  };

  const handleToggleFeatured = (productId) => {
    const updated = products.map((item) =>
      item.id === productId ? { ...item, featured: !item.featured } : item
    );
    onSaveProducts(updated);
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
              {PRODUCT_CATEGORIES.map((category) => (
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
          </div>
        </div>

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
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Badge</th>
                  <th>Featured</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id}>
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
                          <div className="product-cell__name">{product.name}</div>
                          <div className="product-cell__sku">{product.sku}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="status-badge status-badge--neutral">
                        {product.category}
                      </span>
                    </td>
                    <td className="num-cell">{formatCurrency(product.price)}</td>
                    <td>
                      <span className={getStockBadgeClass(product.stock)}>
                        {getStockStatus(product.stock)} ({product.stock})
                      </span>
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
                        onClick={() => handleToggleFeatured(product.id)}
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
                          onClick={() => handleDelete(product)}
                        >
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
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
                      placeholder="VLT-AUD-009"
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
                      {PRODUCT_CATEGORIES.map((category) => (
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
                      <span>Feature in Everyday Favorites on Homepage</span>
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
    </section>
  );
}

export default ProductsManagement;
