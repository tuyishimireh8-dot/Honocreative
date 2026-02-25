import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import Image from '../models/Image.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Configure multer for image upload
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadDir = 'server/uploads';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const fileFilter = (req, file, cb) => {
    const allowedMimes = ['image/jpeg', 'image/png', 'image/webp'];
    if (allowedMimes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Only JPEG, PNG, and WebP images are allowed'), false);
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// Get all images (public)
router.get('/', async (req, res) => {
    try {
        const images = await Image.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            count: images.length,
            images
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get images by category (public)
router.get('/category/:category', async (req, res) => {
    try {
        const images = await Image.find({ category: req.params.category }).sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            count: images.length,
            images
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Upload image (protected - admin only)
router.post('/upload', protect, upload.single('image'), async (req, res) => {
    try {
        const { title, category, description } = req.body;

        if (!title || !category) {
            return res.status(400).json({
                success: false,
                message: 'Please provide title and category'
            });
        }

        const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

        const image = new Image({
            title,
            category,
            description,
            imageUrl,
            imageFile: req.file ? req.file.filename : null
        });

        await image.save();

        res.status(201).json({
            success: true,
            message: 'Image uploaded successfully',
            image
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Update image (protected - admin only)
router.put('/:id', protect, async (req, res) => {
    try {
        const { title, category, description } = req.body;

        const image = await Image.findByIdAndUpdate(
            req.params.id,
            { title, category, description },
            { new: true, runValidators: true }
        );

        if (!image) {
            return res.status(404).json({ success: false, message: 'Image not found' });
        }

        res.status(200).json({
            success: true,
            message: 'Image updated successfully',
            image
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Delete image (protected - admin only)
router.delete('/:id', protect, async (req, res) => {
    try {
        const image = await Image.findByIdAndDelete(req.params.id);

        if (!image) {
            return res.status(404).json({ success: false, message: 'Image not found' });
        }

        // Delete file from server
        if (image.imageFile) {
            const filePath = `server/uploads/${image.imageFile}`;
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }

        res.status(200).json({
            success: true,
            message: 'Image deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export default router;
