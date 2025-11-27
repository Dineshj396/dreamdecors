import React from 'react';
import { FaTruck, FaBox, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import '../styles/InfoPage.css';

const Shipping = () => {
  return (
    <div className="info-page">
      <section className="info-hero">
        <div className="container">
          <h1>Shipping Policy</h1>
          <p>Everything you need to know about our shipping process</p>
        </div>
      </section>

      <section className="info-content">
        <div className="container">
          <div className="info-grid">
            <div className="info-main">
              <div className="info-section">
                <h2>Shipping Methods</h2>
                <p>We offer multiple shipping options to meet your needs:</p>
                
                <div className="shipping-options">
                  <div className="shipping-card">
                    <FaTruck className="shipping-icon" />
                    <h3>Standard Delivery</h3>
                    <p className="shipping-time">5-7 Business Days</p>
                    <p>Free shipping on orders above ₹1000</p>
                  </div>
                  
                  <div className="shipping-card">
                    <FaBox className="shipping-icon" />
                    <h3>Express Delivery</h3>
                    <p className="shipping-time">2-3 Business Days</p>
                    <p>Additional charges apply</p>
                  </div>
                  
                  <div className="shipping-card">
                    <FaClock className="shipping-icon" />
                    <h3>Same Day Delivery</h3>
                    <p className="shipping-time">Within 24 Hours</p>
                    <p>Available in select cities</p>
                  </div>
                </div>
              </div>

              <div className="info-section">
                <h2>Shipping Charges</h2>
                <ul>
                  <li><strong>Orders above ₹1000:</strong> Free standard shipping</li>
                  <li><strong>Orders below ₹1000:</strong> ₹50 shipping charge</li>
                  <li><strong>Express delivery:</strong> Additional ₹100</li>
                  <li><strong>Same-day delivery:</strong> Additional ₹200</li>
                </ul>
              </div>

              <div className="info-section">
                <h2>Delivery Areas</h2>
                <p>We currently deliver to the following locations:</p>
                <ul>
                  <li>All major cities across India</li>
                  <li>Tier 2 and Tier 3 cities (standard delivery only)</li>
                  <li>Rural areas may take additional 2-3 days</li>
                  <li>Check availability by entering your pincode at checkout</li>
                </ul>
              </div>

              <div className="info-section">
                <h2>Order Processing Time</h2>
                <p>Orders are typically processed within 1-2 business days. Orders placed on weekends or holidays will be processed on the next business day.</p>
                <ul>
                  <li>Order confirmation sent immediately via email</li>
                  <li>Processing begins within 24 hours</li>
                  <li>Tracking details shared once shipped</li>
                  <li>Delivery updates via SMS and email</li>
                </ul>
              </div>

              <div className="info-section">
                <h2>Order Tracking</h2>
                <p>Once your order is shipped, you will receive a tracking number via email and SMS. You can track your order by:</p>
                <ul>
                  <li>Visiting the "My Orders" section in your account</li>
                  <li>Using the tracking number on our courier partner's website</li>
                  <li>Contacting our customer support team</li>
                </ul>
              </div>

              <div className="info-section">
                <h2>Shipping Restrictions</h2>
                <ul>
                  <li>We do not ship to PO Box addresses</li>
                  <li>Some remote areas may not be serviceable</li>
                  <li>Heavy or oversized items may require special handling</li>
                  <li>Event tickets are delivered electronically only</li>
                </ul>
              </div>

              <div className="info-section">
                <h2>International Shipping</h2>
                <p>Currently, we only ship within India. International shipping will be available soon. Stay tuned for updates!</p>
              </div>
            </div>

            <div className="info-sidebar">
              <div className="sidebar-card">
                <FaMapMarkerAlt className="sidebar-icon" />
                <h3>Track Your Order</h3>
                <p>Login to your account to track your order status in real-time.</p>
              </div>

              <div className="sidebar-card">
                <FaTruck className="sidebar-icon" />
                <h3>Need Help?</h3>
                <p>Contact our support team for any shipping-related queries.</p>
                <p><strong>Email:</strong> shipping@dreamdecors.com</p>
                <p><strong>Phone:</strong> +91 123 456 7890</p>
              </div>

              <div className="sidebar-card">
                <h3>Quick Links</h3>
                <ul className="sidebar-links">
                  <li><a href="/returns">Return Policy</a></li>
                  <li><a href="/faq">FAQs</a></li>
                  <li><a href="/contact">Contact Us</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Shipping;
