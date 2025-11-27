import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { toast } from 'react-toastify';
import '../styles/Checkout.css';

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [shippingAddress, setShippingAddress] = useState({
    fullName: user?.name || '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    phone: user?.phone || ''
  });

  const [paymentMethod, setPaymentMethod] = useState('');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  });
  const [selectedBank, setSelectedBank] = useState('');

  // Load Razorpay script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
    
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleAddressChange = (e) => {
    setShippingAddress({
      ...shippingAddress,
      [e.target.name]: e.target.value
    });
  };

  const handleCardChange = (e) => {
    let { name, value } = e.target;
    
    // Format card number with spaces
    if (name === 'cardNumber') {
      value = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
      value = value.substring(0, 19); // Limit to 16 digits + 3 spaces
    }
    
    // Format expiry date
    if (name === 'expiryDate') {
      value = value.replace(/\D/g, '');
      if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
      }
      value = value.substring(0, 5);
    }
    
    // Limit CVV to 3 digits
    if (name === 'cvv') {
      value = value.replace(/\D/g, '').substring(0, 3);
    }
    
    setCardDetails({
      ...cardDetails,
      [name]: value
    });
  };

  const taxPrice = cartTotal * 0.1;
  const shippingPrice = cartTotal > 100 ? 0 : 10;
  const totalPrice = cartTotal + taxPrice + shippingPrice;

  const handleRazorpayPayment = async () => {
    try {
      // Create Razorpay order
      const { data } = await api.post('/orders/razorpay/create', {
        amount: totalPrice
      });

      const options = {
        key: data.data.keyId,
        amount: data.data.amount,
        currency: data.data.currency,
        name: 'Event & E-commerce Platform',
        description: 'Order Payment',
        order_id: data.data.orderId,
        handler: async function (response) {
          try {
            // Prepare order data
            const orderItems = cart.map(item => ({
              itemType: item.type,
              item: item.id,
              name: item.name,
              quantity: item.quantity,
              price: item.price,
              image: item.image
            }));

            const orderData = {
              orderItems,
              shippingAddress,
              itemsPrice: cartTotal,
              taxPrice,
              shippingPrice,
              totalPrice
            };

            // Verify payment
            const verifyResponse = await api.post('/orders/razorpay/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              orderData
            });

            if (verifyResponse.data.success) {
              toast.success('Payment successful! Order placed.');
              clearCart();
              navigate('/orders');
            }
          } catch (error) {
            toast.error(error.response?.data?.message || 'Payment verification failed');
          }
        },
        prefill: {
          name: user?.name || '',
          email: user?.email || '',
          contact: shippingAddress.phone || ''
        },
        theme: {
          color: '#6B63FF'
        },
        modal: {
          ondismiss: function() {
            toast.info('Payment cancelled');
            setLoading(false);
          }
        }
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to initiate payment');
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate payment method selection
    if (!paymentMethod) {
      toast.error('Please select a payment method');
      return;
    }

    // Validate card details if card payment is selected
    if (paymentMethod === 'Card' && (!cardDetails.cardNumber || !cardDetails.expiryDate || !cardDetails.cvv || !cardDetails.cardholderName)) {
      toast.error('Please fill in all card details');
      return;
    }

    // Validate bank selection if net banking is selected
    if (paymentMethod === 'Net Banking' && !selectedBank) {
      toast.error('Please select a bank');
      return;
    }

    setLoading(true);

    // Handle Razorpay payment
    if (paymentMethod === 'Razorpay') {
      await handleRazorpayPayment();
      return;
    }

    try {
      const orderItems = cart.map(item => ({
        itemType: item.type,
        item: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        image: item.image
      }));

      const paymentDetails = {};
      
      if (paymentMethod === 'Card') {
        paymentDetails.cardLast4 = cardDetails.cardNumber.replace(/\s/g, '').slice(-4);
      } else if (paymentMethod === 'Net Banking') {
        paymentDetails.bank = selectedBank;
      }

      const orderData = {
        orderItems,
        shippingAddress,
        paymentMethod,
        paymentDetails,
        itemsPrice: cartTotal,
        taxPrice,
        shippingPrice,
        totalPrice
      };

      const response = await api.post('/orders', orderData);
      
      if (response.data.success) {
        toast.success('Order placed successfully!');
        clearCart();
        navigate('/orders');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <div className="container">
        <h1>Checkout</h1>

        <div className="checkout-content">
          <form onSubmit={handleSubmit} className="checkout-form">
            <div className="form-section">
              <h3>Shipping Address</h3>
              
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={shippingAddress.fullName}
                  onChange={handleAddressChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Street Address *</label>
                <input
                  type="text"
                  name="street"
                  value={shippingAddress.street}
                  onChange={handleAddressChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>City *</label>
                  <input
                    type="text"
                    name="city"
                    value={shippingAddress.city}
                    onChange={handleAddressChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>State *</label>
                  <input
                    type="text"
                    name="state"
                    value={shippingAddress.state}
                    onChange={handleAddressChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>ZIP Code *</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={shippingAddress.zipCode}
                    onChange={handleAddressChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Country *</label>
                  <input
                    type="text"
                    name="country"
                    value={shippingAddress.country}
                    onChange={handleAddressChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={shippingAddress.phone}
                  onChange={handleAddressChange}
                  required
                />
              </div>
            </div>

            <div className="form-section">
              <h3>Payment Method</h3>
              
              <div className="payment-methods">
                {/* Razorpay - All Payment Methods */}
                <div className="payment-category razorpay-section">
                  <h4>💳 Razorpay - All Payment Options</h4>
                  <label className={`payment-option-full razorpay-option ${paymentMethod === 'Razorpay' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Razorpay"
                      checked={paymentMethod === 'Razorpay'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <div className="razorpay-content">
                      <div className="razorpay-logo">
                        <strong>Razorpay</strong>
                      </div>
                      <div className="razorpay-info">
                        <p className="razorpay-description">Secure payments via Credit/Debit Cards, Net Banking, UPI, Wallets & more</p>
                        <div className="payment-icons">
                          <span>💳</span>
                          <span>🏦</span>
                          <span>📱</span>
                          <span>💰</span>
                          <span>🔒</span>
                        </div>
                      </div>
                    </div>
                  </label>
                  <p className="razorpay-note">✓ Safe & Secure | ✓ Instant Payment | ✓ Multiple Options</p>
                </div>

                {/* UPI Payments */}
                <div className="payment-category">
                  <h4>UPI Payment</h4>
                  <div className="payment-options-grid">
                    <label className={`payment-option-card ${paymentMethod === 'UPI-GooglePay' ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="UPI-GooglePay"
                        checked={paymentMethod === 'UPI-GooglePay'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <div className="payment-icon">💳</div>
                      <span>Google Pay</span>
                    </label>

                    <label className={`payment-option-card ${paymentMethod === 'UPI-PhonePe' ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="UPI-PhonePe"
                        checked={paymentMethod === 'UPI-PhonePe'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <div className="payment-icon">📱</div>
                      <span>PhonePe</span>
                    </label>

                    <label className={`payment-option-card ${paymentMethod === 'UPI-Paytm' ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="UPI-Paytm"
                        checked={paymentMethod === 'UPI-Paytm'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <div className="payment-icon">💰</div>
                      <span>Paytm</span>
                    </label>

                    <label className={`payment-option-card ${paymentMethod === 'UPI-BHIM' ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="UPI-BHIM"
                        checked={paymentMethod === 'UPI-BHIM'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <div className="payment-icon">🏦</div>
                      <span>BHIM UPI</span>
                    </label>
                  </div>
                </div>

                {/* Card Payments */}
                <div className="payment-category">
                  <h4>Credit/Debit/ATM Card</h4>
                  <label className={`payment-option-full ${paymentMethod === 'Card' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Card"
                      checked={paymentMethod === 'Card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <div className="card-logos">
                      <span className="card-type">💳 Visa</span>
                      <span className="card-type">💳 Mastercard</span>
                      <span className="card-type">💳 RuPay</span>
                    </div>
                  </label>

                  {paymentMethod === 'Card' && (
                    <div className="card-details-form">
                      <div className="form-group">
                        <label>Card Number *</label>
                        <input
                          type="text"
                          name="cardNumber"
                          placeholder="1234 5678 9012 3456"
                          value={cardDetails.cardNumber}
                          onChange={handleCardChange}
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label>Cardholder Name *</label>
                        <input
                          type="text"
                          name="cardholderName"
                          placeholder="Name on card"
                          value={cardDetails.cardholderName}
                          onChange={handleCardChange}
                          required
                        />
                      </div>

                      <div className="form-row">
                        <div className="form-group">
                          <label>Expiry Date *</label>
                          <input
                            type="text"
                            name="expiryDate"
                            placeholder="MM/YY"
                            value={cardDetails.expiryDate}
                            onChange={handleCardChange}
                            required
                          />
                        </div>

                        <div className="form-group">
                          <label>CVV *</label>
                          <input
                            type="text"
                            name="cvv"
                            placeholder="123"
                            value={cardDetails.cvv}
                            onChange={handleCardChange}
                            required
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Net Banking */}
                <div className="payment-category">
                  <h4>Net Banking</h4>
                  <label className={`payment-option-full ${paymentMethod === 'Net Banking' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Net Banking"
                      checked={paymentMethod === 'Net Banking'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span>🏦 Internet Banking</span>
                  </label>

                  {paymentMethod === 'Net Banking' && (
                    <div className="bank-selection">
                      <div className="form-group">
                        <label>Select Your Bank *</label>
                        <select
                          value={selectedBank}
                          onChange={(e) => setSelectedBank(e.target.value)}
                          required
                        >
                          <option value="">Choose a bank</option>
                          <option value="SBI">State Bank of India</option>
                          <option value="HDFC">HDFC Bank</option>
                          <option value="ICICI">ICICI Bank</option>
                          <option value="Axis">Axis Bank</option>
                          <option value="PNB">Punjab National Bank</option>
                          <option value="BOB">Bank of Baroda</option>
                          <option value="Canara">Canara Bank</option>
                          <option value="Union">Union Bank of India</option>
                          <option value="BOI">Bank of India</option>
                          <option value="Indian">Indian Bank</option>
                          <option value="IDBI">IDBI Bank</option>
                          <option value="Yes">Yes Bank</option>
                          <option value="Kotak">Kotak Mahindra Bank</option>
                          <option value="IndusInd">IndusInd Bank</option>
                          <option value="Other">Other Banks</option>
                        </select>
                      </div>
                    </div>
                  )}
                </div>

                {/* Cash on Delivery */}
                <div className="payment-category">
                  <h4>Cash Payment</h4>
                  <label className={`payment-option-full ${paymentMethod === 'Cash on Delivery' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Cash on Delivery"
                      checked={paymentMethod === 'Cash on Delivery'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span>💵 Cash on Delivery</span>
                  </label>
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary btn-place-order" 
              disabled={loading}
              style={{
                backgroundColor: '#6B63FF',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                padding: '12px 24px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                width: '100%',
                marginTop: '20px'
              }}
            >
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>

          <div className="order-summary">
            <h3>Order Summary</h3>
            
            <div className="summary-items">
              {cart.map(item => (
                <div key={`${item.id}-${item.type}`} className="summary-item">
                  <span>{item.name} x {item.quantity}</span>
                  <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="summary-totals">
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
              
              <div className="summary-row">
                <span>Tax (18% GST):</span>
                <span>₹{taxPrice.toLocaleString('en-IN')}</span>
              </div>
              
              <div className="summary-row">
                <span>Shipping:</span>
                <span>₹{shippingPrice.toLocaleString('en-IN')}</span>
              </div>
              
              <div className="summary-row total">
                <span>Total:</span>
                <span>₹{totalPrice.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
