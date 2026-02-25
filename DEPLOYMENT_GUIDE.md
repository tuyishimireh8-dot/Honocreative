# Honocreativity - Deployment Guide

## System Overview

**Honocreativity** is a complete, production-ready event decoration website with:
- 🌐 Modern responsive frontend
- 🔐 Secure admin system (single admin only)
- 💾 MongoDB database
- 📱 WhatsApp/SMS booking integration
- 📸 Photo gallery management

## Installation & Setup

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Docker)
- npm/yarn package manager

### Step 1: Install Dependencies

```bash
cd /workspaces/Honocreative
npm install
```

### Step 2: Start MongoDB (using Docker)

```bash
docker run -d --name honocreativity-mongodb -p 27017:27017 mongo:latest
```

Or install MongoDB locally for your OS.

### Step 3: Create Admin Account

```bash
npm run seed
```

This creates the ONLY admin account with credentials from `.env` file:
- Email: `tuyishimireh8@gmail.com`
- Password: `Honore@2024!Admin` (change after first login!)

### Step 4: Start the Server

```bash
npm start
```

Or for development with auto-restart:

```bash
npm run dev
```

Server runs on: **http://localhost:5000**

---

## API Endpoints

### Public Endpoints

#### 1. Get All Gallery Images
```bash
GET /api/images
```

Response:
```json
{
  "success": true,
  "count": 5,
  "images": [...]
}
```

#### 2. Get Images by Category
```bash
GET /api/images/category/{category}
```

Categories: `Wedding`, `Birthday`, `Baby Shower`, `Engagement`, `Corporate`, `Gift`

#### 3. Get Booking Count
```bash
GET /api/bookings/count
```

#### 4. Submit Booking
```bash
POST /api/bookings
Content-Type: application/json

{
  "fullName": "John Doe",
  "phone": "0790668251",
  "eventType": "Wedding Decoration",
  "eventDate": "2026-03-15",
  "province": "Kigali",
  "district": "Gasabo",
  "budget": "5000000",
  "specialRequest": "Gold and pink theme"
}
```

---

### Protected Endpoints (Admin Only)

#### Authentication: JWT Bearer Token

All admin endpoints require:
```
Authorization: Bearer {JWT_TOKEN}
```

#### 1. Login
```bash
POST /api/admin/login
Content-Type: application/json

{
  "email": "tuyishimireh8@gmail.com",
  "password": "Honore@2024!Admin"
}
```

Response:
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGc...",
  "admin": {...}
}
```

#### 2. Get All Bookings
```bash
GET /api/admin/bookings
Authorization: Bearer {TOKEN}
```

#### 3. Get Dashboard Stats
```bash
GET /api/admin/stats
Authorization: Bearer {TOKEN}
```

Response:
```json
{
  "success": true,
  "totalBookings": 5,
  "totalImages": 12,
  "pendingBookings": 2,
  "confirmedBookings": 3,
  "completedBookings": 0
}
```

#### 4. Update Booking Status
```bash
PUT /api/admin/bookings/{bookingId}
Authorization: Bearer {TOKEN}
Content-Type: application/json

{
  "status": "confirmed"
}
```

Statuses: `pending`, `confirmed`, `completed`

#### 5. Delete Booking
```bash
DELETE /api/admin/bookings/{bookingId}
Authorization: Bearer {TOKEN}
```

#### 6. Upload Image
```bash
POST /api/images/upload
Authorization: Bearer {TOKEN}
Content-Type: multipart/form-data

- image: (file)
- title: "Wedding 2024"
- category: "Wedding"
- description: "Beautiful wedding setup" (optional)
```

#### 7. Update Image
```bash
PUT /api/images/{imageId}
Authorization: Bearer {TOKEN}
Content-Type: application/json

{
  "title": "Updated Title",
  "category": "Birthday",
  "description": "Updated description"
}
```

#### 8. Delete Image
```bash
DELETE /api/images/{imageId}
Authorization: Bearer {TOKEN}
```

---

## Frontend Pages

### 1. Homepage (`/`)
- Hero section with call-to-action
- Services showcase (6 service types)
- Dynamic gallery from MongoDB
- Booking form with WhatsApp integration
- Why choose us section
- Contact information
- Floating WhatsApp button

### 2. Admin Login (`/admin-login.html`)
- Email/password login form
- Secure JWT authentication
- Redirects to dashboard on success

### 3. Admin Dashboard (`/dashboard.html`)
- **Dashboard Tab**: View statistics
  - Total bookings
  - Pending/Confirmed counts
  - Total images uploaded
  
- **Bookings Tab**: Manage all bookings
  - View all booking details
  - Update status (pending → confirmed → completed)
  - Delete bookings
  - Sortable/searchable table
  
- **Gallery Tab**: Manage photos
  - Upload new images
  - Edit image details (title, category, description)
  - Delete images
  - Responsive grid view

---

## Security Features

### ✅ Implemented

1. **Single Admin System**
   - Only ONE admin account allowed in entire system
   - Seed script prevents duplicate admins
   - Register endpoint blocks if admin exists

2. **Password Security**
   - bcryptjs hashing with 10-salt rounds
   - Minimum 8 characters
   - Removed from API responses

3. **Authentication**
   - JWT tokens with 30-day expiration
   - Bearer token validation on protected routes
   - Automatic logout on 401 Unauthorized

4. **Input Validation**
   - Email format validation
   - Phone number format validation (Rwanda format)
   - Required field validation
   - Enum validation for event types & provinces

5. **File Upload Security**
   - File type validation (JPEG, PNG, WebP only)
   - 10MB file size limit
   - Unique filename generation

6. **HTTP Security**
   - Helmet.js for security headers
   - CORS enabled for cross-origin requests
   - Input/output size limits

7. **Error Handling**
   - Graceful error messages
   - No sensitive data leaks
   - Comprehensive logging

---

## Environment Configuration

Edit `.env` file:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/honocreativity

# Admin
ADMIN_EMAIL=tuyishimireh8@gmail.com
ADMIN_PASSWORD=Honore@2024!Admin

# Security
JWT_SECRET=your_secret_key_change_in_production

# Server
NODE_ENV=development
PORT=5000

# Business Info
BUSINESS_NAME=Honocreativity
OWNER_NAME=Tuyishimire Honore
PHONE=0790668251
EMAIL=tuyishimireh8@gmail.com

# Files
MAX_FILE_SIZE=10485760
UPLOAD_DIR=server/uploads

# CORS
CORS_ORIGIN=*
```

