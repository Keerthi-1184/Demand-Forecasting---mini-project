# Supply Chain Demand Forecaster

A modern, full-stack application for demand forecasting in supply chain management, featuring a React frontend and Python FastAPI backend.

## 🚀 Features

### Frontend (React)
- **Modern UI/UX**: Built with Material-UI and Framer Motion for smooth animations
- **Interactive Dashboard**: Real-time metrics and performance indicators
- **Drag & Drop Upload**: Easy CSV file upload with validation
- **Advanced Analytics**: Multiple chart types and statistical analysis
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Updates**: Live data processing and visualization

### Backend (FastAPI)
- **RESTful API**: Clean, well-documented API endpoints
- **Multiple Forecasting Methods**: Moving Average, Exponential Smoothing, ARIMA
- **Data Validation**: Automatic data cleaning and quality checks
- **Performance Metrics**: MAE, MAPE, and accuracy calculations
- **Method Comparison**: Side-by-side comparison of different algorithms

## 🛠️ Technology Stack

### Frontend
- React 18
- Material-UI (MUI)
- Recharts for data visualization
- Framer Motion for animations
- Axios for API calls
- React Router for navigation

### Backend
- Python 3.8+
- FastAPI
- Pandas for data processing
- NumPy for numerical computations
- Statsmodels for forecasting algorithms

## 📦 Installation & Setup

### Prerequisites
- Node.js 16+ and npm
- Python 3.8+
- Git

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd demand-forecasting-app/backend
   ```

2. **Create virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the backend server:**
   ```bash
   python main.py
   ```
   
   The API will be available at `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd demand-forecasting-app/frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   
   The app will be available at `http://localhost:3000`

## 🎯 Usage

### 1. Dashboard
- View key performance metrics
- Quick access to recent forecasts
- System status and alerts

### 2. Forecasting
- Upload CSV data with 'Date' and 'Demand' columns
- Select forecasting method and parameters
- Generate forecasts with real-time processing
- View interactive charts and metrics

### 3. Analytics
- Comprehensive data analysis
- Method performance comparison
- Statistical summaries and distributions
- Export capabilities

### 4. About
- Application information
- Feature overview
- Technical specifications
- FAQ and support

## 📊 Data Format

Your CSV file should contain the following columns:
- `Date`: Date in YYYY-MM-DD format
- `Demand`: Numeric demand values

Example:
```csv
Date,Demand
2024-01-01,100
2024-02-01,120
2024-03-01,110
```

## 🔧 API Endpoints

### Data Upload
- `POST /upload-data` - Upload and validate CSV data

### Forecasting
- `POST /forecast` - Generate forecast with specified method
- `POST /compare-methods` - Compare different forecasting methods

### Utilities
- `GET /health` - Health check
- `GET /sample-data` - Get sample data for testing

## 🎨 Customization

### Themes
The application uses Material-UI theming. You can customize colors, typography, and components in `src/index.js`.

### Forecasting Methods
Add new forecasting algorithms in the backend `forecasting.py` file and expose them through the API.

### Charts
Modify chart configurations in the respective page components using Recharts.

## 🚀 Deployment

### Backend Deployment
1. Build Docker image:
   ```bash
   docker build -t demand-forecaster-backend ./backend
   ```

2. Run container:
   ```bash
   docker run -p 5000:5000 demand-forecaster-backend
   ```

### Frontend Deployment
1. Build for production:
   ```bash
   npm run build
   ```

2. Deploy the `build` folder to your hosting service (Netlify, Vercel, etc.)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For questions or support:
- Create an issue in the repository
- Contact: support@demandforecaster.com
- Documentation: [Link to docs]

## 🔮 Future Enhancements

- [ ] Machine Learning models (LSTM, Prophet)
- [ ] Real-time data integration
- [ ] Advanced user authentication
- [ ] Multi-tenant support
- [ ] Mobile app
- [ ] Advanced reporting features