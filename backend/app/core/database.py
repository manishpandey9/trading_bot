from motor.motor_asyncio import AsyncIOMotorClient
from app.core.config import settings


class Database:
    """Database connection manager"""
    
    client: AsyncIOMotorClient = None
    database = None


db = Database()


async def init_db():
    """Initialize database connection"""
    db.client = AsyncIOMotorClient(settings.mongodb_url)
    db.database = db.client[settings.database_name]
    print("Connected to MongoDB")


async def close_db():
    """Close database connection"""
    if db.client:
        db.client.close()
        print("Disconnected from MongoDB")


def get_database():
    """Get database instance"""
    return db.database 