import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/honocreativity');
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
        return conn;
    } catch (error) {
        console.warn(`⚠️  MongoDB Connection Warning: ${error.message}`);
        console.log('Server will start without database. API endpoints will be limited.');
    }
};

export default connectDB;
