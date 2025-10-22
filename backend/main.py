from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import pandas as pd
import numpy as np
from typing import List, Dict, Any
import io
import json
from forecasting import moving_average_forecast, exponential_smoothing_forecast, calculate_mae
from data_processor import load_and_clean_data

app = FastAPI(title="Demand Forecasting API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React app URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Demand Forecasting API", "version": "1.0.0"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.post("/upload-data")
async def upload_data(file: UploadFile = File(...)):
    """Upload and validate CSV data"""
    try:
        # Read file content
        content = await file.read()
        
        # Parse CSV
        df = pd.read_csv(io.StringIO(content.decode('utf-8')))
        
        # Validate columns
        if 'Date' not in df.columns or 'Demand' not in df.columns:
            raise HTTPException(
                status_code=400, 
                detail="CSV must contain 'Date' and 'Demand' columns"
            )
        
        # Clean data
        df['Date'] = pd.to_datetime(df['Date'])
        df.set_index('Date', inplace=True)
        df = df.dropna()
        df = df.sort_index()
        
        # Basic statistics
        stats = {
            'data_points': len(df),
            'date_range': {
                'start': df.index.min().isoformat(),
                'end': df.index.max().isoformat()
            },
            'demand_stats': {
                'mean': float(df['Demand'].mean()),
                'std': float(df['Demand'].std()),
                'min': float(df['Demand'].min()),
                'max': float(df['Demand'].max())
            },
            'warnings': []
        }
        
        # Data quality checks
        if len(df) < 3:
            stats['warnings'].append("Very few data points. Consider adding more historical data.")
        
        if df['Demand'].std() == 0:
            stats['warnings'].append("No variation in demand data. Forecasting may not be meaningful.")
        
        # Check for outliers
        Q1 = df['Demand'].quantile(0.25)
        Q3 = df['Demand'].quantile(0.75)
        IQR = Q3 - Q1
        outliers = df[(df['Demand'] < Q1 - 1.5 * IQR) | (df['Demand'] > Q3 + 1.5 * IQR)]
        if len(outliers) > 0:
            stats['warnings'].append(f"{len(outliers)} potential outliers detected.")
        
        return {
            "success": True,
            "data": df.to_dict('index'),
            "statistics": stats
        }
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/forecast")
async def generate_forecast(request: Dict[str, Any]):
    """Generate forecast using specified method"""
    try:
        # Extract data from request
        data = request.get('data', [])
        method = request.get('method', 'moving_average')
        parameters = request.get('parameters', {})
        
        # Convert data back to DataFrame
        df = pd.DataFrame(data)
        df['Date'] = pd.to_datetime(df['Date'])
        df.set_index('Date', inplace=True)
        
        # Generate forecast based on method
        if method == "moving_average":
            window = parameters.get('window', 3)
            forecast = moving_average_forecast(df['Demand'], window)
        elif method == "exponential_smoothing":
            alpha = parameters.get('alpha', 0.3)
            forecast = exponential_smoothing_forecast(df['Demand'], alpha)
        else:
            raise HTTPException(status_code=400, detail=f"Unsupported method: {method}")
        
        # Calculate metrics
        valid_idx = forecast.dropna().index
        if len(valid_idx) > 0:
            mae = calculate_mae(df['Demand'].loc[valid_idx], forecast.dropna())
            mape = np.mean(np.abs((df['Demand'].loc[valid_idx] - forecast.dropna()) / df['Demand'].loc[valid_idx])) * 100
        else:
            mae = 0
            mape = 0
        
        # Prepare results
        results = []
        for i, (date, row) in enumerate(df.iterrows()):
            results.append({
                'date': date.isoformat(),
                'actual': float(row['Demand']),
                'forecast': float(forecast.iloc[i]) if not pd.isna(forecast.iloc[i]) else None,
                'error': float(row['Demand'] - forecast.iloc[i]) if not pd.isna(forecast.iloc[i]) else None
            })
        
        return {
            "success": True,
            "results": results,
            "metrics": {
                "mae": float(mae),
                "mape": float(mape),
                "valid_forecasts": len(valid_idx)
            },
            "method": method,
            "parameters": parameters
        }
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/compare-methods")
async def compare_methods(request: Dict[str, Any]):
    """Compare different forecasting methods"""
    try:
        # Extract data from request
        data = request.get('data', [])
        
        # Convert data back to DataFrame
        df = pd.DataFrame(data)
        df['Date'] = pd.to_datetime(df['Date'])
        df.set_index('Date', inplace=True)
        
        methods_comparison = {}
        
        # Moving Average with different windows
        for window in [3, 5, 7]:
            ma_forecast = moving_average_forecast(df['Demand'], window)
            valid_idx = ma_forecast.dropna().index
            if len(valid_idx) > 0:
                mae_ma = calculate_mae(df['Demand'].loc[valid_idx], ma_forecast.dropna())
                methods_comparison[f"MA (w={window})"] = {
                    'mae': float(mae_ma),
                    'mape': float(np.mean(np.abs((df['Demand'].loc[valid_idx] - ma_forecast.dropna()) / df['Demand'].loc[valid_idx])) * 100)
                }
        
        # Exponential Smoothing with different alphas
        for alpha in [0.1, 0.3, 0.5, 0.7]:
            es_forecast = exponential_smoothing_forecast(df['Demand'], alpha)
            valid_idx = es_forecast.dropna().index
            if len(valid_idx) > 0:
                mae_es = calculate_mae(df['Demand'].loc[valid_idx], es_forecast.dropna())
                methods_comparison[f"ES (α={alpha})"] = {
                    'mae': float(mae_es),
                    'mape': float(np.mean(np.abs((df['Demand'].loc[valid_idx] - es_forecast.dropna()) / df['Demand'].loc[valid_idx])) * 100)
                }
        
        # Find best method
        best_method = min(methods_comparison.items(), key=lambda x: x[1]['mae'])
        
        return {
            "success": True,
            "comparison": methods_comparison,
            "best_method": {
                "name": best_method[0],
                "metrics": best_method[1]
            }
        }
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/sample-data")
async def get_sample_data():
    """Get sample data for demonstration"""
    try:
        df = load_and_clean_data("data/sample_demand.csv")
        
        results = []
        for date, row in df.iterrows():
            results.append({
                'date': date.isoformat(),
                'actual': float(row['Demand'])
            })
        
        return {
            "success": True,
            "data": results,
            "statistics": {
                'data_points': len(df),
                'date_range': {
                    'start': df.index.min().isoformat(),
                    'end': df.index.max().isoformat()
                },
                'demand_stats': {
                    'mean': float(df['Demand'].mean()),
                    'std': float(df['Demand'].std()),
                    'min': float(df['Demand'].min()),
                    'max': float(df['Demand'].max())
                }
            }
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=5000)
