const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const Event = require('./models/Event');
const User = require('./models/User');

dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Sample Products
const products = [
  {
    name: 'Deluxe Wedding Mandap Package',
    description: 'Complete mandap setup with traditional and modern decor elements. Includes floral arrangements, lighting, and fabric draping.',
    price: 85000,
    category: 'Lighting',
    stock: 15,
    images: ['https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500'],
    safetyInfo: 'Handle with care. Keep away from water. Professional installation recommended.',
    usageInstructions: 'Connect to DMX controller. Set desired colors and patterns. Mount securely at appropriate height.',
    isActive: true
  },
  {
    name: 'Premium Event Chairs (Set of 10)',
    description: 'Elegant folding chairs perfect for weddings, conferences, and formal events. Comfortable padding and sturdy construction.',
    price: 149.99,
    category: 'Furniture',
    stock: 50,
    images: ['https://images.unsplash.com/photo-1538151790645-80d8083d8321?w=500'],
    safetyInfo: 'Professional installation team included. Fire safety measures in place.',
    usageInstructions: 'Book at least 2 weeks in advance. Setup takes 24 hours.',
    isActive: true
  },
  {
    name: 'Premium DJ Sound System',
    description: 'High-end DJ setup with speakers, mixers, and lighting effects. Perfect for sangeet and reception parties.',
    price: 35000,
    category: 'Audio/Visual',
    stock: 5,
    images: ['https://images.unsplash.com/photo-1571936804022-73641f83f5fc?w=500'],
    safetyInfo: 'Professional DJ and technician included. Backup equipment available.',
    usageInstructions: 'Minimum 4-hour booking required. Early setup recommended.',
    isActive: true
  },
  {
    name: 'Professional Sound System Package',
    description: 'Complete audio solution including speakers, mixer, and microphones. Perfect for medium to large events.',
    price: 899.99,
    category: 'Audio/Visual',
    stock: 8,
    images: ['https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=500'],
    safetyInfo: 'Protect from moisture. Use surge protector. Follow setup instructions carefully.',
    usageInstructions: 'Connect all components as per diagram. Test audio levels before event. Adjust EQ settings as needed.',
    isActive: true
  },
  {
    name: 'Elegant Table Centerpieces (Set of 5)',
    description: 'Beautiful floral centerpieces for weddings and formal events. Fresh or artificial options available.',
    price: 79.99,
    category: 'Decorations',
    stock: 30,
    images: ['https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=500'],
    safetyInfo: 'Handle delicate flowers with care. Keep away from heat sources.',
    usageInstructions: 'Place on table centers. Adjust height as needed. Keep water fresh for real flowers.',
    isActive: true
  },
  {
    name: 'Catering Serving Set (50 pieces)',
    description: 'Complete serving set including plates, utensils, and serving trays. Perfect for buffet-style events.',
    price: 199.99,
    category: 'Catering',
    stock: 25,
    images: ['https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500'],
    safetyInfo: 'Wash thoroughly before use. Check for chips or cracks.',
    usageInstructions: 'Set up buffet line. Arrange serving pieces. Provide serving utensils.',
    isActive: true
  },
  {
    name: 'Photo Booth Kit with Props',
    description: 'Fun photo booth setup with backdrop, props, and instant camera. Great for parties and corporate events.',
    price: 349.99,
    category: 'Event Supplies',
    stock: 12,
    images: ['https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=500'],
    safetyInfo: 'Secure backdrop properly. Keep props clean and sanitized.',
    usageInstructions: 'Set up backdrop in well-lit area. Arrange props nearby. Test camera before event.',
    isActive: true
  }
];

