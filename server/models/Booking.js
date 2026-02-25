import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: [true, 'Please provide your full name'],
            trim: true
        },
        phone: {
            type: String,
            required: [true, 'Please provide your phone number'],
            match: /^(\+?250|0)(7|2)[0-9]{8}$/
        },
        eventType: {
            type: String,
            required: [true, 'Please select an event type'],
            enum: ['Wedding Decoration', 'Birthday Decoration', 'Baby Shower', 'Engagement Ceremony', 'Corporate Events', 'Gift Decoration']
        },
        eventDate: {
            type: Date,
            required: [true, 'Please provide an event date']
        },
        province: {
            type: String,
            required: [true, 'Please select a province'],
            enum: ['Kigali', 'Eastern', 'Western', 'Northern', 'Southern']
        },
        district: {
            type: String,
            required: [true, 'Please provide a district']
        },
        budget: {
            type: String,
            required: [true, 'Please provide a budget']
        },
        specialRequest: {
            type: String,
            default: ''
        },
        status: {
            type: String,
            default: 'pending',
            enum: ['pending', 'confirmed', 'completed']
        }
    },
    { timestamps: true }
);

const Booking = mongoose.model('Booking', bookingSchema);
export default Booking;
