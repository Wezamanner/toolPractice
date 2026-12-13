export const PRODUCTS_STORAGE_KEY = 'volt_admin_products';

export const PRODUCT_CATEGORIES = [
  'Audio',
  'Wearables',
  'Cameras',
  'Keyboards',
  'Accessories',
];

export const initialProducts = [
  {
    id: 1,
    sku: 'VLT-AUD-001',
    name: 'Soniq Pro',
    description:
      'Flagship wireless active noise-cancelling headphones with 40-hour battery life and spatial audio.',
    price: 249.0,
    category: 'Audio',
    stock: 24,
    badge: 'POPULAR',
    featured: true,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    updatedAt: '2026-12-08',
  },
  {
    id: 2,
    sku: 'VLT-AUD-002',
    name: 'Air Mini',
    description:
      'Compact true wireless earbuds with adaptive transparency mode and pocketable USB-C charging case.',
    price: 89.0,
    category: 'Audio',
    stock: 42,
    badge: 'NEW',
    featured: true,
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop',
    updatedAt: '2026-12-10',
  },
  {
    id: 3,
    sku: 'VLT-WRB-003',
    name: 'Pulse Watch',
    description:
      'AMOLED smart fitness watch with dual-band GPS, continuous heart-rate tracking, and 7-day battery.',
    price: 179.0,
    category: 'Wearables',
    stock: 6,
    badge: 'NEW',
    featured: true,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    updatedAt: '2026-12-11',
  },
  {
    id: 4,
    sku: 'VLT-AUD-004',
    name: 'Boom Go',
    description:
      'IP67 waterproof portable Bluetooth speaker engineered for rich 360-degree outdoor sound.',
    price: 69.0,
    category: 'Audio',
    stock: 19,
    badge: 'POPULAR',
    featured: true,
    rating: 4.6,
    image:
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
    updatedAt: '2026-12-05',
  },
  {
    id: 5,
    sku: 'VLT-KEY-005',
    name: 'Type One',
    description:
      'Hot-swappable wireless 75% mechanical keyboard with machined aluminum frame and tactile switches.',
    price: 159.0,
    category: 'Keyboards',
    stock: 4,
    badge: 'NEW',
    featured: false,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop',
    updatedAt: '2026-12-09',
  },
  {
    id: 6,
    sku: 'VLT-CAM-006',
    name: 'Focus Mini',
    description:
      'Pocketable 24MP mirrorless travel camera with fast hybrid autofocus and 4K60 video capture.',
    price: 389.0,
    category: 'Cameras',
    stock: 0,
    badge: '',
    featured: false,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop',
    updatedAt: '2026-12-04',
  },
  {
    id: 7,
    sku: 'VLT-ACC-007',
    name: 'Volt Dock 65W',
    description:
      'GaN fast-charging desktop hub with 3 USB-C PD ports and braided magnetic cable.',
    price: 54.0,
    category: 'Accessories',
    stock: 31,
    badge: '',
    featured: false,
    rating: 4.5,
    image:
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&h=400&fit=crop',
    updatedAt: '2026-12-02',
  },
  {
    id: 8,
    sku: 'VLT-ACC-008',
    name: 'Nomad Desk Mat',
    description:
      'Water-repellent merino wool & vegan leather desk pad built for clean everyday workspaces.',
    price: 39.0,
    category: 'Accessories',
    stock: 5,
    badge: '',
    featured: false,
    rating: 4.4,
    image:
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop',
    updatedAt: '2026-12-01',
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

export default initialProducts;
