import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import adminRoutes from './routes/admin.js';
import bookingRoutes from './routes/bookings.js';
import imageRoutes from './routes/images.js';

// Load environment variables
dotenv.config();

// Initialize express app
const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(helmet()); // Security headers
app.use(cors()); // Cross-Origin Resource Sharing
app.use(express.json({ limit: '10MB' })); // JSON body parser
app.use(express.urlencoded({ limit: '10MB', extended: true })); // URL-encoded body parser

// Serve static files (uploads)
app.use('/uploads', express.static('server/uploads'));
app.use(express.static('.')); // Serve client files

// API Routes
app.use('/api/admin', adminRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/images', imageRoutes);

// Root endpoint
app.get('/api', (req, res) => {
    res.json({
        success: true,
        message: 'Honocreativity API - Event Decoration',
        version: '1.0.0',
        endpoints: {
            public: [
                'GET /api/images - Get all gallery images',
                'GET /api/images/category/:category - Get images by category',
                'GET /api/bookings/count - Get total bookings count',
                'POST /api/bookings - Submit a booking'
            ],
            admin: [
                'POST /api/admin/register - Register admin (first time only)',
                'POST /api/admin/login - Login admin',
                'GET /api/admin/bookings - Get all bookings (protected)',
                'GET /api/admin/bookings/:id - Get booking by ID (protected)',
                'PUT /api/admin/bookings/:id - Update booking status (protected)',
                'DELETE /api/admin/bookings/:id - Delete booking (protected)',
                'GET /api/admin/stats - Get dashboard stats (protected)',
                'POST /api/images/upload - Upload image (protected)',
                'PUT /api/images/:id - Update image (protected)',
                'DELETE /api/images/:id - Delete image (protected)'
            ]
        }
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found'
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({
        success: false,
        message: err.message || 'Server error'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`\n====================================`);
    console.log(`Honocreativity API Server`);
    console.log(`====================================`);
    console.log(`Server is running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`API: http://localhost:${PORT}/api`);
    console.log(`====================================\n`);
});

export default app;
