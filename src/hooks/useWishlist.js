import { useState, useEffect, useCallback } from 'react';

export const useWishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [wishlistCount, setWishlistCount] = useState(0);

  // Load wishlist from localStorage on initial render
  useEffect(() => {
    const savedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    setWishlist(savedWishlist);
    setWishlistCount(savedWishlist.length);
  }, []);

  // Listen for wishlist updates from other tabs
  useEffect(() => {
    const handleStorageChange = () => {
      const savedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
      setWishlist(savedWishlist);
      setWishlistCount(savedWishlist.length);
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('wishlistUpdated', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('wishlistUpdated', handleStorageChange);
    };
  }, []);

  const saveWishlist = useCallback((wishlistItems) => {
    localStorage.setItem('wishlist', JSON.stringify(wishlistItems));
    setWishlist(wishlistItems);
    setWishlistCount(wishlistItems.length);
    
    // Dispatch event to notify other components
    const event = new Event('wishlistUpdated');
    window.dispatchEvent(event);
  }, []);

  const addToWishlist = useCallback((product) => {
    const currentWishlist = [...wishlist];
    
    // Check if product already exists in wishlist
    if (!currentWishlist.some(item => item.id === product.id)) {
      currentWishlist.push(product);
      saveWishlist(currentWishlist);
    }
    
    return currentWishlist;
  }, [wishlist, saveWishlist]);

  const removeFromWishlist = useCallback((productId) => {
    const currentWishlist = wishlist.filter(item => item.id !== productId);
    saveWishlist(currentWishlist);
    return currentWishlist;
  }, [wishlist, saveWishlist]);

  const toggleWishlist = useCallback((product) => {
    const isInWishlist = wishlist.some(item => item.id === product.id);
    
    if (isInWishlist) {
      return removeFromWishlist(product.id);
    } else {
      return addToWishlist(product);
    }
  }, [wishlist, addToWishlist, removeFromWishlist]);

  const clearWishlist = useCallback(() => {
    saveWishlist([]);
  }, [saveWishlist]);

  const isInWishlist = useCallback((productId) => {
    return wishlist.some(item => item.id === productId);
  }, [wishlist]);

  const getWishlistItem = useCallback((productId) => {
    return wishlist.find(item => item.id === productId);
  }, [wishlist]);

  const moveToCart = useCallback((productId, addToCartFunc) => {
    const item = getWishlistItem(productId);
    if (item && addToCartFunc) {
      addToCartFunc(item);
      removeFromWishlist(productId);
    }
  }, [getWishlistItem, removeFromWishlist]);

  return {
    wishlist,
    wishlistCount,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    clearWishlist,
    isInWishlist,
    getWishlistItem,
    moveToCart,
    saveWishlist
  };
};