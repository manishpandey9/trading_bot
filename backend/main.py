from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
from dotenv import load_dotenv

from app.routers import auth, trading, portfolio, market_data
from app.core.database import init_db

# Load environment variables
load_dotenv()

app = FastAPI(
    title="Trading Bot API",
    description="A modern trading bot API with FastAPI",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(
    auth.router, prefix="/api/auth", tags=["Authentication"]
)
app.include_router(trading.router, prefix="/api/trading", tags=["Trading"])
app.include_router(
    portfolio.router, prefix="/api/portfolio", tags=["Portfolio"]
)
app.include_router(
    market_data.router, prefix="/api/market", tags=["Market Data"]
)


@app.on_event("startup")
async def startup_event():
    """Initialize database connection on startup"""
    await init_db()


@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Trading Bot API",
        "version": "1.0.0",
        "docs": "/docs"
    }


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}


if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    ) 