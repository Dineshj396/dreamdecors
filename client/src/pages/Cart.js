import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaMinus, FaPlus, FaShoppingBag } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import '../styles/Cart.css';

const Cart = () => {
  const { cart, cartTotal, removeFromCart, updateQuantity } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleRemove = (itemId, type) => {
    removeFromCart(itemId, type);
    toast.info('Item removed from cart');
  };

  const handleQuantityChange = (itemId, type, currentQty, change) => {
    const newQty = currentQty + change;
    if (newQty > 0) {
      updateQuantity(itemId, type, newQty);
    }
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      toast.info('Please login to proceed with checkout');
      navigate('/login', { state: { from: { pathname: '/checkout' } } });
    } else {
      navigate('/checkout');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart">
            <FaShoppingBag size={80} />
            <h2>Your cart is empty</h2>
            <p>Add some items to get started!</p>
            <div className="empty-cart-buttons">
              <Link to="/events" className="btn btn-primary">Browse Events</Link>
              <Link to="/products" className="btn btn-secondary">Shop Products</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1>Shopping Cart</h1>
        
        <div className="cart-content">
          <div className="cart-items">
            {cart.map(item => (
              <div key={`${item.id}-${item.type}`} className="cart-item">
                <img src={item.image || '/placeholder.svg'} alt={item.name} />
                
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p className="item-type">{item.type === 'event' ? 'Event Ticket' : 'Product'}</p>
                  <p className="item-price">₹{item.price.toFixed(2)}</p>
                </div>

                <div className="quantity-control">
                  <button
                    onClick={() => handleQuantityChange(item.id, item.type, item.quantity, -1)}
                    disabled={item.quantity <= 1}
                  >
                    <FaMinus />
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(item.id, item.type, item.quantity, 1)}
                    disabled={item.quantity >= item.stock}
                  >
                    <FaPlus />
                  </button>
                </div>

                <div className="cart-item-total">
                  <p>₹{(item.price * item.quantity).toFixed(2)}</p>
                </div>

                <button
                  className="btn-remove"
                  onClick={() => handleRemove(item.id, item.type)}
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>₹{cartTotal.toFixed(2)}</span>
            </div>
            
            <div className="summary-row">
              <span>Tax (10%):</span>
              <span>₹{(cartTotal * 0.1).toFixed(2)}</span>
            </div>
            
            <div className="summary-row">
              <span>Shipping:</span>
              <span>₹{(cartTotal > 100 ? 0 : 10).toFixed(2)}</span>
            </div>
            
            <div className="summary-row total">
              <span>Total:</span>
              <span>₹{(cartTotal + cartTotal * 0.1 + (cartTotal > 100 ? 0 : 10)).toFixed(2)}</span>
            </div>

            {cartTotal > 100 && (
              <p className="free-shipping-note">🎉 You get free shipping!</p>
            )}

            <button className="btn btn-primary btn-checkout" onClick={handleCheckout}>
              {isAuthenticated ? 'Proceed to Checkout' : 'Login to Checkout'}
            </button>

            <Link to="/products" className="continue-shopping">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
