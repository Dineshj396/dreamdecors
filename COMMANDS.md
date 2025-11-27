# Quick Commands Reference

## Installation Commands

### Install Backend Dependencies
```powershell
cd server
npm install
```

### Install Frontend Dependencies
```powershell
cd client
npm install
```

## Running the Application

### Start Backend (Development Mode)
```powershell
cd server
npm run dev
```

### Start Backend (Production Mode)
```powershell
cd server
npm start
```

### Start Frontend
```powershell
cd client
npm start
```

### Start MongoDB
```powershell
mongod
```

## Useful Commands

### Create Build for Production
```powershell
cd client
npm run build
```

### Clear node_modules and Reinstall
```powershell
# Backend
cd server
Remove-Item -Recurse -Force node_modules
npm install

# Frontend
cd client
Remove-Item -Recurse -Force node_modules
npm install
```

### Check MongoDB Status
```powershell
mongo --eval "db.adminCommand('ping')"
```

## Testing Endpoints with PowerShell

### Test Health Check
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/health" -Method Get
```

### Test User Registration
```powershell
$body = @{
    name = "Test User"
    email = "test@example.com"
    password = "password123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method Post -Body $body -ContentType "application/json"
```

### Test Login
```powershell
$body = @{
    email = "test@example.com"
    password = "password123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login" -Method Post -Body $body -ContentType "application/json"
```

## Access URLs

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Admin Login: http://localhost:3000/admin/login
- User Login: http://localhost:3000/login
- Register: http://localhost:3000/register

## Default Credentials

### Admin
- Email: admin@DreamDecors.com
- Password: Admin@123456

## Package Scripts

### Backend (server/package.json)
- `npm start` - Start server in production mode
- `npm run dev` - Start server with nodemon (auto-restart on changes)

### Frontend (client/package.json)
- `npm start` - Start development server
- `npm run build` - Create production build
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## Environment Variables

Located in `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/event-ecommerce
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
ADMIN_EMAIL=admin@DreamDecors.com
ADMIN_PASSWORD=Admin@123456
```

## Common Issues & Quick Fixes

### Port 5000 already in use
```powershell
# Find process using port 5000
Get-NetTCPConnection -LocalPort 5000

# Kill process by PID
Stop-Process -Id <PID>
```

### Port 3000 already in use
```powershell
# Find process using port 3000
Get-NetTCPConnection -LocalPort 3000

# Kill process by PID
Stop-Process -Id <PID>
```

### Clear React Cache
```powershell
cd client
Remove-Item -Recurse -Force node_modules/.cache
npm start
```

### MongoDB Not Starting
```powershell
# Check if MongoDB service is running
Get-Service -Name MongoDB

# Start MongoDB service
Start-Service -Name MongoDB
```

## Git Commands (Optional)

### Initialize Git Repository
```powershell
git init
git add .
git commit -m "Initial commit: Event Management E-commerce Platform"
```

### Create .gitignore (Already created)
The .gitignore file already includes:
- node_modules/
- .env files
- build files
- uploads/
- logs

### Push to GitHub
```powershell
git remote add origin <your-repository-url>
git branch -M main
git push -u origin main
```

## Development Tips

### Watch Backend Logs
Backend logs automatically display in the terminal when running `npm run dev`

### React Developer Tools
Install React Developer Tools browser extension for debugging

### MongoDB Compass
Use MongoDB Compass GUI to visualize your database:
Connection String: `mongodb://localhost:27017/event-ecommerce`

### VS Code Extensions Recommended
- ES7+ React/Redux/React-Native snippets
- ESLint
- Prettier
- MongoDB for VS Code
- Thunder Client (API testing)

## API Testing

### Using Thunder Client (VS Code Extension)
1. Install Thunder Client extension
2. Create new request
3. Set method and URL
4. Add headers if needed (Authorization: Bearer <token>)
5. Send request

### Using Postman
1. Import the API endpoints
2. Set up environment variables
3. Test all endpoints

## Backup Database

### Export Database
```powershell
mongodump --db event-ecommerce --out ./backup
```

### Import Database
```powershell
mongorestore --db event-ecommerce ./backup/event-ecommerce
```

## Performance Tips

### Backend
- Use `NODE_ENV=production` for production
- Enable compression
- Use PM2 for process management
- Set up proper logging

### Frontend
- Run `npm run build` for production
- Enable code splitting
- Optimize images
- Use lazy loading

## Security Checklist

- ✅ Passwords hashed with bcrypt
- ✅ JWT authentication implemented
- ✅ Protected routes secured
- ✅ Admin routes protected
- ✅ Input validation enabled
- ✅ CORS configured
- ✅ Rate limiting enabled
- ✅ Helmet security headers
- ⚠️ Change JWT_SECRET before production
- ⚠️ Use HTTPS in production
- ⚠️ Set proper CORS origins in production
