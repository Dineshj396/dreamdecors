import React from 'react';
import { Link } from 'react-router-dom';
import { FaRocket, FaUsers, FaHeart, FaCheckCircle, FaStar, FaAward, FaLightbulb, FaHandshake } from 'react-icons/fa';
import '../styles/About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section with Background Pattern */}
      <section className="about-hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-badge">🎉 About Us</div>
          <h1>Transforming Events Into Unforgettable Experiences</h1>
          <p className="lead">
            We connect people with extraordinary events and provide everything needed to make them spectacular
          </p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">1000+</span>
              <span className="stat-label">Events</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">10K+</span>
              <span className="stat-label">Happy Users</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">50+</span>
              <span className="stat-label">Cities</span>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section">
        <div className="container">
          <div className="story-grid">
            <div className="story-content">
              <span className="section-label">Our Story</span>
              <h2>Building Dreams, Creating Memories</h2>
              <p>
                Founded with a passion for bringing people together, DreamDecors has grown into 
                a premier platform for discovering and experiencing amazing events. Our journey 
                began with a simple idea: make event planning seamless and accessible to everyone.
              </p>
              <p>
                Today, we serve thousands of customers across multiple cities, offering everything 
                from intimate gatherings to large-scale celebrations. We're not just a platform; 
                we're your partner in creating memorable experiences.
              </p>
              <div className="story-highlights">
                <div className="highlight-item">
                  <FaStar className="highlight-icon" />
                  <span>Premium Quality</span>
                </div>
                <div className="highlight-item">
                  <FaAward className="highlight-icon" />
                  <span>Award Winning</span>
                </div>
                <div className="highlight-item">
                  <FaHandshake className="highlight-icon" />
                  <span>Trusted Partner</span>
                </div>
              </div>
            </div>
            <div className="story-image">
              <div className="floating-card card-1">
                <FaRocket size={40} />
                <h4>Innovation First</h4>
              </div>
              <div className="floating-card card-2">
                <FaHeart size={40} />
                <h4>Customer Love</h4>
              </div>
              <div className="floating-card card-3">
                <FaLightbulb size={40} />
                <h4>Creative Solutions</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section with New Design */}
      <section className="values-section">
        <div className="container">
          <div className="section-title-center">
            <span className="section-label">What Drives Us</span>
            <h2>Our Core Values</h2>
            <p>The principles that guide everything we do</p>
          </div>
          <div className="values-grid-new">
            <div className="value-card-modern">
              <div className="value-number">01</div>
              <div className="value-icon-modern">
                <FaCheckCircle />
              </div>
              <h3>Quality Excellence</h3>
              <p>We ensure all events and products meet the highest standards of quality and reliability.</p>
            </div>
            <div className="value-card-modern">
              <div className="value-number">02</div>
              <div className="value-icon-modern">
                <FaUsers />
              </div>
              <h3>Customer First</h3>
              <p>Your satisfaction drives us. We're committed to delivering exceptional experiences.</p>
            </div>
            <div className="value-card-modern">
              <div className="value-number">03</div>
              <div className="value-icon-modern">
                <FaHeart />
              </div>
              <h3>Passionate Team</h3>
              <p>Our dedicated team brings energy and expertise to every event and interaction.</p>
            </div>
            <div className="value-card-modern">
              <div className="value-number">04</div>
              <div className="value-icon-modern">
                <FaRocket />
              </div>
              <h3>Innovation</h3>
              <p>We embrace new ideas and technology to continuously improve your experience.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Showcase */}
      <section className="services-showcase">
        <div className="container">
          <div className="section-title-center">
            <span className="section-label">What We Do</span>
            <h2>Comprehensive Event Solutions</h2>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🎉</div>
              <h3>Event Discovery</h3>
              <p>Browse thousands of events across multiple categories and find the perfect one for you.</p>
              <ul className="service-features">
                <li>Wide variety of events</li>
                <li>Easy search & filters</li>
                <li>Instant booking</li>
              </ul>
            </div>
            <div className="service-card">
              <div className="service-icon">🛍️</div>
              <h3>Event Products</h3>
              <p>Shop from our extensive catalog of quality products for all your event needs.</p>
              <ul className="service-features">
                <li>5000+ products</li>
                <li>Quality assured</li>
                <li>Fast delivery</li>
              </ul>
            </div>
            <div className="service-card">
              <div className="service-icon">🎯</div>
              <h3>Event Planning</h3>
              <p>Get personalized recommendations and support to make your event a success.</p>
              <ul className="service-features">
                <li>Expert guidance</li>
                <li>Custom solutions</li>
                <li>24/7 support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial/Trust Section */}
      <section className="trust-section">
        <div className="container">
          <div className="trust-content">
            <div className="trust-text">
              <h2>Why Customers Love Us</h2>
              <p className="trust-description">
                Join thousands of happy customers who have made their events memorable with DreamDecors.
              </p>
              <div className="trust-metrics">
                <div className="metric">
                  <div className="metric-value">4.8/5</div>
                  <div className="metric-label">Average Rating</div>
                </div>
                <div className="metric">
                  <div className="metric-value">98%</div>
                  <div className="metric-label">Satisfaction Rate</div>
                </div>
                <div className="metric">
                  <div className="metric-value">24/7</div>
                  <div className="metric-label">Support Available</div>
                </div>
              </div>
            </div>
            <div className="trust-badges">
              <div className="badge-item">
                <FaAward className="badge-icon" />
                <div>
                  <h4>Best Service Award</h4>
                  <p>2024 Excellence</p>
                </div>
              </div>
              <div className="badge-item">
                <FaStar className="badge-icon" />
                <div>
                  <h4>Top Rated Platform</h4>
                  <p>Customer Choice</p>
                </div>
              </div>
              <div className="badge-item">
                <FaCheckCircle className="badge-icon" />
                <div>
                  <h4>Verified Partner</h4>
                  <p>Trusted & Secure</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section with New Design */}
      <section className="cta-section-modern">
        <div className="cta-overlay"></div>
        <div className="container">
          <div className="cta-content">
            <h2>Start Your Journey With Us</h2>
            <p>Discover amazing events and find everything you need to make them perfect</p>
            <div className="cta-buttons">
              <Link to="/events" className="btn-cta primary">
                <span>Explore Events</span>
                <FaRocket />
              </Link>
              <Link to="/products" className="btn-cta secondary">
                <span>Shop Products</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
