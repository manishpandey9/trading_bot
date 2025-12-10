#!/usr/bin/env python3
"""
Script to create a test user in the database
"""

import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from passlib.context import CryptContext


# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


async def create_test_user():
    """Create a test user in the database"""
    
    # Connect to MongoDB
    client = AsyncIOMotorClient("mongodb://localhost:27017")
    db = client.trading_bot
    
    print("🔧 Creating test user...")
    
    try:
        # Check if user already exists
        existing_user = await db.users.find_one({"email": "manish@local.com"})
        if existing_user:
            print("✅ Test user already exists!")
            return
        
        # Create test user
        test_user = {
            "email": "manish@local.com",
            "username": "manish",
            "full_name": "Manish Test",
            "hashed_password": pwd_context.hash("test123"),
            "is_active": True,
            "is_superuser": False,
            "kite_api_key": None,
            "kite_access_token": "sample_kite_access_token_for_testing"
        }
        
        await db.users.insert_one(test_user)
        print("✅ Test user created successfully!")
        print("\nTest User Credentials:")
        print("Email: manish@local.com")
        print("Password: test123")
        
    except Exception as e:
        print(f"❌ Error creating test user: {e}")
    finally:
        client.close()

if __name__ == "__main__":
    asyncio.run(create_test_user()) 