// Sample Events
const events = [
  {
    title: 'Diwali Cultural Extravaganza 2025',
    description: 'Experience the grandest Diwali celebration with cultural performances, traditional food, rangoli competition, and spectacular fireworks display!',
    category: 'Festival',
    date: new Date('2025-11-15'),
    startTime: '14:00',
    endTime: '23:00',
    venue: {
      name: 'Royal Heritage Gardens',
      address: 'Civil Lines',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India'
    },
    price: 2500,
    availableTickets: 800,
    totalTickets: 1000,
    images: ['https://images.unsplash.com/photo-1544465544-1b71aee9dfa3?w=500'],
    organizer: {
      name: 'Cultural Events India',
      contact: '+91-9876543210',
      email: 'info@culturalevents.in'
    },
    features: ['Traditional Performances', 'Food Court', 'Kids Activities', 'Fireworks Show'],
    requirements: ['Valid ID required', 'No outside food or drinks', 'Age 18+'],
    isActive: true,
    isFeatured: true
  },
  {
    title: 'Grand Wedding Show 2025',
    description: 'India\'s biggest wedding exhibition featuring top designers, jewelers, decorators, and planners. Live fashion shows, mehendi artists, and exclusive deals!',
    category: 'Wedding',
    date: new Date('2025-08-25'),
    startTime: '09:00',
    endTime: '18:00',
    venue: {
      name: 'The Grand Hyatt',
      address: 'Bandra Kurla Complex',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India'
    },
    price: 1500,
    availableTickets: 1000,
    totalTickets: 1500,
    images: ['https://images.unsplash.com/photo-1611654356318-9f494d86d2c6?w=500'],
    organizer: {
      name: 'Wedding Show India',
      contact: '+91-9876543211',
      email: 'info@weddingshow.in'
    },
    features: ['Fashion Shows', 'Live Demonstrations', 'Wedding Planning Sessions', 'Designer Showcase'],
    requirements: ['Business casual attire', 'Bring laptop for workshops', 'Professional conduct expected'],
    isActive: true,
    isFeatured: true
  },
  {
    title: 'Professional Photography Workshop',
    description: 'Learn from award-winning photographers in this hands-on workshop. Covers lighting, composition, and post-processing techniques.',
    category: 'Workshop',
    date: new Date('2025-08-10'),
    startTime: '10:00',
    endTime: '16:00',
    venue: {
      name: 'Creative Studio',
      address: '789 Art Street',
      city: 'Los Angeles',
      state: 'CA',
      country: 'USA'
    },
    price: 199.99,
    availableTickets: 25,
    totalTickets: 30,
    images: ['https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=500'],
    organizer: {
      name: 'Photography Masters',
      contact: '+1-234-567-8902',
      email: 'learn@photomasters.com'
    },
    features: ['Hands-on Training', 'Professional Equipment', 'Certificate of Completion', 'Lunch Included'],
    requirements: ['Bring your own camera', 'Basic photography knowledge helpful', 'Laptop for editing session'],
    isActive: true,
    isFeatured: false
  },
  {
    title: 'Annual Business Networking Gala',
    description: 'Premium networking event bringing together business leaders, entrepreneurs, and investors. Includes cocktails, dinner, and keynote speech.',
    category: 'Corporate',
    date: new Date('2025-11-05'),
    startTime: '18:00',
    endTime: '22:00',
    venue: {
      name: 'Grand Hotel Ballroom',
      address: '321 Executive Drive',
      city: 'Chicago',
      state: 'IL',
      country: 'USA'
    },
    price: 249.99,
    availableTickets: 150,
    totalTickets: 200,
    images: ['https://images.unsplash.com/photo-1511578314322-379afb476865?w=500'],
    organizer: {
      name: 'Business Leaders Network',
      contact: '+1-234-567-8903',
      email: 'events@businessleaders.com'
    },
    features: ['Cocktail Reception', 'Gourmet Dinner', 'Keynote Speaker', 'Live Entertainment'],
    requirements: ['Business formal attire', 'RSVP required', 'Age 21+'],
    isActive: true,
    isFeatured: true
  },
  {
    title: 'Rock Concert: The Legends Tour',
    description: 'Epic rock concert featuring legendary bands and special guest performers. A night of classic rock and unforgettable memories.',
    category: 'Concert',
    date: new Date('2025-12-15'),
    startTime: '19:00',
    endTime: '23:00',
    venue: {
      name: 'Stadium Arena',
      address: '555 Sports Complex',
      city: 'Boston',
      state: 'MA',
      country: 'USA'
    },
    price: 129.99,
    availableTickets: 800,
    totalTickets: 1500,
    images: ['https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=500'],
    organizer: {
      name: 'Live Nation Events',
      contact: '+1-234-567-8904',
      email: 'tickets@livenation.com'
    },
    features: ['Stadium Seating', 'Concessions Available', 'Merchandise Booth', 'VIP Packages'],
    requirements: ['Ticket required for entry', 'No professional cameras', 'Age appropriate'],
    isActive: true,
    isFeatured: true
  }
];

// Import Data
const importData = async () => {
  try {
    // Clear existing data
    await Product.deleteMany();
    await Event.deleteMany();
    
    // Insert sample data
    await Product.insertMany(products);
    await Event.insertMany(events);
    
    console.log('✅ Sample data imported successfully!');
    console.log(`📦 ${products.length} products added`);
    console.log(`🎉 ${events.length} events added`);
    console.log('\n👉 You can now:');
    console.log('   1. Start the backend: cd server && npm run dev');
    console.log('   2. Start the frontend: cd client && npm start');
    console.log('   3. Login as admin: admin@DreamDecors.com / Admin@123456');
    
    process.exit();
  } catch (error) {
    console.error('❌ Error importing data:', error);
    process.exit(1);
  }
};

// Delete Data
const deleteData = async () => {
  try {
    await Product.deleteMany();
    await Event.deleteMany();
    
    console.log('✅ All data deleted successfully!');
    process.exit();
  } catch (error) {
    console.error('❌ Error deleting data:', error);
    process.exit(1);
  }
};

// Run based on command line argument
if (process.argv[2] === '-i') {
  importData();
} else if (process.argv[2] === '-d') {
  deleteData();
} else {
  console.log('Please use: node seeder.js -i (import) or -d (delete)');
  process.exit();
}
