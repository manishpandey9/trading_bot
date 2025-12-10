#!/bin/bash

echo "🚀 Setting up Trading Bot Project"
echo "=================================="

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.9+ first."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check if Docker is installed (optional)
if command -v docker &> /dev/null; then
    echo "✅ Docker found - you can use Docker Compose for easy setup"
else
    echo "⚠️  Docker not found - you'll need to set up MongoDB manually"
fi

echo ""
echo "📦 Setting up Backend..."

# Create virtual environment if it doesn't exist
if [ ! -d "trading_env" ]; then
    echo "Creating Python virtual environment..."
    python3 -m venv trading_env
fi

# Activate virtual environment
source trading_env/bin/activate

# Install backend dependencies
echo "Installing Python dependencies..."
cd backend
pip install -r requirements.txt
cd ..

# Copy environment files
if [ ! -f "backend/.env" ]; then
    echo "Creating backend environment file..."
    cp backend/env.example backend/.env
    echo "⚠️  Please update backend/.env with your actual configuration"
fi

echo ""
echo "📦 Setting up Frontend..."

# Install frontend dependencies
cd frontend
npm install
cd ..

# Copy environment files
if [ ! -f "frontend/.env.local" ]; then
    echo "Creating frontend environment file..."
    cp frontend/env.example frontend/.env.local
    echo "⚠️  Please update frontend/.env.local with your actual configuration"
fi

echo ""
echo "🎉 Setup Complete!"
echo ""
echo "Next steps:"
echo "1. Update environment files with your configuration:"
echo "   - backend/.env"
echo "   - frontend/.env.local"
echo ""
echo "2. Start MongoDB:"
echo "   - Option A: Use Docker: docker run -d -p 27017:27017 --name mongodb mongo:latest"
echo "   - Option B: Install MongoDB locally"
echo ""
echo "3. Start the backend:"
echo "   cd backend && source ../trading_env/bin/activate && uvicorn main:app --reload"
echo ""
echo "4. Start the frontend:"
echo "   cd frontend && npm run dev"
echo ""
echo "5. Or use Docker Compose (if Docker is installed):"
echo "   docker-compose up -d"
echo ""
echo "🌐 Access your application:"
echo "   - Frontend: http://localhost:3000"
echo "   - Backend API: http://localhost:8000"
echo "   - API Docs: http://localhost:8000/docs"
echo ""
echo "Happy trading! 📈" 