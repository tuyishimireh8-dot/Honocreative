import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Admin from './models/Admin.js';
import connectDB from './config/db.js';

dotenv.config();

const seedAdmin = async () => {
    try {
        // Connect to database
        await connectDB();

        // Check if admin already exists
        const existingAdmin = await Admin.findOne({});
        
        if (existingAdmin) {
            console.log('\n❌ Admin already exists!');
            console.log(`Admin Email: ${existingAdmin.email}`);
            console.log('Preventing creation of second admin account for security.\n');
            process.exit(0);
        }

        // Create admin with credentials
        const adminEmail = process.env.ADMIN_EMAIL || 'admin@honocreativity.com';
        const adminPassword = process.env.ADMIN_PASSWORD || 'SecurePassword123!';

        const admin = new Admin({
            email: adminEmail,
            password: adminPassword
        });

        await admin.save();

        console.log('\n✅ Admin account created successfully!');
        console.log('==========================================');
        console.log('Admin Email:', adminEmail);
        console.log('Admin Password: (Check .env file)');
        console.log('==========================================');
        console.log('IMPORTANT: Change password after first login!');
        console.log('IMPORTANT: Keep credentials secure!\n');

        process.exit(0);
    } catch (error) {
        console.error('\n❌ Error creating admin:', error.message);
        process.exit(1);
    }
};

seedAdmin();
