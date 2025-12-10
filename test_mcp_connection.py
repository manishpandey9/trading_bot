#!/usr/bin/env python3
"""
Test script to actually connect to MCP server and discover capabilities
"""

import asyncio
import aiohttp
import json
from typing import Dict, Any


async def test_mcp_connection():
    """Test actual connection to MCP server"""
    
    mcp_url = "http://localhost:8082"
    
    print("🔍 Testing MCP Server Connection...")
    print(f"URL: {mcp_url}")
    print("-" * 50)
    
    try:
        async with aiohttp.ClientSession() as session:
            # Test 1: Basic connectivity
            print("1. Testing basic connectivity...")
            try:
                async with session.get(f"{mcp_url}/health") as response:
                    print(f"   Health check status: {response.status}")
                    if response.status == 200:
                        print("   ✅ Server is reachable")
                    else:
                        print(f"   ⚠️  Server responded with status: {response.status}")
            except Exception as e:
                print(f"   ❌ Health check failed: {e}")
            
            # Test 2: Try to get server info
            print("\n2. Testing server info...")
            try:
                async with session.get(f"{mcp_url}/") as response:
                    print(f"   Root endpoint status: {response.status}")
                    if response.status == 200:
                        content = await response.text()
                        print(f"   Response: {content[:200]}...")
            except Exception as e:
                print(f"   ❌ Root endpoint failed: {e}")
            
            # Test 3: Try common MCP endpoints
            print("\n3. Testing common endpoints...")
            endpoints = [
                "/profile",
                "/positions", 
                "/holdings",
                "/orders",
                "/market/quote",
                "/market/historical"
            ]
            
            for endpoint in endpoints:
                try:
                    async with session.get(f"{mcp_url}{endpoint}") as response:
                        print(f"   {endpoint}: {response.status}")
                        if response.status == 200:
                            try:
                                data = await response.json()
                                print(f"      Data keys: {list(data.keys()) if isinstance(data, dict) else 'Not a dict'}")
                            except:
                                print(f"      Response is not JSON")
                except Exception as e:
                    print(f"   {endpoint}: ❌ {e}")
            
            # Test 4: Try POST request for order placement
            print("\n4. Testing order placement endpoint...")
            test_order = {
                "tradingsymbol": "RELIANCE",
                "quantity": 1,
                "transaction_type": "BUY",
                "order_type": "MARKET",
                "product": "CNC",
                "exchange": "NSE"
            }
            
            try:
                async with session.post(f"{mcp_url}/orders", json=test_order) as response:
                    print(f"   POST /orders status: {response.status}")
                    if response.status in [200, 201, 400, 401, 403]:
                        try:
                            data = await response.json()
                            print(f"      Response: {data}")
                        except:
                            print(f"      Response is not JSON")
            except Exception as e:
                print(f"   POST /orders: ❌ {e}")
                
    except Exception as e:
        print(f"❌ Connection test failed: {e}")
    
    print("\n✅ MCP Server connection test completed!")


if __name__ == "__main__":
    asyncio.run(test_mcp_connection()) 