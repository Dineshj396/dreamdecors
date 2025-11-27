// Get cart from localStorage
export const getCartFromStorage = () => {
  const cart = localStorage.getItem('cart');
  return cart ? JSON.parse(cart) : [];
};

// Save cart to localStorage
export const saveCartToStorage = (cart) => {
  localStorage.setItem('cart', JSON.stringify(cart));
};

// Clear cart from localStorage
export const clearCartFromStorage = () => {
  localStorage.removeItem('cart');
};

// Add item to cart
export const addToCart = (item, type = 'product') => {
  const cart = getCartFromStorage();
  const existingItem = cart.find(
    (i) => i.id === item._id && i.type === type
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: item._id,
      name: item.name || item.title,
      price: item.price,
      image: item.images?.[0] || '',
      quantity: 1,
      type: type,
      stock: item.stock || item.availableTickets
    });
  }

  saveCartToStorage(cart);
  return cart;
};

// Remove item from cart
export const removeFromCart = (itemId, type) => {
  const cart = getCartFromStorage();
  const updatedCart = cart.filter(
    (item) => !(item.id === itemId && item.type === type)
  );
  saveCartToStorage(updatedCart);
  return updatedCart;
};

// Update item quantity
export const updateCartQuantity = (itemId, type, quantity) => {
  const cart = getCartFromStorage();
  const item = cart.find((i) => i.id === itemId && i.type === type);
  
  if (item) {
    if (quantity <= 0) {
      return removeFromCart(itemId, type);
    }
    item.quantity = quantity;
    saveCartToStorage(cart);
  }
  
  return cart;
};

// Calculate cart total
export const calculateCartTotal = () => {
  const cart = getCartFromStorage();
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
};

// Get cart item count
export const getCartItemCount = () => {
  const cart = getCartFromStorage();
  return cart.reduce((count, item) => count + item.quantity, 0);
};
