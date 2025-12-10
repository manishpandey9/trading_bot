#!/usr/bin/env python3
"""
Test script to explore MCP server capabilities
"""

import asyncio
import json
from typing import Dict, Any


async def test_mcp_server():
    """Test the MCP server and list available capabilities"""
    
    # MCP server URL (update this to match your configuration)
    mcp_url = "http://localhost:8082"
    
    print("🔍 Testing MCP Server...")
    print(f"URL: {mcp_url}")
    print("-" * 50)
    
    try:
        # Test basic connectivity
        print("1. Testing basic connectivity...")
        # You might need to implement this based on your MCP server's interface
        
        # Test available methods
        print("\n2. Testing available methods...")
        test_methods = [
            "get_profile",
            "get_positions", 
            "get_holdings",
            "get_market_quote",
            "place_order",
            "get_order_history",
            "get_historical_data"
        ]
        
        for method in test_methods:
            print(f"   Testing {method}...")
            # Add actual test calls here based on your MCP server's interface
            
        print("\n3. Testing with sample data...")
        
        # Test market quote with sample symbols
        sample_symbols = ["RELIANCE", "TCS", "INFY"]
        print(f"   Testing market quotes for: {sample_symbols}")
        
        # Test historical data
        print("   Testing historical data for RELIANCE...")
        
        print("\n✅ MCP Server test completed!")
        
    except Exception as e:
        print(f"❌ Error testing MCP server: {e}")
        print("Please check if the MCP server is running and accessible")


if __name__ == "__main__":
    asyncio.run(test_mcp_server()) 