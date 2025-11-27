import React, { createContext, useState, useEffect, useContext } from 'react';
import {
  getCartFromStorage,
  saveCartToStorage,
  clearCartFromStorage,
  addToCart as addToCartUtil,
  removeFromCart as removeFromCartUtil,
  updateCartQuantity as updateCartQuantityUtil,
  calculateCartTotal,
  getCartItemCount
} from '../utils/cartUtils';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);

  useEffect(() => {
    loadCart();
  }, []);

  useEffect(() => {
    setCartCount(getCartItemCount());
    setCartTotal(calculateCartTotal());
  }, [cart]);

  const loadCart = () => {
    const storedCart = getCartFromStorage();
    setCart(storedCart);
  };

  const addToCart = (item, type = 'product') => {
    const updatedCart = addToCartUtil(item, type);
    setCart(updatedCart);
    return updatedCart;
  };

  const removeFromCart = (itemId, type) => {
    const updatedCart = removeFromCartUtil(itemId, type);
    setCart(updatedCart);
    return updatedCart;
  };

  const updateQuantity = (itemId, type, quantity) => {
    const updatedCart = updateCartQuantityUtil(itemId, type, quantity);
    setCart(updatedCart);
    return updatedCart;
  };

  const clearCart = () => {
    clearCartFromStorage();
    setCart([]);
  };

  const isInCart = (itemId, type) => {
    return cart.some(item => item.id === itemId && item.type === type);
  };

  const getItemQuantity = (itemId, type) => {
    const item = cart.find(i => i.id === itemId && i.type === type);
    return item ? item.quantity : 0;
  };

  const value = {
    cart,
    cartCount,
    cartTotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
    getItemQuantity
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
