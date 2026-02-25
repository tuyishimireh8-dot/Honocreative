# Honocreativity - Event Decoration Website

Production-ready full-stack event decoration website for **Honocreativity** with admin dashboard, booking management, and gallery image management.

## 🎯 Overview

**Honocreativity** is a luxury event decoration website built with modern technologies offering:
- ✨ Beautiful responsive design with glassmorphism effects
- 📱 Responsive mobile-first layout
- 🎟️ Integrated booking system with API persistence
- 🖼️ Gallery image management with upload functionality
- 🔐 Secure admin authentication with JWT tokens
- 📊 Admin dashboard for managing bookings and gallery
- 🌐 RESTful API backend with MongoDB

**Business Information:**
- **Business Name:** Honocreativity
- **Tagline:** Elegant Events & Decor
- **Owner:** Tuyishimire Honore
- **Phone & WhatsApp:** +250 790 668 251
- **Email:** tuyishimireh8@gmail.com
- **Service Area:** All provinces in Rwanda

## 📁 Project Structure

```
├── server/                    # Node.js backend
│   ├── config/
│   │   └── db.js             # MongoDB connection
│   ├── models/
│   │   ├── Admin.js          # Admin authentication schema
│   │   ├── Booking.js        # Event booking schema
│   │   └── Image.js          # Gallery image schema
│   ├── middleware/
│   │   └── auth.js           # JWT authentication
│   ├── routes/
│   │   ├── admin.js          # Admin API routes
│   │   ├── bookings.js       # Public booking routes
│   │   └── images.js         # Image management routes
│   ├── uploads/              # Uploaded images directory
│   └── server.js             # Express server entry point
├── js/
│   ├── admin-auth.js         # Admin login/register logic
│   └── dashboard.js          # Admin dashboard logic
├── images/                   # Local gallery images
├── index.html                # Public website homepage
├── admin-login.html          # Admin authentication page
├── dashboard.html            # Admin dashboard page
├── styles.css                # Public website styles
├── script.js                 # Public website JavaScript
├── package.json              # Node.js dependencies
├── .env                      # Environment variables (development)
├── .env.example              # Environment variables template
└── README.md                 # This file
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v16+)
- **MongoDB** (local or cloud instance)
- **npm** or **yarn**

### Installation
```bash
# Linux/Mac
open index.html

# Or use your browser's File > Open
# Or drag index.html into browser window
```

### Option 2: Using Python HTTP Server
```bash
# Python 3
python -m http.server 8000

# Then visit: http://localhost:8000
```

### Option 3: Using Node.js HTTP Server
```bash
# Install http-server globally
npm install -g http-server

# Run from project directory
http-server

# Then visit: http://localhost:8080
```

### Option 4: VS Code Live Server
- Install "Live Server" extension in VS Code
- Right-click on `index.html`
- Select "Open with Live Server"

## 📱 Responsive Design

1. **Clone and setup:**
```bash
cd /workspaces/Honocreative
npm install
```

2. **Configure environment variables:**

Create a `.env` file in the root directory:
```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/honocreativity

# JWT Configuration
JWT_SECRET=your-secret-key-here-change-in-production

# Server Configuration
PORT=5000
CORS_ORIGIN=*

# For production, update these:
# MONGODB_URI=your-mongodb-atlas-url
# JWT_SECRET=strong-random-secret-key
```

3. **Start MongoDB:**
```bash
# macOS with Homebrew
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Or use MongoDB Atlas (cloud)
```

4. **Start the development server:**

For regular node:
```bash
npm start
```

For auto-reload with nodemon:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

5. **Access the website:**
- 🏠 Public website: Open `index.html` directly or use a local server
- 🔐 Admin login: Navigate to `/admin-login.html`
- 📊 Admin dashboard: Navigate to `/dashboard.html` (after login)

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Public Endpoints

#### Create Booking
```
POST /bookings
Content-Type: application/json

{
  "fullName": "John Doe",
  "phone": "+250788123456",
  "eventType": "Wedding Decoration",
  "eventDate": "2024-06-15",
  "province": "Kigali",
  "district": "Kicukiro",
  "budget": 500000,
  "specialRequest": "Include LED lighting"
}

Response: { success: true, booking: {...} }
```

#### Get Booking Count
```
GET /bookings/count

Response: { count: 42 }
```

#### Get All Images
```
GET /images

Response: [
  {
    "_id": "...",
    "title": "Wedding Reception",
    "category": "Wedding",
    "imageUrl": "/uploads/image.jpg",
    "description": "Beautiful wedding setup"
  }
]
```

#### Get Images by Category
```
GET /images/category/:category

