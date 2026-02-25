import express from 'express';
import Booking from '../models/Booking.js';

const router = express.Router();

// Create booking (public)
router.post('/', async (req, res) => {
    try {
        const { fullName, phone, eventType, eventDate, province, district, budget, specialRequest } = req.body;

        // Validate required fields
        if (!fullName || !phone || !eventType || !eventDate || !province || !district || !budget) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields'
            });
        }

        // Create booking
        const booking = new Booking({
            fullName,
            phone,
            eventType,
            eventDate,
            province,
            district,
            budget,
            specialRequest
        });

        await booking.save();

        res.status(201).json({
            success: true,
            message: 'Booking submitted successfully',
            booking
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get all bookings (public - for statistics only)
router.get('/count', async (req, res) => {
    try {
        const count = await Booking.countDocuments();
        res.status(200).json({
            success: true,
            count
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export default router;
