// Sample product data for e-commerce website
const products = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    description: "Premium noise-cancelling headphones with 30-hour battery life",
    price: 89.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    rating: 4.5,
    stock: 15,
    featured: true
  },
  {
    id: 2,
    name: "Smart Watch Series 5",
    description: "Fitness tracker with heart rate monitor and GPS",
    price: 199.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    rating: 4.3,
    stock: 8,
    featured: true
  },
  {
    id: 3,
    name: "Classic Leather Backpack",
    description: "Durable water-resistant backpack with laptop compartment",
    price: 59.99,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w-400&h=400&fit=crop",
    rating: 4.7,
    stock: 20,
    featured: false
  },
  {
    id: 4,
    name: "Organic Cotton T-Shirt",
    description: "Comfortable 100% organic cotton t-shirt in various colors",
    price: 24.99,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    rating: 4.2,
    stock: 30,
    featured: false
  },
  {
    id: 5,
    name: "Coffee Maker Deluxe",
    description: "Programmable coffee maker with thermal carafe",
    price: 79.99,
    category: "Home",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop",
    rating: 4.6,
    stock: 12,
    featured: true
  },
  {
    id: 6,
    name: "Yoga Mat Premium",
    description: "Non-slip eco-friendly yoga mat with carrying strap",
    price: 34.99,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400&h=400&fit=crop",
    rating: 4.4,
    stock: 25,
    featured: false
  },
  {
    id: 7,
    name: "Wireless Gaming Mouse",
    description: "Ergonomic gaming mouse with RGB lighting",
    price: 49.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop",
    rating: 4.1,
    stock: 18,
    featured: false
  },
  {
    id: 8,
    name: "Desk Lamp with Wireless Charger",
    description: "LED desk lamp with built-in wireless charging pad",
    price: 44.99,
    category: "Home",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop",
    rating: 4.8,
    stock: 10,
    featured: true
  },
  {
    id: 9,
    name: "Running Shoes",
    description: "Lightweight running shoes with cushioned soles",
    price: 89.99,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    rating: 4.5,
    stock: 22,
    featured: false
  },
  {
    id: 10,
    name: "Portable Power Bank",
    description: "20000mAh power bank with fast charging",
    price: 39.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=400&fit=crop",
    rating: 4.0,
    stock: 35,
    featured: false
  }
];

// Get all products
export const getAllProducts = () => {
  return products;
};

// Get featured products
export const getFeaturedProducts = () => {
  return products.filter(product => product.featured);
};

// Get products by category
export const getProductsByCategory = (category) => {
  return products.filter(product => product.category === category);
};

// Get product by ID
export const getProductById = (id) => {
  return products.find(product => product.id === id);
};

// Search products
export const searchProducts = (query) => {
  const searchTerm = query.toLowerCase();
  return products.filter(product => 
    product.name.toLowerCase().includes(searchTerm) ||
    product.description.toLowerCase().includes(searchTerm) ||
    product.category.toLowerCase().includes(searchTerm)
  );
};

// Get all categories
export const getAllCategories = () => {
  const categories = [...new Set(products.map(product => product.category))];
  return categories;
};

export default products;