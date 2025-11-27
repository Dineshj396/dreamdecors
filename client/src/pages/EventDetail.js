import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaCalendar, FaClock, FaMapMarkerAlt, FaTicketAlt, FaArrowLeft } from 'react-icons/fa';
import { format } from 'date-fns';
import api from '../utils/api';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';
import Loading from '../components/Loading';
import '../styles/EventDetail.css';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchEventDetail();
  }, [id]);

  const fetchEventDetail = async () => {
    try {
      const response = await api.get(`/events/${id}`);
      setEvent(response.data.data);
    } catch (error) {
      console.error('Error fetching event:', error);
      toast.error('Event not found');
      navigate('/events');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (event.availableTickets <= 0) {
      toast.error('Tickets sold out');
      return;
    }
    addToCart(event, 'event', quantity);
    toast.success(`${quantity} ticket(s) added to cart!`);
  };

  if (loading) return <Loading />;
  if (!event) return null;

  const eventDate = new Date(event.date);
  const isUpcoming = eventDate >= new Date();

  return (
    <div className="event-detail-page">
      <div className="container">
        <button className="btn-back" onClick={() => navigate('/events')}>
          <FaArrowLeft /> Back to Events
        </button>

        <div className="event-detail-content">
          <div className="event-detail-images">
            <div className="main-image">
              <img
                src={event.images?.[0] || '/placeholder-event.svg'}
                alt={event.title}
                onError={(e) => e.target.src = '/placeholder-event.svg'}
              />
              {event.isFeatured && <div className="featured-badge">Featured</div>}
              {!isUpcoming && <div className="past-badge">Past Event</div>}
            </div>
            {event.images?.length > 1 && (
              <div className="thumbnail-images">
                {event.images.slice(1, 5).map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${event.title} ${index + 2}`}
                    onError={(e) => e.target.src = '/placeholder-event.svg'}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="event-detail-info">
            <div className="event-header">
              <h1>{event.title}</h1>
              <span className="event-category">{event.category}</span>
            </div>

            <div className="event-price-section">
              <div className="price-info">
                <span className="price-label">Ticket Price</span>
                <span className="price-value">₹{event.price.toLocaleString('en-IN')}</span>
              </div>
              <div className="tickets-info">
                <FaTicketAlt />
                <span>{event.availableTickets} / {event.totalTickets} tickets available</span>
              </div>
            </div>

            <div className="event-meta">
              <div className="meta-item">
                <FaCalendar />
                <div>
                  <span className="meta-label">Date</span>
                  <span className="meta-value">{format(eventDate, 'MMMM dd, yyyy')}</span>
                </div>
              </div>
              <div className="meta-item">
                <FaClock />
                <div>
                  <span className="meta-label">Time</span>
                  <span className="meta-value">{event.startTime} - {event.endTime}</span>
                </div>
              </div>
              <div className="meta-item">
                <FaMapMarkerAlt />
                <div>
                  <span className="meta-label">Venue</span>
                  <span className="meta-value">{event.venue.name}</span>
                  <span className="meta-address">
                    {event.venue.address}, {event.venue.city}
                    {event.venue.state && `, ${event.venue.state}`}
                    {event.venue.country && `, ${event.venue.country}`}
                  </span>
                </div>
              </div>
            </div>

            {isUpcoming && event.availableTickets > 0 && (
              <div className="booking-section">
                <div className="quantity-selector">
                  <label>Number of Tickets:</label>
                  <div className="quantity-controls">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                    >
                      -
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, Math.min(event.availableTickets, parseInt(e.target.value) || 1)))}
                      min="1"
                      max={event.availableTickets}
                    />
                    <button
                      onClick={() => setQuantity(Math.min(event.availableTickets, quantity + 1))}
                      disabled={quantity >= event.availableTickets}
                    >
                      +
                    </button>
                  </div>
                  <span className="total-price">
                    Total: ₹{(event.price * quantity).toLocaleString('en-IN')}
                  </span>
                </div>

                <button
                  className={`btn btn-primary btn-book ${isInCart(event._id, 'event') ? 'in-cart' : ''}`}
                  onClick={handleAddToCart}
                >
                  {isInCart(event._id, 'event') ? 'Added to Cart' : 'Book Tickets'}
                </button>
              </div>
            )}

            {!isUpcoming && (
              <div className="event-status-message past">
                This event has already taken place
              </div>
            )}

            {isUpcoming && event.availableTickets <= 0 && (
              <div className="event-status-message sold-out">
                Tickets Sold Out
              </div>
            )}
          </div>
        </div>

        <div className="event-details-tabs">
          <div className="tab-content">
            <h2>About This Event</h2>
            <p className="event-description">{event.description}</p>

            {event.features && event.features.length > 0 && (
              <div className="event-section">
                <h3>Event Features</h3>
                <ul className="features-list">
                  {event.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}

            {event.requirements && event.requirements.length > 0 && (
              <div className="event-section">
                <h3>Requirements</h3>
                <ul className="requirements-list">
                  {event.requirements.map((requirement, index) => (
                    <li key={index}>{requirement}</li>
                  ))}
                </ul>
              </div>
            )}

            {event.organizer && event.organizer.name && (
              <div className="event-section">
                <h3>Organizer Information</h3>
                <div className="organizer-info">
                  <p><strong>Name:</strong> {event.organizer.name}</p>
                  {event.organizer.contact && <p><strong>Contact:</strong> {event.organizer.contact}</p>}
                  {event.organizer.email && <p><strong>Email:</strong> {event.organizer.email}</p>}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;
