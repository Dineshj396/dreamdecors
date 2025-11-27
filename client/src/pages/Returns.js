import React from 'react';
import { FaUndo, FaCheckCircle, FaTimesCircle, FaExclamationTriangle } from 'react-icons/fa';
import '../styles/InfoPage.css';

const Returns = () => {
  return (
    <div className="info-page">
      <section className="info-hero">
        <div className="container">
          <h1>Returns & Refund Policy</h1>
          <p>Easy returns and hassle-free refunds</p>
        </div>
      </section>

      <section className="info-content">
        <div className="container">
          <div className="info-grid">
            <div className="info-main">
              <div className="info-section">
                <h2>Return Policy Overview</h2>
                <p>We want you to be completely satisfied with your purchase. If you're not happy with your order, we accept returns within 7 days of delivery.</p>
              </div>

              <div className="info-section">
                <h2>Eligibility for Returns</h2>
                <div className="eligibility-grid">
                  <div className="eligibility-card eligible">
                    <FaCheckCircle className="eligibility-icon" />
                    <h3>Returnable Items</h3>
                    <ul>
                      <li>Unused products in original packaging</li>
                      <li>Items with all tags and labels intact</li>
                      <li>Products with original invoice</li>
                      <li>Defective or damaged items</li>
                      <li>Wrong items delivered</li>
                    </ul>
                  </div>

                  <div className="eligibility-card not-eligible">
                    <FaTimesCircle className="eligibility-icon" />
                    <h3>Non-Returnable Items</h3>
                    <ul>
                      <li>Event tickets (all sales final)</li>
                      <li>Customized or personalized products</li>
                      <li>Perishable items</li>
                      <li>Products on sale/clearance</li>
                      <li>Items without original packaging</li>
                      <li>Used or damaged products</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="info-section">
                <h2>How to Return an Item</h2>
                <div className="return-steps">
                  <div className="step">
                    <div className="step-number">1</div>
                    <div className="step-content">
                      <h3>Initiate Return Request</h3>
                      <p>Log in to your account, go to "My Orders", select the item you want to return, and click "Return Item".</p>
                    </div>
                  </div>

                  <div className="step">
                    <div className="step-number">2</div>
                    <div className="step-content">
                      <h3>Select Return Reason</h3>
                      <p>Choose the reason for return and provide any additional details or photos if applicable.</p>
                    </div>
                  </div>

                  <div className="step">
                    <div className="step-number">3</div>
                    <div className="step-content">
                      <h3>Schedule Pickup</h3>
                      <p>Our logistics partner will contact you to schedule a pickup. Ensure the item is packed securely.</p>
                    </div>
                  </div>

                  <div className="step">
                    <div className="step-number">4</div>
                    <div className="step-content">
                      <h3>Receive Refund</h3>
                      <p>Once we receive and verify the item, your refund will be processed within 7-10 business days.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="info-section">
                <h2>Refund Process</h2>
                <ul>
                  <li><strong>Inspection:</strong> Returned items are inspected within 2-3 business days</li>
                  <li><strong>Approval:</strong> Once approved, refund is initiated immediately</li>
                  <li><strong>Processing Time:</strong> 7-10 business days for amount to reflect in your account</li>
                  <li><strong>Refund Method:</strong> Original payment method (for COD, bank transfer)</li>
                  <li><strong>Shipping Charges:</strong> Non-refundable unless item was defective or wrong</li>
                </ul>
              </div>

              <div className="info-section">
                <h2>Exchange Policy</h2>
                <p>We currently do not offer direct exchanges. If you wish to exchange an item:</p>
                <ol>
                  <li>Return the original item following our return process</li>
                  <li>Place a new order for the desired item</li>
                  <li>Refund from the returned item will be processed separately</li>
                </ol>
              </div>

              <div className="info-section">
                <h2>Damaged or Defective Items</h2>
                <p>If you receive a damaged or defective item:</p>
                <ul>
                  <li>Contact us within 48 hours of delivery</li>
                  <li>Provide photos of the damaged/defective item</li>
                  <li>We will arrange for immediate pickup and replacement</li>
                  <li>No return shipping charges for damaged/defective items</li>
                  <li>Full refund including shipping charges will be provided</li>
                </ul>
              </div>

              <div className="info-section alert-section">
                <FaExclamationTriangle className="alert-icon" />
                <h2>Important Notes</h2>
                <ul>
                  <li>Return requests must be initiated within 7 days of delivery</li>
                  <li>Items must be returned in original condition with all accessories</li>
                  <li>We reserve the right to reject returns that don't meet our policy</li>
                  <li>Partial refunds may be issued for items not in original condition</li>
                  <li>Event bookings are non-refundable unless cancelled by organizer</li>
                </ul>
              </div>

              <div className="info-section">
                <h2>Cancellation Policy</h2>
                <p><strong>For Products:</strong></p>
                <ul>
                  <li>Orders can be cancelled within 2 hours of placement</li>
                  <li>Once shipped, follow return process instead</li>
                  <li>Full refund for cancelled orders</li>
                </ul>
                <p><strong>For Events:</strong></p>
                <ul>
                  <li>Cancellations allowed up to 48 hours before event</li>
                  <li>Cancellation fee may apply (check event details)</li>
                  <li>Refund processed within 7-10 business days</li>
                </ul>
              </div>
            </div>

            <div className="info-sidebar">
              <div className="sidebar-card">
                <FaUndo className="sidebar-icon" />
                <h3>Return Timeline</h3>
                <ul className="timeline-list">
                  <li><strong>Day 1-7:</strong> Initiate return request</li>
                  <li><strong>Day 2-3:</strong> Pickup scheduled</li>
                  <li><strong>Day 4-6:</strong> Item inspection</li>
                  <li><strong>Day 7-17:</strong> Refund processing</li>
                </ul>
              </div>

              <div className="sidebar-card">
                <h3>Need Help?</h3>
                <p>Contact our support team for assistance with returns and refunds.</p>
                <p><strong>Email:</strong> returns@dreamdecors.com</p>
                <p><strong>Phone:</strong> +91 123 456 7890</p>
                <p><strong>Hours:</strong> Mon-Fri, 9 AM - 6 PM</p>
              </div>

              <div className="sidebar-card">
                <h3>Quick Links</h3>
                <ul className="sidebar-links">
                  <li><a href="/shipping">Shipping Policy</a></li>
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

export default Returns;
