#!/bin/bash

# Honocreativity - Quick Start Script
# This script sets up and starts the complete Honocreativity system

set -e

echo "================================================"
echo "Honocreativity - Event Decoration Website"
echo "================================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js is installed: $(node --version)"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

# Check if Docker is available for MongoDB
if command -v docker &> /dev/null; then
    echo ""
    echo "🐳 Docker detected. Starting MongoDB container..."
    
    # Check if MongoDB container already exists
    if [ "$(docker ps -aq -f name=honocreativity-mongodb)" ]; then
        if [ "$(docker ps -aq -f status=exited -f name=honocreativity-mongodb)" ]; then
            echo "Starting existing MongoDB container..."
            docker start honocreativity-mongodb
        else
            echo "MongoDB container already running"
        fi
    else
        echo "Creating and starting new MongoDB container..."
        docker run -d --name honocreativity-mongodb -p 27017:27017 mongo:latest
    fi
    
    sleep 2
    echo "✅ MongoDB is ready on localhost:27017"
else
    echo "⚠️  Docker not found. Please have MongoDB running on localhost:27017"
fi

# Create admin account
echo ""
echo "👤 Creating admin account..."
npm run seed

# Start the server
echo ""
echo "🚀 Starting Honocreativity server..."
echo ""
npm start
