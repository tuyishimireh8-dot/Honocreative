# API Testing Guide - Honocreativity

This guide shows how to test all API endpoints using `curl` commands.

## Prerequisites

- Server running on `http://localhost:5000`
- MongoDB connected and running
- Admin account already created

## Setup Variables

```bash
# Set these variables for easier testing
BASE_URL="http://localhost:5000/api"
ADMIN_EMAIL="admin@honocreativity.com"
ADMIN_PASSWORD="securepassword123"
```

## 1. PUBLIC ENDPOINTS (No Authentication Required)

### 1.1 Get Booking Count
```bash
curl -X GET "$BASE_URL/bookings/count" \
  -H "Content-Type: application/json"

# Response: { "count": 0 }
```

### 1.2 Get All Gallery Images
```bash
curl -X GET "$BASE_URL/images" \
  -H "Content-Type: application/json"

# Response: Array of image objects
```

### 1.3 Get Images by Category
```bash
curl -X GET "$BASE_URL/images/category/Wedding" \
  -H "Content-Type: application/json"

# Categories: Wedding, Birthday, Baby Shower, Engagement, Corporate, Gift
```

### 1.4 Create a Booking
```bash
curl -X POST "$BASE_URL/bookings" \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "John Doe",
    "phone": "+250788123456",
    "eventType": "Wedding Decoration",
    "eventDate": "2024-06-15",
    "province": "Kigali",
    "district": "Kicukiro",
    "budget": 500000,
    "specialRequest": "Include LED lighting"
  }'

# Response: { "success": true, "booking": {...} }
```

## 2. ADMIN ENDPOINTS (Authentication Required)

### 2.1 Admin Registration (First Time Only)
```bash
curl -X POST "$BASE_URL/admin/register" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@honocreativity.com",
    "password": "securepassword123"
  }'

# Response: { "success": true, "token": "eyJhbGc..." }
# Save the token for subsequent requests
```

### 2.2 Admin Login
```bash
curl -X POST "$BASE_URL/admin/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@honocreativity.com",
    "password": "securepassword123"
  }'

# Response: { "success": true, "token": "eyJhbGc..." }
# Save token: TOKEN="eyJhbGc..."
```

### 2.3 Get All Bookings (Protected)
```bash
TOKEN="your-jwt-token-here"

curl -X GET "$BASE_URL/admin/bookings" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN"

# Response: Array of all bookings with full details
```

### 2.4 Get Single Booking (Protected)
```bash
TOKEN="your-jwt-token-here"
BOOKING_ID="64a1b2c3d4e5f6g7h8i9j0k1"

curl -X GET "$BASE_URL/admin/bookings/$BOOKING_ID" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN"

# Response: Single booking object
```

### 2.5 Update Booking Status (Protected)
```bash
TOKEN="your-jwt-token-here"
BOOKING_ID="64a1b2c3d4e5f6g7h8i9j0k1"

curl -X PUT "$BASE_URL/admin/bookings/$BOOKING_ID" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "status": "confirmed"
  }'

# Status options: "pending", "confirmed", "completed"
# Response: { "success": true, "booking": {...} }
```

### 2.6 Delete Booking (Protected)
```bash
TOKEN="your-jwt-token-here"
BOOKING_ID="64a1b2c3d4e5f6g7h8i9j0k1"

curl -X DELETE "$BASE_URL/admin/bookings/$BOOKING_ID" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN"

# Response: { "success": true, "message": "Booking deleted" }
```

### 2.7 Get Dashboard Statistics (Protected)
```bash
TOKEN="your-jwt-token-here"

curl -X GET "$BASE_URL/admin/stats" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN"

# Response: {
#   "totalBookings": 5,
#   "totalImages": 12,
#   "pendingBookings": 2,
#   "confirmedBookings": 3
# }
```

### 2.8 Upload Image (Protected)
```bash
TOKEN="your-jwt-token-here"

# First, create a test image or use an existing one
curl -X POST "$BASE_URL/images/upload" \
  -H "Authorization: Bearer $TOKEN" \
  -F "image=@/path/to/image.jpg" \
  -F "title=Wedding Reception" \
  -F "category=Wedding" \
  -F "description=Beautiful wedding setup"

# Response: { "success": true, "image": {...} }
```

