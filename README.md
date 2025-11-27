# Event Management & E-commerce Platform

A full-stack web application for managing events and selling event-related products with secure authentication and comprehensive admin controls.

## Features

### User Features
- Browse events and products without login
- Search and filter by category, price, date
- Add items to cart (localStorage before login)
- User registration and login
- **Multiple Payment Options:**
  - Razorpay Gateway (Cards, UPI, Net Banking, Wallets)
  - Google Pay, PhonePe, Paytm, BHIM UPI
  - Credit/Debit/ATM Cards (Visa, Mastercard, RuPay)
  - Net Banking (15+ major banks)
  - Cash on Delivery
- Complete purchases (requires login)
- View order history and track orders
- Update profile information

### Admin Features
- Secure admin dashboard
- Add/Edit/Delete events and products
- Manage inventory and stock
- View all orders and update status
- View registered users
- Upload multiple images

## Tech Stack

**Frontend:**
- React.js
- React Router DOM
- Context API (State Management)
- Axios
- React Toastify

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Bcrypt for password hashing
- Razorpay Payment Gateway Integration

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)

### Setup

1. Clone the repository
```bash
git clone <repository-url>
cd webpr
```

2. Install server dependencies
```bash
cd server
npm install
```

3. Install client dependencies
```bash
cd ../client
npm install
```

4. Configure environment variables
- Edit `server/.env` with your configuration
- Update MongoDB URI if needed
- Change JWT_SECRET in production
- **Add Razorpay API keys** (required for payments)
  - Get keys from: https://dashboard.razorpay.com/app/keys
  - Add to `.env`: `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`
  - See `RAZORPAY_SETUP.md` for detailed setup instructions

5. Start MongoDB
```bash
mongod
```

6. Start the backend server
```bash
cd server
npm run dev
```

7. Start the frontend
```bash
cd client
npm start
```

8. Access the application
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Admin Access

**Email:** admin@DreamDecors.com  
**Password:** Admin@123456

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - User login
- POST `/api/auth/admin/login` - Admin login
- GET `/api/auth/me` - Get current user

### Products
- GET `/api/products` - Get all products (public)
- GET `/api/products/:id` - Get single product (public)
- POST `/api/products` - Add product (admin only)
- PUT `/api/products/:id` - Update product (admin only)
- DELETE `/api/products/:id` - Delete product (admin only)

### Events
- GET `/api/events` - Get all events (public)
- GET `/api/events/:id` - Get single event (public)
- POST `/api/events` - Add event (admin only)
- PUT `/api/events/:id` - Update event (admin only)
- DELETE `/api/events/:id` - Delete event (admin only)

### Orders
- POST `/api/orders` - Create order (protected)
- GET `/api/orders/user/:userId` - Get user orders (protected)
- GET `/api/orders` - Get all orders (admin only)
- PUT `/api/orders/:id/status` - Update order status (admin only)
- POST `/api/orders/razorpay/create` - Create Razorpay order (protected)
- POST `/api/orders/razorpay/verify` - Verify Razorpay payment (protected)

## Payment Integration

### Razorpay Payment Gateway
- Secure payment processing with signature verification
- Multiple payment methods supported:
  - **UPI**: Google Pay, PhonePe, Paytm, BHIM
  - **Cards**: Visa, Mastercard, RuPay (Credit/Debit/ATM)
  - **Net Banking**: 50+ banks supported
  - **Wallets**: Paytm, PhonePe, Mobikwik, etc.
  - **Cash on Delivery**
- PCI DSS compliant transactions
- Automatic order creation after successful payment
- Real-time payment status updates

**Setup Instructions:** See `RAZORPAY_SETUP.md` for complete configuration guide.

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected routes
- Admin authorization middleware
- Input validation and sanitization
- CORS configuration
- Rate limiting
- Helmet security headers
- Razorpay payment signature verification
- Secure payment processing

## Folder Structure

```
webpr/
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── components/     # Reusable components
│       ├── context/        # Context API providers
│       ├── pages/          # Page components
│       ├── utils/          # Utility functions
│       └── App.js
├── server/                 # Express backend
│   ├── config/            # Database config
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Custom middleware
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── uploads/           # Uploaded files
│   └── server.js          # Entry point
└── README.md
```

## License

ISC
