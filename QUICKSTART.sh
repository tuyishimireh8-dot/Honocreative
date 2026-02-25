#!/bin/bash

# Honocreativity - Quick Start Guide
# This script helps you set up and run the application

echo "╔════════════════════════════════════════════════════════────════╗"
echo "║         HONOCREATIVITY - QUICK START SETUP GUIDE              ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v16+:"
    echo "   https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js is installed: $(node --version)"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed."
    exit 1
fi

echo "✅ npm is installed: $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║                   SETUP COMPLETE!                             ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""
echo "📝 NEXT STEPS:"
echo ""
echo "1️⃣  Ensure MongoDB is running:"
echo "   • Local: mongosh localhost:27017"
echo "   • Cloud: MongoDB Atlas (https://mongodb.com/cloud/atlas)"
echo ""
echo "2️⃣  Update .env file (if needed):"
echo "   nano .env"
echo "   • MONGODB_URI=your-connection-string"
echo "   • JWT_SECRET=your-secret-key"
echo ""
echo "3️⃣  Start the server:"
echo "   npm start          # Production mode"
echo "   npm run dev        # Development mode (auto-reload)"
echo ""
echo "4️⃣  Access the application:"
echo "   🏠 Website:  http://localhost:5000/index.html"
echo "   🔐 Admin:    http://localhost:5000/admin-login.html"
echo "   📊 API:      http://localhost:5000/api"
echo ""
echo "5️⃣  Create admin account:"
echo "   • Visit http://localhost:5000/admin-login.html"
echo "   • Click 'Register'"
echo "   • Create admin credentials"
echo ""
echo "6️⃣  Access admin dashboard:"
echo "   • Login with your credentials"
echo "   • Manage bookings and gallery"
echo ""
echo "📖 For more information, see README.md"
echo ""
echo "Welcome to Honocreativity! 🎉"
echo ""
