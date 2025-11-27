import React from 'react';
import { FaLock, FaShieldAlt, FaUserShield, FaDatabase } from 'react-icons/fa';
import '../styles/InfoPage.css';

const Privacy = () => {
  return (
    <div className="info-page">
      <section className="info-hero">
        <div className="container">
          <h1>Privacy Policy</h1>
          <p>How we collect, use, and protect your information</p>
          <p className="last-updated">Last Updated: November 1, 2025</p>
        </div>
      </section>

      <section className="info-content">
        <div className="container">
          <div className="info-grid">
            <div className="info-main">
              <div className="info-section">
                <h2>Introduction</h2>
                <p>At DreamDecors, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform. Please read this policy carefully to understand our practices regarding your personal data.</p>
              </div>

              <div className="info-section">
                <h2>Information We Collect</h2>
                
                <h3>Personal Information</h3>
                <p>We may collect the following personal information:</p>
                <ul>
                  <li>Name and contact information (email, phone number)</li>
                  <li>Shipping and billing addresses</li>
                  <li>Payment information (processed securely)</li>
                  <li>Account credentials (username, password)</li>
                  <li>Date of birth (if provided)</li>
                  <li>Profile picture and preferences</li>
                </ul>

                <h3>Automatically Collected Information</h3>
                <ul>
                  <li>IP address and device information</li>
                  <li>Browser type and version</li>
                  <li>Pages visited and time spent on pages</li>
                  <li>Referring website addresses</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>

                <h3>Information from Third Parties</h3>
                <ul>
                  <li>Social media profile information (if you sign in via social media)</li>
                  <li>Payment processor information</li>
                  <li>Analytics service providers</li>
                </ul>
              </div>

              <div className="info-section">
                <h2>How We Use Your Information</h2>
                <p>We use the collected information for the following purposes:</p>
                
                <div className="usage-grid">
                  <div className="usage-card">
                    <FaShieldAlt className="usage-icon" />
                    <h3>Service Delivery</h3>
                    <ul>
                      <li>Process and fulfill orders</li>
                      <li>Manage event bookings</li>
                      <li>Send order confirmations</li>
                      <li>Provide customer support</li>
                    </ul>
                  </div>

                  <div className="usage-card">
                    <FaUserShield className="usage-icon" />
                    <h3>Account Management</h3>
                    <ul>
                      <li>Create and maintain accounts</li>
                      <li>Authenticate users</li>
                      <li>Send account-related updates</li>
                      <li>Personalize user experience</li>
                    </ul>
                  </div>

                  <div className="usage-card">
                    <FaDatabase className="usage-icon" />
                    <h3>Communication</h3>
                    <ul>
                      <li>Send promotional emails</li>
                      <li>Share event updates</li>
                      <li>Request feedback</li>
                      <li>Respond to inquiries</li>
                    </ul>
                  </div>

                  <div className="usage-card">
                    <FaLock className="usage-icon" />
                    <h3>Analytics & Improvement</h3>
                    <ul>
                      <li>Analyze usage patterns</li>
                      <li>Improve services</li>
                      <li>Develop new features</li>
                      <li>Prevent fraud</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="info-section">
                <h2>How We Share Your Information</h2>
                <p>We may share your information with:</p>
                <ul>
                  <li><strong>Service Providers:</strong> Third-party vendors who help us operate our platform (payment processors, shipping partners, etc.)</li>
                  <li><strong>Event Organizers:</strong> When you book an event, necessary information is shared with the organizer</li>
                  <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                  <li><strong>Business Transfers:</strong> In case of merger, acquisition, or sale of assets</li>
                </ul>
                <p>We do not sell your personal information to third parties.</p>
              </div>

              <div className="info-section">
                <h2>Data Security</h2>
                <p>We implement industry-standard security measures to protect your data:</p>
                <ul>
                  <li>SSL encryption for data transmission</li>
                  <li>Secure servers with restricted access</li>
                  <li>Regular security audits and updates</li>
                  <li>Password encryption and protection</li>
                  <li>Secure payment processing (PCI DSS compliant)</li>
                </ul>
                <p>While we strive to protect your information, no method of transmission over the internet is 100% secure.</p>
              </div>

              <div className="info-section">
                <h2>Cookies and Tracking Technologies</h2>
                <p>We use cookies and similar technologies to:</p>
                <ul>
                  <li>Remember your preferences and settings</li>
                  <li>Understand how you use our platform</li>
                  <li>Improve user experience</li>
                  <li>Deliver personalized content</li>
                  <li>Analyze traffic and usage patterns</li>
                </ul>
                <p>You can control cookie preferences through your browser settings. However, disabling cookies may affect functionality.</p>
              </div>

              <div className="info-section">
                <h2>Your Privacy Rights</h2>
                <p>You have the following rights regarding your personal information:</p>
                <ul>
                  <li><strong>Access:</strong> Request a copy of your personal data</li>
                  <li><strong>Correction:</strong> Update or correct inaccurate information</li>
                  <li><strong>Deletion:</strong> Request deletion of your personal data</li>
                  <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
                  <li><strong>Data Portability:</strong> Request transfer of your data</li>
                  <li><strong>Restriction:</strong> Limit how we use your data</li>
                </ul>
                <p>To exercise these rights, contact us at privacy@dreamdecors.com</p>
              </div>

              <div className="info-section">
                <h2>Data Retention</h2>
                <p>We retain your personal information for as long as necessary to:</p>
                <ul>
                  <li>Provide our services</li>
                  <li>Comply with legal obligations</li>
                  <li>Resolve disputes</li>
                  <li>Enforce our agreements</li>
                </ul>
                <p>When data is no longer needed, we securely delete or anonymize it.</p>
              </div>

              <div className="info-section">
                <h2>Children's Privacy</h2>
                <p>Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you believe we have collected such information, please contact us immediately.</p>
              </div>

              <div className="info-section">
                <h2>Third-Party Links</h2>
                <p>Our platform may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. We encourage you to review their privacy policies before providing any personal information.</p>
              </div>

              <div className="info-section">
                <h2>Changes to This Policy</h2>
                <p>We may update this Privacy Policy from time to time. We will notify you of any changes by:</p>
                <ul>
                  <li>Posting the new policy on this page</li>
                  <li>Updating the "Last Updated" date</li>
                  <li>Sending an email notification for significant changes</li>
                </ul>
                <p>Your continued use of our services after changes constitutes acceptance of the updated policy.</p>
              </div>

              <div className="info-section">
                <h2>Contact Us</h2>
                <p>If you have any questions or concerns about this Privacy Policy or our data practices, please contact us:</p>
                <ul>
                  <li><strong>Email:</strong> privacy@dreamdecors.com</li>
                  <li><strong>Phone:</strong> +91 123 456 7890</li>
                  <li><strong>Address:</strong> 123 Event Street, Mumbai, Maharashtra 400001</li>
                </ul>
              </div>
            </div>

            <div className="info-sidebar">
              <div className="sidebar-card">
                <FaLock className="sidebar-icon" />
                <h3>Your Data is Safe</h3>
                <p>We use industry-standard encryption and security measures to protect your personal information.</p>
              </div>

              <div className="sidebar-card">
                <h3>Quick Summary</h3>
                <ul className="summary-list">
                  <li>We collect necessary information to provide services</li>
                  <li>Your data is encrypted and secure</li>
                  <li>We don't sell your information</li>
                  <li>You control your privacy settings</li>
                  <li>You can request data deletion</li>
                </ul>
              </div>

              <div className="sidebar-card">
                <h3>Related Policies</h3>
                <ul className="sidebar-links">
                  <li><a href="/returns">Returns Policy</a></li>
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

export default Privacy;
