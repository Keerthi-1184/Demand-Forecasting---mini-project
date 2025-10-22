import pandas as pd

def load_and_clean_data(file_path: str) -> pd.DataFrame:
    """
    Load CSV and clean data.
    
    Args:
        file_path: Path to CSV file.
    
    Returns:
        Cleaned DataFrame with 'Date' as index and 'Demand' column.
    """
    df = pd.read_csv(file_path)
    if 'Date' not in df.columns or 'Demand' not in df.columns:
        raise ValueError("CSV must have 'Date' and 'Demand' columns.")
    df['Date'] = pd.to_datetime(df['Date'])
    df.set_index('Date', inplace=True)
    df = df.dropna()  # Drop missing values
    df = df.sort_index()  # Ensure chronological order
    return df

def validate_data(data: pd.DataFrame) -> bool:
    """Basic validation: Check for numeric demand and sorted dates."""
    if not pd.api.types.is_numeric_dtype(data['Demand']):
        return False
    return data.index.is_monotonic_increasing