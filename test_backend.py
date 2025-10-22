#!/usr/bin/env python3
"""
Simple test script to verify backend functionality
"""
import requests
import json

def test_backend():
    base_url = "http://localhost:5000"
    
    print("🔍 Testing Backend API...")
    
    # Test 1: Health check
    try:
        response = requests.get(f"{base_url}/health")
        print(f"✅ Health check: {response.status_code} - {response.json()}")
    except Exception as e:
        print(f"❌ Health check failed: {e}")
        return False
    
    # Test 2: Sample data
    try:
        response = requests.get(f"{base_url}/sample-data")
        data = response.json()
        print(f"✅ Sample data: {response.status_code} - {len(data.get('data', []))} records")
    except Exception as e:
        print(f"❌ Sample data failed: {e}")
        return False
    
    # Test 3: Forecast with sample data
    try:
        sample_data = [
            {"Date": "2024-01-01", "Demand": 100},
            {"Date": "2024-02-01", "Demand": 120},
            {"Date": "2024-03-01", "Demand": 110}
        ]
        
        response = requests.post(f"{base_url}/forecast", json={
            "data": sample_data,
            "method": "moving_average",
            "parameters": {"window": 3}
        })
        
        if response.status_code == 200:
            result = response.json()
            print(f"✅ Forecast: {response.status_code} - {len(result.get('results', []))} results")
        else:
            print(f"❌ Forecast failed: {response.status_code} - {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Forecast test failed: {e}")
        return False
    
    print("🎉 All backend tests passed!")
    return True

if __name__ == "__main__":
    test_backend()