Categories: Wedding, Birthday, Baby Shower, Engagement, Corporate, Gift
```

### Admin Endpoints (Require JWT Token)

#### Register Admin (First Time Only)
```
POST /admin/register
Content-Type: application/json

{
  "email": "admin@honocreativity.com",
  "password": "securepassword123"
}

Response: { success: true, token: "jwt-token..." }
```

#### Admin Login
```
POST /admin/login
Content-Type: application/json

{
  "email": "admin@honocreativity.com",
  "password": "securepassword123"
}

Response: { success: true, token: "jwt-token..." }
```

#### Get All Bookings
```
GET /admin/bookings
Authorization: Bearer {token}

Response: [
  {
    "_id": "...",
    "fullName": "John Doe",
    "status": "pending",
    ...
  }
]
```

#### Update Booking Status
```
PUT /admin/bookings/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "status": "confirmed"  // or "completed"
}
```

#### Delete Booking
```
DELETE /admin/bookings/:id
Authorization: Bearer {token}
```

#### Get Dashboard Statistics
```
GET /admin/stats
Authorization: Bearer {token}

Response: {
  "totalBookings": 42,
  "totalImages": 18,
  "pendingBookings": 5,
  "confirmedBookings": 10
}
```

#### Upload Image
```
POST /images/upload
Authorization: Bearer {token}
Content-Type: multipart/form-data

Form Data:
- image: (file)
- title: "Wedding Hall"
- category: "Wedding"
- description: "Beautiful hall with lighting"

