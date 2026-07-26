import React, { createContext, useContext, useState } from 'react';
import { products as initialProducts } from './data/products';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [products] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([2]);
  const [user] = useState({ name: 'Alex Johnson', email: 'alex@lumina.ai', avatar: 'AJ' });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState('login');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [notification, setNotification] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 2800);
  };

  const addToCart = (product, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        showNotification(`${product.name} quantity updated!`);
        return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i);
      }
      showNotification(`${product.name} added to cart! 🛒`);
      return [...prev, { ...product, qty }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(i => i.id !== productId));
    showNotification('Item removed from cart');
  };

  const updateCartQty = (productId, qty) => {
    if (qty <= 0) { removeFromCart(productId); return; }
    setCart(prev => prev.map(i => i.id === productId ? { ...i, qty } : i));
  };

  const clearCart = () => {
    setCart([]);
    showNotification('Cart cleared');
  };

  const toggleWishlist = (productId) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        showNotification('Removed from wishlist');
        return prev.filter(id => id !== productId);
      }
      showNotification('Added to wishlist ❤️');
      return [...prev, productId];
    });
  };

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const login = (email, password) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoggedIn(true);
      setCurrentPage('home');
      setIsLoading(false);
      showNotification('Welcome back, Alex! ✨');
    }, 1200);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setCurrentPage('login');
    setCart([]);
  };

  const navigateTo = (page, product = null) => {
    if (product) setSelectedProduct(product);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredProducts = products.filter(p =>
    searchQuery === '' ||
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppContext.Provider value={{
      products, filteredProducts,
      cart, addToCart, removeFromCart, updateCartQty, clearCart, cartCount, cartTotal,
      wishlist, toggleWishlist,
      user, isLoggedIn, login, logout,
      currentPage, navigateTo,
      selectedProduct, setSelectedProduct,
      notification,
      searchQuery, setSearchQuery,
      isLoading,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
