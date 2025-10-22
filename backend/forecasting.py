import pandas as pd
import numpy as np
from statsmodels.tsa.holtwinters import ExponentialSmoothing

def moving_average_forecast(data: pd.Series, window: int = 3) -> pd.Series:
    """
    Compute simple moving average forecast.
    
    Args:
        data: Time series data (e.g., demand values).
        window: Number of periods to average.
    
    Returns:
        Forecasted series (shifted to align with future periods).
    """
    return data.rolling(window=window).mean()

def exponential_smoothing_forecast(data: pd.Series, alpha: float = 0.3) -> pd.Series:
    """
    Simple exponential smoothing forecast.
    
    Args:
        data: Time series data with index (e.g., datetime).
        alpha: Smoothing factor (0 < alpha < 1).
    
    Returns:
        Smoothed series with the same index as input.
    """
    forecast = [data.iloc[0]]  # Initialize with first value
    for t in range(1, len(data)):
        forecast.append(alpha * data.iloc[t] + (1 - alpha) * forecast[t-1])
    return pd.Series(forecast, index=data.index)

def advanced_exponential_smoothing(data: pd.Series, trend: str = 'add', seasonal: str = None, periods: int = None) -> pd.Series:
    """
    Holt-Winters exponential smoothing using statsmodels.
    
    Args:
        data: Time series data.
        trend: 'add' or 'mul' for additive/multiplicative trend.
        seasonal: 'add' or 'mul' for seasonality.
        periods: Seasonal periods (e.g., 12 for monthly).
    
    Returns:
        Fitted values (in-sample forecast).
    """
    model = ExponentialSmoothing(data, trend=trend, seasonal=seasonal, seasonal_periods=periods)
    fit = model.fit()
    return fit.fittedvalues

def calculate_mae(actual: pd.Series, forecast: pd.Series) -> float:
    """Calculate Mean Absolute Error for accuracy."""
    return np.mean(np.abs(actual - forecast))