Response: { success: true, image: {...} }
```

#### Update Image
```
PUT /images/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "New Title",
  "category": "Birthday",
  "description": "Updated description"
}
```

#### Delete Image
```
DELETE /images/:id
Authorization: Bearer {token}
```

## 🔐 Authentication Flow

### Admin Registration & Login

1. **First Time Setup (Admin Registration)**
   - Admin visits `/admin-login.html`
   - Clicks "Register" 
   - Enters email, password, and password confirmation
   - System creates admin user with bcrypt-hashed password
   - JWT token is generated and stored in localStorage

2. **Subsequent Logins**
   - Admin visits `/admin-login.html`
   - Enters email and password
   - System verifies credentials
   - JWT token is generated (30-day expiration)
   - Token stored in localStorage: `window.localStorage.getItem('adminToken')`

3. **Protected Routes**
   - All admin routes check for valid JWT token in Authorization header
   - Token format: `Authorization: Bearer {token}`
   - Invalid/expired tokens return 401 Unauthorized

4. **Dashboard Access**
   - Dashboard checks for token on page load
   - Redirects to login if no token found
   - Token is sent with every API request

## 🖼️ Image Upload Configuration

### File Specifications
- **Allowed formats:** JPG, PNG, WebP
- **Maximum size:** 10MB
- **Storage location:** `/server/uploads/`
- **File naming:** Auto-generated with timestamp (prevents conflicts)

### Upload Process
1. Select image via drag-and-drop or file picker
2. Enter title, category, and optional description
3. Preview image before uploading
4. Submit form with Authorization token
5. Image saved to disk and metadata stored in MongoDB

## 🗄️ Database Schemas

### Admin Schema
```javascript
{
  email: String (unique, lowercased),
  password: String (bcrypt hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Booking Schema
```javascript
{
  fullName: String,
  phone: String (Rwanda format validation),
  eventType: String (enum),
  eventDate: Date,
  province: String (enum),
  district: String,
  budget: Number,
  specialRequest: String,
  status: String (pending, confirmed, completed),
  createdAt: Date,
  updatedAt: Date
}
```

### Image Schema
```javascript
{
  title: String,
  category: String (enum),
  imageUrl: String (path to uploaded file),
  imageFile: String (original filename),
  description: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🎨 Features

### Public Website
- ✨ Luxurious design with glassmorphism effects
- 🎞️ Interactive gallery with lightbox (loaded from API)
- 📋 Event booking form with validation (stored in database)
- 📱 Fully responsive mobile design
- 🎯 Smooth scroll animations
- 📊 Animated statistics counters
- 🔗 WhatsApp/Phone integration

### Admin Dashboard
- 📊 Statistics overview (total bookings, images, pending, confirmed)
- 📅 Booking management (view, confirm, delete)
- 🖼️ Gallery management (upload, edit, delete)
- 🔐 Secure JWT-based authentication
- 📱 Responsive admin interface
- ⚡ Real-time data updates

## 🛠️ Development

### Running in Development Mode
```bash
npm run dev
```
Uses nodemon for automatic restart on file changes.

### Available Scripts
```bash
npm start    # Start server (production mode)
npm run dev  # Start with nodemon (development)
```

## 📦 Dependencies

### Backend
- **express** (^4.18.2) - Web framework
- **mongoose** (^8.0.0) - MongoDB ODM
- **jsonwebtoken** (^9.1.2) - JWT tokens
- **bcryptjs** (^2.4.3) - Password hashing
- **multer** (^1.4.5-lts.1) - File uploads
- **cors** (^2.8.5) - Cross-origin requests
- **helmet** (^7.1.0) - Security headers
- **dotenv** (^16.3.1) - Environment variables
- **express-validator** (^7.0.0) - Input validation

### Development
- **nodemon** (^3.0.2) - Auto-reload during development

## 🚢 Deployment

### Deploy to Render.com

1. **Push code to GitHub:**
```bash
git add .
git commit -m "Full-stack event booking system"
git push origin main
```

2. **Create Render service:**
   - Go to [render.com](https://render.com)
   - New → Web Service
   - Connect GitHub repository
   - Set environment variables:
     ```
     MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/honocreativity
     JWT_SECRET=your-production-secret-key
     NODE_ENV=production
     ```
   - Deploy

3. **Update CORS in production:**
```javascript
// In server.js
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'https://your-domain.com';
```

### Deploy to Railway.app

1. **Connect repository to Railway**
2. **Set environment variables in Railway dashboard**
3. **Deploy automatically on push**
4. **Configure custom domain**

### Deploy Frontend to Netlify/Vercel

Frontend files can be hosted separately:
1. Host HTML, CSS, JS files on Netlify or Vercel
2. Update API_URL in script.js to production API URL
3. Set proper CORS headers in backend

### Set MongoDB Atlas (Production Database)

1. Go to [mongodb.com](https://mongodb.com/cloud/atlas)
2. Create database cluster
3. Get connection string
4. Set `MONGODB_URI` environment variable

## ⚠️ Security Considerations

### For Production

1. **Change JWT_SECRET:**
```bash
# Generate a strong secret
openssl rand -base64 32
```

2. **Enable HTTPS:**
- Use SSL/TLS certificate
- Update API_URL to https://
- Set secure cookies

3. **Environment Variables:**
- Never commit `.env` file
- Use `.env.example` as template
- Set all variables in production environment
- Rotate secrets periodically

4. **Rate Limiting** (Optional, recommended):
```bash
npm install express-rate-limit
```

5. **Input Validation:**
- All inputs validated on server-side
- Phone number format checked
- Budget and dates validated
- File uploads validated by type and size

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check MongoDB is running
mongo --version

# Check local MongoDB
mongosh localhost:27017
```

### CORS Errors
```
Access to XMLHttpRequest has been blocked by CORS policy
```
Solution: Ensure `CORS_ORIGIN` in `.env` matches your frontend URL

### JWT Token Issues
- Token expired? Admin must login again
- Token not sent? Check Authorization header format: `Bearer {token}`
- Clear browser localStorage if issues persist

### File Upload Failures
- Check `/server/uploads/` directory exists and is writable
- Verify file size < 10MB
- Confirm file type is jpg, png, or webp
- Check disk space available

## 📞 Support Contact

**Honocreativity Event Decoration**
- 📱 WhatsApp/Phone: +250 790 668 251
- 📧 Email: tuyishimireh8@gmail.com
- 💼 Owner: Tuyishimire Honore

## 📄 License

MIT License - Feel free to use for personal or commercial projects.

## ✅ Production Checklist

- [ ] MongoDB Atlas account created
- [ ] JWT_SECRET changed and secured
- [ ] Deployment platform configured (Render/Railway)
- [ ] Environment variables set on host
- [ ] HTTPS/SSL enabled
- [ ] CORS configured for production domain
- [ ] API tested with curl/Postman
- [ ] Admin login credentials created
- [ ] Gallery images uploaded via admin
- [ ] Bookings tested end-to-end
- [ ] Email notifications configured (optional)
- [ ] Backups configured
- [ ] Domain name configured
- [ ] 404/error pages tested

## 🎓 Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Mongoose Guide](https://mongoosejs.com/)
- [JWT Authentication](https://jwt.io/)
- [RESTful API Best Practices](https://restfulapi.net/)
- [Node.js Security](https://nodejs.org/en/docs/guides/security/)
- [Deployment Best Practices](https://12factor.net/)

---

**Last Updated:** January 2024
**Version:** 2.0.0 (Full-Stack Production Ready)
**Status:** ✅ Production Ready

Built with ❤️ for Honocreativity by Tuyishimire Honore
