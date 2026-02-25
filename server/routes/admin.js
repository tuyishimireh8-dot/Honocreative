import express from 'express';
import Admin from '../models/Admin.js';
import Booking from '../models/Booking.js';
import Image from '../models/Image.js';
import { protect, generateToken } from '../middleware/auth.js';

const router = express.Router();

// Register Admin (First time only - DISABLED FOR PRODUCTION)
router.post('/register', async (req, res) => {
    try {
        // SECURITY: Check if ANY admin already exists
        const existingAdmin = await Admin.findOne({});
        if (existingAdmin) {
            return res.status(403).json({ 
                success: false, 
                message: 'Admin account already exists. Only ONE admin allowed.' 
            });
        }

        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Please provide email and password' });
        }

        if (password.length < 8) {
            return res.status(400).json({ success: false, message: 'Password must be at least 8 characters' });
        }

        // Validate email format
        const emailRegex = /.+\@.+\..+/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ success: false, message: 'Invalid email format' });
        }

        // Create admin
        const admin = new Admin({
            email,
            password,
            role: 'admin'
        });

        await admin.save();

        const token = generateToken(admin._id);
        res.status(201).json({
            success: true,
            message: 'Admin registered successfully',
            token,
            admin: admin.toJSON()
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Login Admin
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Please provide email and password' });
        }

        // Find admin
        const admin = await Admin.findOne({ email });
        if (!admin) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        // Check password
        const isPasswordMatch = await admin.matchPassword(password);
        if (!isPasswordMatch) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        const token = generateToken(admin._id);
        res.status(200).json({
            success: true,
            message: 'Login successful',
            token,
            admin: admin.toJSON()
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get all bookings (protected)
router.get('/bookings', protect, async (req, res) => {
    try {
        const bookings = await Booking.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            count: bookings.length,
            bookings
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get booking by ID
router.get('/bookings/:id', protect, async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) {
            return res.status(404).json({ success: false, message: 'Booking not found' });
        }
        res.status(200).json({ success: true, booking });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Update booking status (protected)
router.put('/bookings/:id', protect, async (req, res) => {
    try {
        const { status } = req.body;

        if (!['pending', 'confirmed', 'completed'].includes(status)) {
            return res.status(400).json({ success: false, message: 'Invalid status' });
        }

        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!booking) {
            return res.status(404).json({ success: false, message: 'Booking not found' });
        }

        res.status(200).json({
            success: true,
            message: 'Booking updated successfully',
            booking
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Delete booking (protected)
router.delete('/bookings/:id', protect, async (req, res) => {
    try {
        const booking = await Booking.findByIdAndDelete(req.params.id);
        if (!booking) {
            return res.status(404).json({ success: false, message: 'Booking not found' });
        }
        res.status(200).json({
            success: true,
            message: 'Booking deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get dashboard stats (protected)
router.get('/stats', protect, async (req, res) => {
    try {
        const totalBookings = await Booking.countDocuments();
        const totalImages = await Image.countDocuments();
        const pendingBookings = await Booking.countDocuments({ status: 'pending' });
        const confirmedBookings = await Booking.countDocuments({ status: 'confirmed' });
        const completedBookings = await Booking.countDocuments({ status: 'completed' });

        res.status(200).json({
            success: true,
            totalBookings,
            totalImages,
            pendingBookings,
            confirmedBookings,
            completedBookings
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

export default router;
