import React from 'react';
import { Link } from 'react-router-dom';
import { FaCalendar, FaClock, FaMapMarkerAlt, FaTicketAlt } from 'react-icons/fa';
import { format } from 'date-fns';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';
import '../styles/EventCard.css';

const EventCard = ({ event }) => {
  const { addToCart, isInCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (event.availableTickets <= 0) {
      toast.error('Tickets sold out');
      return;
    }
    addToCart(event, 'event');
    toast.success('Ticket added to cart!');
  };

  const eventDate = new Date(event.date);
  const isUpcoming = eventDate >= new Date();

  return (
    <div className={`event-card ${!isUpcoming ? 'past-event' : ''}`}>
      <Link to={`/events/${event._id}`} className="event-image">
        <img 
          src={event.images?.[0] || '/placeholder-event.svg'} 
          alt={event.title}
          onError={(e) => e.target.src = '/placeholder-event.svg'}
        />
        {event.isFeatured && <div className="featured-badge">Featured</div>}
        {!isUpcoming && <div className="past-badge">Past Event</div>}
      </Link>
      
      <div className="event-info">
        <h3>
          <Link to={`/events/${event._id}`}>{event.title}</Link>
        </h3>
        <p className="event-category">{event.category}</p>
        
        <div className="event-details">
          <div className="event-detail">
            <FaCalendar />
            <span>{format(eventDate, 'MMM dd, yyyy')}</span>
          </div>
          <div className="event-detail">
            <FaClock />
            <span>{event.startTime} - {event.endTime}</span>
          </div>
          <div className="event-detail">
            <FaMapMarkerAlt />
            <span>{event.venue.city}</span>
          </div>
        </div>
        
        <p className="event-description">
          {event.description.substring(0, 100)}...
        </p>
        
        <div className="event-footer">
          <div className="event-pricing">
            <span className="event-price">₹{event.price.toLocaleString('en-IN')}</span>
            <div className="tickets-available">
              <FaTicketAlt />
              <span>{event.availableTickets} tickets left</span>
            </div>
          </div>
          
          {isUpcoming && (
            <button 
              className={`btn-book ${isInCart(event._id, 'event') ? 'in-cart' : ''}`}
              onClick={handleAddToCart}
              disabled={event.availableTickets <= 0}
            >
              {isInCart(event._id, 'event') ? 'In Cart' : 'Book Now'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventCard;
