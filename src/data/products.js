export const PRODUCTS_STORAGE_KEY = 'volt_admin_products';

export const PRODUCT_CATEGORIES = [
  'Electronics',
  'Fashion',
  'Home',
  'Sports',
  'Audio',
  'Wearables',
  'Accessories',
];

export const initialProducts = [
  {
    id: 1,
    sku: 'VLT-ELC-001',
    name: 'Wireless Bluetooth Headphones',
    description:
      'Premium noise-cancelling headphones with 30-hour battery life',
    price: 89.99,
    category: 'Electronics',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    rating: 4.5,
    stock: 15,
    badge: 'POPULAR',
    featured: true,
    updatedAt: '2026-12-08',
  },
  {
    id: 2,
    sku: 'VLT-ELC-002',
    name: 'Smart Watch Series 5',
    description: 'Fitness tracker with heart rate monitor and GPS',
    price: 199.99,
    category: 'Electronics',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    rating: 4.3,
    stock: 6,
    badge: 'NEW',
    featured: true,
    updatedAt: '2026-12-10',
  },
  {
    id: 3,
    sku: 'VLT-FSH-003',
    name: 'Classic Leather Backpack',
    description:
      'Durable water-resistant backpack with laptop compartment',
    price: 59.99,
    category: 'Fashion',
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    rating: 4.7,
    stock: 20,
    badge: '',
    featured: false,
    updatedAt: '2026-12-06',
  },
  {
    id: 4,
    sku: 'VLT-FSH-004',
    name: 'Organic Cotton T-Shirt',
    description:
      'Comfortable 100% organic cotton t-shirt in various colors',
    price: 24.99,
    category: 'Fashion',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    rating: 4.2,
    stock: 30,
    badge: '',
    featured: false,
    updatedAt: '2026-12-05',
  },
  {
    id: 5,
    sku: 'VLT-HOM-005',
    name: 'Coffee Maker Deluxe',
    description: 'Programmable coffee maker with thermal carafe',
    price: 79.99,
    category: 'Home',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop',
    rating: 4.6,
    stock: 12,
    badge: 'POPULAR',
    featured: true,
    updatedAt: '2026-12-09',
  },
  {
    id: 6,
    sku: 'VLT-SPT-006',
    name: 'Yoga Mat Premium',
    description: 'Non-slip eco-friendly yoga mat with carrying strap',
    price: 34.99,
    category: 'Sports',
    image:
      'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400&h=400&fit=crop',
    rating: 4.4,
    stock: 25,
    badge: '',
    featured: false,
    updatedAt: '2026-12-04',
  },
  {
    id: 7,
    sku: 'VLT-ELC-007',
    name: 'Wireless Gaming Mouse',
    description: 'Ergonomic gaming mouse with RGB lighting',
    price: 49.99,
    category: 'Electronics',
    image:
      'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop',
    rating: 4.1,
    stock: 4,
    badge: 'NEW',
    featured: false,
    updatedAt: '2026-12-11',
  },
  {
    id: 8,
    sku: 'VLT-HOM-008',
    name: 'Desk Lamp with Wireless Charger',
    description: 'LED desk lamp with built-in wireless charging pad',
    price: 44.99,
    category: 'Home',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop',
    rating: 4.8,
    stock: 0,
    badge: '',
    featured: true,
    updatedAt: '2026-12-07',
  },
  {
    id: 9,
    sku: 'VLT-SPT-009',
    name: 'Running Shoes',
    description: 'Lightweight running shoes with cushioned soles',
    price: 89.99,
    category: 'Sports',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    rating: 4.5,
    stock: 22,
    badge: '',
    featured: false,
    updatedAt: '2026-12-03',
  },
  {
    id: 10,
    sku: 'VLT-ELC-010',
    name: 'Portable Power Bank',
    description: '20000mAh power bank with fast charging',
    price: 39.99,
    category: 'Electronics',
    image:
      'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=400&fit=crop',
    rating: 4.0,
    stock: 5,
    badge: '',
    featured: false,
    updatedAt: '2026-12-02',
  },
];

export function getStoredProducts() {
  try {
    const raw = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback to initial seed data if localStorage is unavailable or malformed
  }
  saveStoredProducts(initialProducts);
  return initialProducts;
}

export function saveStoredProducts(products) {
  try {
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('productsUpdated'));
  }
}

export function adjustProductsStock(items, direction = -1) {
  if (!Array.isArray(items) || items.length === 0) return getStoredProducts();
  const current = getStoredProducts();
  const today = new Date().toISOString().slice(0, 10);
  const deltaById = new Map();

  items.forEach((item) => {
    const id = Number(item.productId);
    const qty = Number(item.qty) || 0;
    if (id && qty > 0) {
      deltaById.set(id, (deltaById.get(id) || 0) + qty * direction);
    }
  });

  const next = current.map((product) => {
    const delta = deltaById.get(product.id);
    if (!delta) return product;
    return {
      ...product,
      stock: Math.max(0, (Number(product.stock) || 0) + delta),
      updatedAt: today,
    };
  });

  saveStoredProducts(next);
  return next;
}

export function resetStoredProducts() {
  saveStoredProducts(initialProducts);
  return initialProducts;
}

export function getStockStatus(stock) {
  if (stock <= 0) return 'Out of Stock';
  if (stock <= 7) return 'Low Stock';
  return 'In Stock';
}

// Storefront helper exports (used by Home, Products, and ProductDetails)
export const getAllProducts = () => {
  return getStoredProducts();
};

export const getFeaturedProducts = () => {
  return getStoredProducts().filter((product) => product.featured);
};

export const getProductsByCategory = (category) => {
  return getStoredProducts().filter((product) => product.category === category);
};

export const getProductById = (id) => {
  return getStoredProducts().find((product) => product.id === id);
};

export const searchProducts = (query) => {
  const searchTerm = query.toLowerCase();
  return getStoredProducts().filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm)
  );
};

export const getAllCategories = () => {
  return [...new Set(getStoredProducts().map((product) => product.category))];
};

export default initialProducts;
