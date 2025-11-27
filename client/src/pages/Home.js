import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import api from '../utils/api';
import EventCard from '../components/EventCard';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';
import '../styles/Home.css';

const Home = () => {
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [recentProducts, setRecentProducts] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [eventCategories, setEventCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHomeData();
  }, []);

  const fetchHomeData = async () => {
    try {
      const [eventsRes, productsRes, upcomingRes, categoriesRes] = await Promise.all([
        api.get('/events/featured'),
        api.get('/products?sort=newest'),
        api.get('/events?sort=date-asc&startDate=' + new Date().toISOString()),
        api.get('/events/categories')
      ]);
      
      setFeaturedEvents(eventsRes.data.data.slice(0, 3));
      setRecentProducts(productsRes.data.data.slice(0, 4));
      setUpcomingEvents(upcomingRes.data.data.slice(0, 3));
      setEventCategories(categoriesRes.data.data);
    } catch (error) {
      console.error('Error fetching home data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to DreamDecors</h1>
          <p>Discover amazing events and find everything you need to make them perfect</p>
          <div className="hero-buttons">
            <Link to="/events" className="btn btn-primary">
              Browse Events <FaArrowRight />
            </Link>
            <Link to="/products" className="btn btn-secondary">
              Shop Products
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2>Featured Events</h2>
            <Link to="/events" className="view-all">
              View All <FaArrowRight />
            </Link>
          </div>
          
          {featuredEvents.length > 0 ? (
            <div className="events-grid">
              {featuredEvents.map(event => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          ) : (
            <p className="no-items">No featured events available</p>
          )}
        </div>
      </section>

      {/* Recent Products */}
      <section className="products-section">
        <div className="container">
          <div className="section-header">
            <h2>Latest Products</h2>
            <Link to="/products" className="view-all">
              View All <FaArrowRight />
            </Link>
          </div>
          
          {recentProducts.length > 0 ? (
            <div className="products-grid">
              {recentProducts.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <p className="no-items">No products available</p>
          )}
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="upcoming-section">
        <div className="container">
          <div className="section-header">
            <h2>Upcoming Events</h2>
            <Link to="/events" className="view-all">
              View Calendar <FaArrowRight />
            </Link>
          </div>
          
          {upcomingEvents.length > 0 ? (
            <div className="events-grid">
              {upcomingEvents.map(event => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          ) : (
            <p className="no-items">No upcoming events</p>
          )}
        </div>
      </section>

      {/* Event Categories */}
      <section className="categories-section">
        <div className="container">
          <h2>Browse Events by Category</h2>
          <div className="categories-grid">
            {eventCategories.map((category, index) => (
              <Link
                to={`/events?category=${category}`}
                key={index}
                className="category-card"
              >
                <div className="category-icon">
                  {category === 'Conference' ? '🎯' :
                   category === 'Workshop' ? '🛠️' :
                   category === 'Seminar' ? '📚' :
                   category === 'Concert' ? '🎵' :
                   category === 'Wedding' ? '💒' :
                   category === 'Corporate' ? '💼' :
                   category === 'Festival' ? '🎪' :
                   category === 'Sports' ? '⚽' : '🎉'}
                </div>
                <h3>{category}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2>Why Choose DreamDecors?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎉</div>
              <h3>Wide Range of Events</h3>
              <p>From conferences to concerts, find the perfect event for you</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛍️</div>
              <h3>Quality Products</h3>
              <p>Everything you need for your events in one place</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure Checkout</h3>
              <p>Your data is safe with our secure payment system</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Fast Delivery</h3>
              <p>Get your products delivered quickly and safely</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