---

## Booking Flow

### User Submits Booking
1. User fills booking form on homepage
2. JavaScript validates all inputs
3. API POST to `/api/bookings` saves to database
4. WhatsApp message is generated with booking details
5. User is redirected to WhatsApp with pre-filled message
6. Admin receives booking in dashboard

### Admin Controls Booking
1. Admin logs in to dashboard
2. Views all pending bookings
3. Can confirm, update, or delete bookings
4. Status changes appear in real-time

### WhatsApp Integration
- Booking form generates formatted message
- Message includes all booking details
- Automatically opens WhatsApp chat with business
- Phone: **+250790668251**

---

## Testing Your Installation

### 1. Test API is Running
```bash
curl http://localhost:5000/api
```

### 2. Create Admin Account
```bash
npm run seed
```

### 3. Login as Admin
```bash
curl -X POST http://localhost:5000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"email":"tuyishimireh8@gmail.com","password":"Honore@2024!Admin"}'
```

### 4. Submit Test Booking
```bash
curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User",
    "phone": "0790668251",
    "eventType": "Wedding Decoration",
    "eventDate": "2026-03-15",
    "province": "Kigali",
    "district": "Gasabo",
    "budget": "5000000",
    "specialRequest": "Test booking"
  }'
```

### 5. Fetch Bookings (with token)
```bash
TOKEN="your_token_here"
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:5000/api/admin/bookings
```

---

## Production Deployment

### 1. Environment Setup
```bash
NODE_ENV=production
JWT_SECRET=use_strong_random_secret
MONGODB_URI=your_production_mongodb_connection
```

### 2. Database
- Use MongoDB Atlas or managed MongoDB service
- Enable SSL/TLS connections
- Use strong passwords
- Set up automated backups

### 3. Server Hosting
- Use PM2 for process management
- Enable HTTPS with proper SSL certificate
- Set up reverse proxy (Nginx/Apache)
- Enable rate limiting

### 4. PM2 Setup
```bash
npm install -g pm2
pm2 start server/server.js --name "honocreativity"
pm2 save
pm2 startup
```

### 5. Domain Configuration
- Point domain to server IP
- Set up SSL certificate
- Configure CORS for your domain

---

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solution**: Start MongoDB
```bash
docker run -d -p 27017:27017 mongo:latest
# or
mongod
```

### Port Already in Use
```
Error: listen EADDRINUSE :::5000
```

**Solution**: Kill process on port 5000
```bash
lsof -i :5000
kill -9 <PID>
```

### Admin Creation Fails
```
Error: Admin account already exists
```

**Solution**: Only one admin is allowed. This is intentional for security.
To reset, delete MongoDB collection:
```bash
# In MongoDB shell
db.admins.deleteMany({})
npm run seed
```

### File Upload Fails
- Check file size < 10MB
- Ensure file type is JPEG, PNG, or WebP
- Check folder permissions on `server/uploads/`

---

## Key Files

```
/workspaces/Honocreative/
├── server/
│   ├── server.js           # Express server
│   ├── seedAdmin.js        # Admin creation script
│   ├── config/
│   │   └── db.js          # MongoDB connection
│   ├── models/
│   │   ├── Admin.js       # Admin schema
│   │   ├── Booking.js     # Booking schema
│   │   └── Image.js       # Gallery image schema
│   ├── routes/
│   │   ├── admin.js       # Admin endpoints
│   │   ├── bookings.js    # Booking endpoints
│   │   └── images.js      # Image endpoints
│   ├── middleware/
│   │   └── auth.js        # JWT authentication
│   └── uploads/           # Uploaded images
├── index.html             # Homepage
├── admin-login.html       # Admin login page
├── dashboard.html         # Admin dashboard
├── script.js              # Frontend scripts
├── styles.css             # Frontend styles
├── .env                   # Environment config
└── package.json           # Dependencies
```

---

## Support & Maintenance

### Regular Tasks
- Monitor disk space for uploads
- Review admin console logs
- Backup MongoDB regularly
- Update npm packages quarterly

### Contact
- **Owner**: Tuyishimire Honore
- **Phone**: 0790668251
- **Email**: tuyishimireh8@gmail.com
- **WhatsApp**: https://wa.me/250790668251

---

## Version
- **Current**: 1.0.0
- **Last Updated**: February 23, 2026
- **Status**: Production Ready ✅

---

## License
MIT License - Open for commercial use
