import mongoose from 'mongoose';

const imageSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Please provide an image title'],
            trim: true
        },
        category: {
            type: String,
            required: [true, 'Please select a category'],
            enum: ['Wedding', 'Birthday', 'Baby Shower', 'Engagement', 'Corporate', 'Gift'],
            default: 'Wedding'
        },
        imageUrl: {
            type: String,
            required: [true, 'Please provide an image URL']
        },
        imageFile: {
            type: String,
            default: null
        },
        description: {
            type: String,
            default: ''
        }
    },
    { timestamps: true }
);

const Image = mongoose.model('Image', imageSchema);
export default Image;
