const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add an event title'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  category: {
    type: String,
    required: [true, 'Please add a category'],
    enum: ['Conference', 'Workshop', 'Seminar', 'Concert', 'Wedding', 'Corporate', 'Festival', 'Sports', 'Other']
  },
  date: {
    type: Date,
    required: [true, 'Please add event date']
  },
  startTime: {
    type: String,
    required: [true, 'Please add start time']
  },
  endTime: {
    type: String,
    required: [true, 'Please add end time']
  },
  venue: {
    name: {
      type: String,
      required: [true, 'Please add venue name']
    },
    address: {
      type: String,
      required: [true, 'Please add venue address']
    },
    city: String,
    state: String,
    country: String
  },
  price: {
    type: Number,
    required: [true, 'Please add ticket price'],
    min: 0
  },
  availableTickets: {
    type: Number,
    required: [true, 'Please add available tickets'],
    min: 0
  },
  totalTickets: {
    type: Number,
    required: [true, 'Please add total tickets']
  },
  images: [{
    type: String
  }],
  organizer: {
    name: String,
    contact: String,
    email: String
  },
  features: [{
    type: String
  }],
  requirements: [{
    type: String
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Event', eventSchema);