### 2.9 Update Image (Protected)
```bash
TOKEN="your-jwt-token-here"
IMAGE_ID="64a1b2c3d4e5f6g7h8i9j0k1"

curl -X PUT "$BASE_URL/images/$IMAGE_ID" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "title": "New Wedding Reception",
    "category": "Wedding",
    "description": "Updated description"
  }'

# Response: { "success": true, "image": {...} }
```

### 2.10 Delete Image (Protected)
```bash
TOKEN="your-jwt-token-here"
IMAGE_ID="64a1b2c3d4e5f6g7h8i9j0k1"

curl -X DELETE "$BASE_URL/images/$IMAGE_ID" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN"

# Response: { "success": true, "message": "Image deleted" }
```

## Complete Testing Script

Save this as `test-api.sh`:

```bash
#!/bin/bash

BASE_URL="http://localhost:5000/api"
ADMIN_EMAIL="admin@honocreativity.com"
ADMIN_PASSWORD="securepassword123"

echo "🧪 Starting API Tests..."
echo ""

# 1. Register Admin
echo "1️⃣  Registering admin..."
REGISTER=$(curl -s -X POST "$BASE_URL/admin/register" \
  -H "Content-Type: application/json" \
  -d "{
    \"email\": \"$ADMIN_EMAIL\",
    \"password\": \"$ADMIN_PASSWORD\"
  }")

TOKEN=$(echo $REGISTER | grep -o '"token":"[^"]*' | cut -d'"' -f4)
echo "   Token: $TOKEN"
echo ""

# 2. Get stats
echo "2️⃣  Getting dashboard stats..."
curl -s -X GET "$BASE_URL/admin/stats" \
  -H "Authorization: Bearer $TOKEN" | jq '.'
echo ""

# 3. Get all bookings
echo "3️⃣  Getting all bookings..."
curl -s -X GET "$BASE_URL/admin/bookings" \
  -H "Authorization: Bearer $TOKEN" | jq '.'
echo ""

# 4. Get booking count
echo "4️⃣  Getting booking count..."
curl -s -X GET "$BASE_URL/bookings/count" | jq '.'
echo ""

# 5. Get all images
echo "5️⃣  Getting all images..."
curl -s -X GET "$BASE_URL/images" | jq '.'
echo ""

# 6. Create a booking
echo "6️⃣  Creating a test booking..."
curl -s -X POST "$BASE_URL/bookings" \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User",
    "phone": "+250788123456",
    "eventType": "Wedding Decoration",
    "eventDate": "2024-06-15",
    "province": "Kigali",
    "district": "Kicukiro",
    "budget": 500000,
    "specialRequest": "Test booking"
  }' | jq '.'
echo ""

echo "✅ API Tests Complete!"
```

Run it:
```bash
chmod +x test-api.sh
./test-api.sh
```

## Troubleshooting

### 401 Unauthorized
- Token is invalid or expired
- Token not being sent in Authorization header
- Token format should be: `Authorization: Bearer {token}`

### 400 Bad Request
- Missing required fields
- Invalid data format
- Check request body JSON syntax

### 404 Not Found
- Endpoint does not exist
- Check spelling of endpoint
- Verify MongoDB has the ID

### 500 Server Error
- MongoDB connection failed
- Check `.env` MONGODB_URI
- Check MongoDB is running
- Review server logs

## Success Responses

All successful responses follow this format:
```json
{
  "success": true,
  "message": "Operation description",
  "data": {...}
}
```

Error responses:
```json
{
  "success": false,
  "message": "Error description"
}
```

## Headers Required

For protected routes, always include:
```
Authorization: Bearer {jwt-token}
Content-Type: application/json
```

For file uploads:
```
Authorization: Bearer {jwt-token}
Content-Type: multipart/form-data (automatically set)
```

## Event Types

Valid values for `eventType`:
- Wedding Decoration
- Birthday Decoration
- Baby Shower
- Engagement Ceremony
- Corporate Events
- Gift Decoration

## Provinces

Valid values for `province`:
- Kigali
- Eastern
- Western
- Northern
- Southern

## Image Categories

Valid values for `category`:
- Wedding
- Birthday
- Baby Shower
- Engagement
- Corporate
- Gift
