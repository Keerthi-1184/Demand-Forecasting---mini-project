import pytest
import pandas as pd
from forecasting import moving_average_forecast, exponential_smoothing_forecast, calculate_mae

@pytest.fixture
def sample_data():
    return pd.Series([100, 120, 110, 130, 140])

def test_moving_average_forecast(sample_data):
    forecast = moving_average_forecast(sample_data, window=3)
    expected = pd.Series([None, None, 110.0, 120.0, 126.666667])  # NaNs for initial periods
    pd.testing.assert_series_equal(forecast.round(6), expected.round(6), check_dtype=False)

def test_exponential_smoothing_forecast(sample_data):
    forecast = exponential_smoothing_forecast(sample_data, alpha=0.3)
    expected = [100.0, 106.0, 104.2, 113.74, 122.518]
    pd.testing.assert_series_equal(forecast.round(3), pd.Series(expected).round(3))

def test_calculate_mae(sample_data):
    forecast = sample_data.shift(1).fillna(100)  # Simple lag forecast
    mae = calculate_mae(sample_data, forecast)
    assert mae == 18.0  # Calculated manually