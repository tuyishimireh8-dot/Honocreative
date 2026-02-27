# Honocreativity Codebase Instructions

## Project Overview
Full-stack event decoration website (MERN-like) with public booking system, admin dashboard, and gallery management.
- **Frontend**: HTML/CSS/JavaScript (no framework)
- **Backend**: Express.js + MongoDB + Mongoose
- **Auth**: JWT-based with bcryptjs password hashing

## Architecture

### Technology Stack
- **Express.js**: RESTful API backend
- **MongoDB/Mongoose**: Database with schema validation
- **JWT + bcryptjs**: Authentication & password security
- **Multer**: File upload handling for images
- **Helmet**: Security headers, CORS enabled
- **ES6 Modules**: All code uses `import/export` syntax

### Key Components
1. **[Admin Model](server/models/Admin.js)**: Single-admin-only pattern for security
   - Passwords auto-hashed via pre-save hooks
   - Custom `matchPassword()` method for verification
   - `toJSON()` strips password from responses
2. **[Booking Model](server/models/Booking.js)**: Event booking with hardcoded validation
   - Enum constraints: eventType, province (all Rwanda provinces)
   - Phone validation pattern: Rwandan numbers only
   - Status workflow: pending → confirmed → completed
3. **[Image Model](server/models/Image.js)**: Gallery management
   - Categories: Wedding, Birthday, Baby Shower, Engagement, Corporate, Gift
   - Supports both external URLs and uploaded files

## Critical Patterns

### Response Format (Consistent Across All Routes)
```javascript
{
  success: boolean,
  message: string,
  [data/item/count]: optional
}
```
Always use this structure—never return raw data without success/message wrapper.

### Authentication: Bearer Token Pattern
- Generated via `generateToken(adminId)` in [auth.js](server/middleware/auth.js)
- Protected routes use `router.post('/path', protect, handler)` middleware
- Token extracted from `Authorization: Bearer <token>` header
- JWT secret: `process.env.JWT_SECRET` (fallback: 'your_jwt_secret_key_change_in_production')

### Admin Isolation at DB Level
- Only ONE admin account allowed (enforced in [routes/admin.js](server/routes/admin.js) register endpoint)
- Public endpoints (bookings, images read) don't require auth
- Admin-only endpoints: image upload/update/delete, booking management, stats

### File Uploads ([routes/images.js](server/routes/images.js))
- Multer config stores files in `server/uploads/` with auto-generated filenames
- Allowed MIME types: JPEG, PNG, WebP (10MB limit)
- Uploaded files served via `/uploads/<filename>` static route

## Developer Workflows

### Setup & Running
```bash
npm install
npm run seed          # Seeds initial admin (optional)
npm start             # Production server (port 5000)
npm run dev           # Development with nodemon
```

### Database Connection
- Default: `mongodb://localhost:27017/honocreativity`
- Override with `MONGODB_URI` env var
- Connection failures warn but don't crash server

### Key Files & Responsibilities
| File | Purpose |
|------|---------|
| [server/server.js](server/server.js) | Express setup, middleware, route registration |
| [server/config/db.js](server/config/db.js) | MongoDB connection |
| [server/middleware/auth.js](server/middleware/auth.js) | JWT protect middleware + token generation |
| [server/routes/admin.js](server/routes/admin.js) | Admin login/register, booking CRUD, stats |
| [server/routes/bookings.js](server/routes/bookings.js) | Public booking submission, count endpoint |
| [server/routes/images.js](server/routes/images.js) | Image CRUD with multer upload handling |

## Project-Specific Conventions

1. **Enums Over Free Text**: All categorical fields (eventType, province, category, status) use hardcoded enum arrays—update ALL locations when adding new values
2. **Validation on Save**: Mongoose schema validation happens on `.save()`, not middleware
3. **No Test Suite**: `npm test` currently unsupported
4. **Single Page Frontend**: `index.html` (public), `admin-login.html`, `dashboard.html`
5. **Static File Serving**: Root directory served as-is; uploaded images via `/uploads/<filename>`

## Common Tasks

### Add New Booking Event Type
1. Update Booking model enum in [server/models/Booking.js](server/models/Booking.js) line ~16
2. Update frontend form in [index.html](index.html) to match
3. Rebuild/redeploy—all old bookings unaffected

### Add New Gallery Category
1. Update Image model enum in [server/models/Image.js](server/models/Image.js) line ~6
2. Update admin upload form in [dashboard.html](dashboard.html)
3. Client-side filtering in [js/script.js](script.js) handles dynamically

### Secure JWT Secret for Production
- Generate strong secret: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
- Set via `JWT_SECRET` env var before deploying
- Default fallback in [middleware/auth.js](server/middleware/auth.js) is for dev only
