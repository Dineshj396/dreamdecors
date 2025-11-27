import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { FaBox, FaShippingFast, FaCheckCircle, FaClock } from 'react-icons/fa';
import api from '../utils/api';
import Loading from '../components/Loading';
import '../styles/Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await api.get('/orders/myorders');
      setOrders(response.data.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <FaClock />;
      case 'processing':
        return <FaBox />;
      case 'shipped':
        return <FaShippingFast />;
      case 'delivered':
        return <FaCheckCircle />;
      default:
        return <FaClock />;
    }
  };

  const getStatusClass = (status) => {
    return `status-badge status-${status}`;
  };

  if (loading) return <Loading />;

  return (
    <div className="orders-page">
      <div className="container">
        <h1>My Orders</h1>

        {orders.length === 0 ? (
          <div className="no-orders">
            <FaBox size={80} />
            <h2>No orders yet</h2>
            <p>Start shopping to see your orders here!</p>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <div key={order._id} className="order-card">
                <div className="order-header">
                  <div className="order-info">
                    <h3>Order #{order._id.slice(-8).toUpperCase()}</h3>
                    <p className="order-date">
                      Placed on {format(new Date(order.createdAt), 'MMM dd, yyyy')}
                    </p>
                  </div>
                  <div className={getStatusClass(order.orderStatus)}>
                    {getStatusIcon(order.orderStatus)}
                    <span>{order.orderStatus.toUpperCase()}</span>
                  </div>
                </div>

                <div className="order-items">
                  {order.orderItems.map((item, index) => (
                    <div key={index} className="order-item">
                      <img src={item.image || '/placeholder.svg'} alt={item.name} />
                      <div className="order-item-details">
                        <h4>{item.name}</h4>
                        <p>Quantity: {item.quantity}</p>
                        <p className="item-type">{item.itemType === 'event' ? 'Event Ticket' : 'Product'}</p>
                      </div>
                      <div className="order-item-price">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-footer">
                  <div className="order-address">
                    <h4>Shipping Address</h4>
                    <p>{order.shippingAddress.fullName}</p>
                    <p>{order.shippingAddress.street}</p>
                    <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                    <p>{order.shippingAddress.country}</p>
                  </div>

                  <div className="order-summary">
                    <div className="summary-row">
                      <span>Payment Method:</span>
                      <span>{order.paymentMethod}</span>
                    </div>
                    <div className="summary-row">
                      <span>Payment Status:</span>
                      <span className={`payment-${order.paymentStatus}`}>
                        {order.paymentStatus.toUpperCase()}
                      </span>
                    </div>
                    <div className="summary-row total">
                      <span>Total Amount:</span>
                      <span>₹{order.totalPrice.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
