# Trading Bot

Bot which will help to fetch the data. A modern trading bot application with a Next.js frontend, FastAPI backend, and MongoDB database.

## Architecture

- **Frontend**: Next.js 14 with TypeScript
- **Backend**: FastAPI with Python
- **Database**: MongoDB
- **Authentication**: JWT tokens
- **Real-time Updates**: WebSocket connections

## Features

- Real-time market data visualization
- Trading strategy management
- Portfolio tracking
- Risk management tools
- Historical data analysis
- User authentication and authorization

## Project Structure

```
trading_bot/
├── frontend/          # Next.js application
├── backend/           # FastAPI application
├── shared/            # Shared types/utilities
├── docker-compose.yml # For easy development
└── README.md
```

## Quick Start

### Prerequisites

- Node.js 18+ 
- Python 3.9+
- MongoDB
- Docker (optional)

### Development Setup

1. **Clone and setup environment:**
   ```bash
   cd trading_bot
   python -m venv trading_env
   source trading_env/bin/activate  # On Windows: trading_env\Scripts\activate
   ```

2. **Backend Setup:**
   ```bash
   cd backend
   pip install -r requirements.txt
   uvicorn main:app --reload
   ```

3. **Frontend Setup:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Database Setup:**
   ```bash
   # Start MongoDB (if using Docker)
   docker run -d -p 27017:27017 --name mongodb mongo:latest
   ```

### Using Docker Compose

```bash
docker-compose up -d
```

## API Documentation

Once the backend is running, visit:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Environment Variables

Create `.env` files in both frontend and backend directories:

### Backend (.env)
```
MONGODB_URL=mongodb://localhost:27017/trading_bot
SECRET_KEY=your-secret-key-here
ALPACA_API_KEY=your-alpaca-key
ALPACA_SECRET_KEY=your-alpaca-secret
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_WS_URL=ws://localhost:8000/ws
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

MIT License 
