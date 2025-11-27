# EVENT MANAGEMENT & E-COMMERCE PLATFORM - SETUP GUIDE

## 🚀 Quick Start Guide

### Prerequisites
Before you begin, ensure you have installed:
- **Node.js** (v14.0.0 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **Git** (optional) - [Download here](https://git-scm.com/)

---

## 📦 Installation Steps

### 1. Install Backend Dependencies

Open PowerShell and navigate to the server folder:

```powershell
cd server
npm install
```

This will install:
- express (web framework)
- mongoose (MongoDB ODM)
- bcryptjs (password hashing)
- jsonwebtoken (JWT authentication)
- dotenv (environment variables)
- cors (Cross-Origin Resource Sharing)
- express-validator (input validation)
- multer (file uploads)
- express-rate-limit (API rate limiting)
- helmet (security headers)
- morgan (HTTP request logger)

### 2. Install Frontend Dependencies

Navigate to the client folder:

```powershell
cd ../client
npm install
```

This will install:
- react & react-dom (UI framework)
- react-router-dom (routing)
- axios (HTTP client)
- react-toastify (notifications)
- react-icons (icon library)
- date-fns (date formatting)

---

## ⚙️ Configuration

### 1. Configure Environment Variables

The `.env` file is already created in the `server` folder with default values:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/event-ecommerce
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development

# Admin Credentials
ADMIN_EMAIL=admin@DreamDecors.com
ADMIN_PASSWORD=Admin@123456
```

**⚠️ IMPORTANT:** Change `JWT_SECRET` before deploying to production!

### 2. Create Uploads Folder

Create a folder for file uploads:

```powershell
cd server
mkdir uploads
```

---

## 🗄️ Database Setup

### 1. Start MongoDB

Open a new PowerShell window and start MongoDB:

```powershell
# If MongoDB is installed as a service, it should start automatically
# Otherwise, start it manually:
mongod
```

### 2. Verify MongoDB Connection

The application will automatically create the database and collections on first run.

---

## 🎯 Running the Application

### Option 1: Run Both Servers Separately (Recommended for Development)

**Terminal 1 - Start Backend:**
```powershell
cd server
npm run dev
```

You should see:
```
Server running in development mode on port 5000
MongoDB Connected: localhost
```

**Terminal 2 - Start Frontend:**
```powershell
cd client
npm start
```

The browser should automatically open at `http://localhost:3000`

### Option 2: Run Backend Only
```powershell
cd server
npm start
```

---

## 👤 Access Credentials

### Admin Access
- **URL:** http://localhost:3000/admin/login
- **Email:** admin@DreamDecors.com
- **Password:** Admin@123456

### User Access
- Register a new account at: http://localhost:3000/register
- Or login with any registered user credentials

---

## 📱 Application Features

### ✅ User Features (No Login Required for Browsing)
- ✅ Browse all events and products
- ✅ Search and filter by category, price, date
- ✅ View detailed product/event information
- ✅ Add items to cart (stored in localStorage)

### 🔐 User Features (Login Required)
- ✅ Complete checkout and place orders
- ✅ View order history
- ✅ Track order status
- ✅ Update profile information

### 👨‍💼 Admin Features
- ✅ Secure admin dashboard
- ✅ Add/Edit/Delete products
- ✅ Add/Edit/Delete events
- ✅ View all orders
- ✅ Update order status
- ✅ Update payment status
- ✅ View registered users
- ✅ Dashboard statistics

---

## 🛣️ Application Routes

### Public Routes
- `/` - Home page
- `/events` - Browse events
- `/products` - Browse products
- `/login` - User login
- `/register` - User registration
- `/admin/login` - Admin login
- `/cart` - Shopping cart

### Protected Routes (Requires Login)
- `/checkout` - Checkout page
- `/orders` - User order history
- `/profile` - User profile

### Admin Routes (Requires Admin Login)
- `/admin/dashboard` - Admin dashboard
- `/admin/products` - Manage products
- `/admin/events` - Manage events
- `/admin/orders` - Manage orders
- `/admin/users` - View users

---

## 🔧 API Endpoints

### Authentication
```
POST   /api/auth/register          - Register new user
POST   /api/auth/login             - User login
POST   /api/auth/admin/login       - Admin login
GET    /api/auth/me                - Get current user
PUT    /api/auth/profile           - Update profile
GET    /api/auth/users             - Get all users (admin)
```

### Products
```
GET    /api/products               - Get all products (public)
GET    /api/products/:id           - Get single product (public)
POST   /api/products               - Create product (admin)
PUT    /api/products/:id           - Update product (admin)
DELETE /api/products/:id           - Delete product (admin)
GET    /api/products/categories    - Get categories
```

### Events
```
GET    /api/events                 - Get all events (public)
GET    /api/events/:id             - Get single event (public)
POST   /api/events                 - Create event (admin)
PUT    /api/events/:id             - Update event (admin)
DELETE /api/events/:id             - Delete event (admin)
GET    /api/events/categories      - Get categories
GET    /api/events/featured        - Get featured events
```

### Orders
```
POST   /api/orders                 - Create order (protected)
GET    /api/orders/myorders        - Get user orders (protected)
GET    /api/orders/:id             - Get order by ID (protected)
GET    /api/orders                 - Get all orders (admin)
PUT    /api/orders/:id/status      - Update order status (admin)
PUT    /api/orders/:id/payment     - Update payment status (admin)
GET    /api/orders/stats           - Get order statistics (admin)
```

---

## 🎨 Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing

### Frontend
- **React.js** - UI library
- **React Router** - Routing
- **Context API** - State management
- **Axios** - HTTP client
- **React Toastify** - Notifications
- **React Icons** - Icons

---

## 📂 Project Structure

```
webpr/
├── client/                    # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   ├── EventCard.js
│   │   │   ├── Footer.js
│   │   │   ├── Loading.js
│   │   │   ├── Navbar.js
│   │   │   ├── ProductCard.js
│   │   │   └── ProtectedRoute.js
│   │   ├── context/          # Context providers
│   │   │   ├── AuthContext.js
│   │   │   └── CartContext.js
│   │   ├── pages/            # Page components
│   │   │   ├── Admin/
│   │   │   │   ├── AdminDashboard.js
│   │   │   │   ├── AdminOrders.js
│   │   │   │   └── AdminProducts.js
│   │   │   ├── AdminLogin.js
│   │   │   ├── Cart.js
│   │   │   ├── Checkout.js
│   │   │   ├── Events.js
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Orders.js
│   │   │   ├── Products.js
│   │   │   └── Register.js
│   │   ├── styles/           # CSS files
│   │   ├── utils/            # Utility functions
│   │   │   ├── api.js
│   │   │   └── cartUtils.js
│   │   ├── App.css
│   │   ├── App.js
│   │   ├── index.css
│   │   └── index.js
│   └── package.json
│
├── server/                    # Express backend
│   ├── config/
│   │   └── db.js             # Database connection
│   ├── controllers/          # Route controllers
│   │   ├── authController.js
│   │   ├── eventController.js
│   │   ├── orderController.js
│   │   └── productController.js
│   ├── middleware/           # Custom middleware
│   │   ├── auth.js
│   │   ├── error.js
│   │   └── upload.js
│   ├── models/               # Mongoose models
│   │   ├── Event.js
│   │   ├── Order.js
│   │   ├── Product.js
│   │   └── User.js
│   ├── routes/               # API routes
│   │   ├── authRoutes.js
│   │   ├── eventRoutes.js
│   │   ├── orderRoutes.js
│   │   └── productRoutes.js
│   ├── uploads/              # Uploaded files
│   ├── .env                  # Environment variables
│   ├── package.json
│   └── server.js             # Entry point
│
├── .gitignore
└── README.md
```

---

## 🧪 Testing the Application

### 1. Test Admin Login
1. Go to http://localhost:3000/admin/login
2. Login with admin credentials
3. Verify dashboard loads with statistics

### 2. Add Test Products
1. Navigate to "Manage Products"
2. Click "Add Product"
3. Fill in product details
4. Submit and verify product appears

### 3. Add Test Events
1. Navigate to "Manage Events"
2. Click "Add Event"
3. Fill in event details
4. Submit and verify event appears

### 4. Test User Registration
1. Logout from admin
2. Go to /register
3. Create a new user account
4. Verify you're logged in

### 5. Test Shopping Flow
1. Browse products/events
2. Add items to cart
3. Go to cart
4. Proceed to checkout
5. Fill shipping info
6. Place order
7. Verify order appears in "My Orders"

### 6. Test Admin Order Management
1. Login as admin
2. Go to "Manage Orders"
3. Update order status
4. Update payment status

---

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Make sure MongoDB is running. Start it with `mongod`

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** Change the PORT in `.env` file or kill the process using that port

### Module Not Found Errors
```
Error: Cannot find module 'express'
```
**Solution:** Run `npm install` in the respective folder (client or server)

### CORS Errors
**Solution:** Backend is configured to allow all origins in development. Make sure backend is running.

### JWT Token Errors
**Solution:** Clear localStorage and login again

---

## 🚀 Deployment Tips

### Before Deploying:
1. Change `JWT_SECRET` to a strong random string
2. Update `MONGO_URI` to production database
3. Set `NODE_ENV=production`
4. Add proper CORS origins
5. Enable HTTPS
6. Set up proper file upload storage (AWS S3, Cloudinary, etc.)

### Recommended Platforms:
- **Backend:** Heroku, Railway, Render, DigitalOcean
- **Frontend:** Vercel, Netlify, AWS Amplify
- **Database:** MongoDB Atlas (Free tier available)

---

## 📞 Support

If you encounter any issues:
1. Check the console for error messages
2. Verify all dependencies are installed
3. Ensure MongoDB is running
4. Check that ports 3000 and 5000 are available
5. Review the troubleshooting section above

---

## 🎉 Success!

Your Event Management & E-commerce Platform is now ready! Start by:
1. Adding some products and events as admin
2. Registering as a user
3. Testing the complete shopping flow

**Happy Coding! 🚀**
