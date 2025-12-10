#!/usr/bin/env python3
"""
Test script to fetch stock data from Zerodha and populate dashboard
"""

import asyncio
import httpx
import json
from datetime import datetime

# Popular Indian stocks for testing
POPULAR_STOCKS = [
    "RELIANCE", "TCS", "HDFCBANK", "INFY", "ICICIBANK", 
    "HINDUNILVR", "ITC", "SBIN", "BHARTIARTL", "KOTAKBANK"
]

async def test_zerodha_integration():
    """Test Zerodha integration and fetch stock data"""
    
    print("🔍 Testing Zerodha Integration...")
    print("-" * 50)
    
    # Test 1: Get login URL
    print("1. Testing login URL...")
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get("http://localhost:8000/trading/login-url")
            if response.status_code == 200:
                data = response.json()
                print(f"   ✅ Login URL: {data.get('login_url', 'N/A')}")
            else:
                print(f"   ❌ Failed to get login URL: {response.status_code}")
    except Exception as e:
        print(f"   ❌ Error: {e}")
    
    # Test 2: Test market data endpoints (these might work without auth)
    print("\n2. Testing market data endpoints...")
    try:
        async with httpx.AsyncClient() as client:
            # Test instruments endpoint
            response = await client.get("http://localhost:8000/market/instruments?exchange=NSE")
            if response.status_code == 200:
                instruments = response.json()
                print(f"   ✅ Found {len(instruments)} NSE instruments")
                
                # Get first few instruments for testing
                if instruments:
                    sample_instruments = instruments[:5]
                    print("   Sample instruments:")
                    for inst in sample_instruments:
                        print(f"     - {inst.get('tradingsymbol', 'N/A')} ({inst.get('instrument_token', 'N/A')})")
            else:
                print(f"   ❌ Failed to get instruments: {response.status_code}")
    except Exception as e:
        print(f"   ❌ Error: {e}")
    
    print("\n📝 Next Steps:")
    print("1. You need to authenticate with Zerodha to get real data")
    print("2. Use the login URL to get a request token")
    print("3. Generate an access token using the request token")
    print("4. The dashboard will then show real stock data")

if __name__ == "__main__":
    asyncio.run(test_zerodha_integration()) 