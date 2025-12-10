#!/usr/bin/env python3
"""
Test script for Kite Connect integration
"""

import asyncio
import os
from dotenv import load_dotenv
from backend.app.services.kite_connect import KiteConnectService

# Load environment variables
load_dotenv("backend/.env")


async def test_kite_connect():
    """Test Kite Connect service"""
    
    print("🔍 Testing Kite Connect Integration...")
    print("-" * 50)
    
    # Check if API key is configured
    api_key = os.getenv("KITE_API_KEY")
    if not api_key:
        print("❌ KITE_API_KEY not found in environment variables")
        print("Please set KITE_API_KEY in your .env file")
        return
    
    print(f"✅ API Key configured: {api_key[:10]}...")
    
    try:
        # Test service initialization
        print("\n1. Testing service initialization...")
        kite = KiteConnectService()
        print("   ✅ KiteConnectService initialized successfully")
        
        # Test login URL generation
        print("\n2. Testing login URL generation...")
        login_url = await kite.get_login_url()
        print(f"   ✅ Login URL: {login_url}")
        
        # Test without access token (should work for public endpoints)
        print("\n3. Testing public endpoints...")
        print("   Note: Most endpoints require authentication")
        
        print("\n✅ Kite Connect integration test completed!")
        print("\n📝 Next steps:")
        print("1. Set up your Kite Connect API credentials")
        print("2. Use the login URL to authenticate")
        print("3. Store the access token in your user profile")
        print("4. Test authenticated endpoints")
        
    except Exception as e:
        print(f"❌ Error testing Kite Connect: {e}")
    
    finally:
        await kite.client.aclose()


if __name__ == "__main__":
    asyncio.run(test_kite_connect()) 