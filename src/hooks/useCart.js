import { useState, useEffect, useCallback } from 'react';

export const useCart = () => {
  const [cart, setCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);

  // Load cart from localStorage on initial render
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(savedCart);
    updateCartMetrics(savedCart);
  }, []);

  // Listen for cart updates from other tabs
  useEffect(() => {
    const handleStorageChange = () => {
      const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
      setCart(savedCart);
      updateCartMetrics(savedCart);
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('cartUpdated', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('cartUpdated', handleStorageChange);
    };
  }, []);

  const updateCartMetrics = useCallback((cartItems) => {
    const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    setCartCount(count);
    setCartTotal(parseFloat(total.toFixed(2)));
  }, []);

  const saveCart = useCallback((cartItems) => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
    setCart(cartItems);
    updateCartMetrics(cartItems);
    
    // Dispatch event to notify other components
    const event = new Event('cartUpdated');
    window.dispatchEvent(event);
  }, [updateCartMetrics]);

  const addToCart = useCallback((product, quantity = 1) => {
    const currentCart = [...cart];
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
    
    saveCart(currentCart);
    return currentCart;
  }, [cart, saveCart]);

  const removeFromCart = useCallback((productId) => {
    const currentCart = cart.filter(item => item.id !== productId);
    saveCart(currentCart);
    return currentCart;
  }, [cart, saveCart]);

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      return removeFromCart(productId);
    }
    
    const currentCart = cart.map(item => 
      item.id === productId ? { ...item, quantity } : item
    );
    saveCart(currentCart);
    return currentCart;
  }, [cart, saveCart, removeFromCart]);

  const clearCart = useCallback(() => {
    saveCart([]);
  }, [saveCart]);

  const isInCart = useCallback((productId) => {
    return cart.some(item => item.id === productId);
  }, [cart]);

  const getCartItem = useCallback((productId) => {
    return cart.find(item => item.id === productId);
  }, [cart]);

  return {
    cart,
    cartCount,
    cartTotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
    getCartItem,
    saveCart
  };
};