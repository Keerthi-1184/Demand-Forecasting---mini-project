import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Paper,
  LinearProgress,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Alert,
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  Assessment,
  Upload,
  Analytics,
  Warning,
  CheckCircle,
  Schedule,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { useNavigate } from 'react-router-dom';
import { apiService } from '../services/api';

const Dashboard = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [backendStatus, setBackendStatus] = useState('checking');
  const [lastForecastTime, setLastForecastTime] = useState(null);
  const [forecastMethod, setForecastMethod] = useState('None');
  const [recentActivities, setRecentActivities] = useState([]);

  // Sample data - in real app, this would come from API
  const sampleData = [
    { name: 'Jan', actual: 100, forecast: 95 },
    { name: 'Feb', actual: 120, forecast: 115 },
    { name: 'Mar', actual: 110, forecast: 125 },
    { name: 'Apr', actual: 130, forecast: 120 },
    { name: 'May', actual: 140, forecast: 135 },
    { name: 'Jun', actual: 135, forecast: 145 },
  ];

  const recentForecasts = [
    { method: 'Moving Average', accuracy: 92.5, date: '2024-01-15' },
    { method: 'Exponential Smoothing', accuracy: 88.3, date: '2024-01-14' },
    { method: 'ARIMA', accuracy: 94.1, date: '2024-01-13' },
  ];

  // Helper function to load activities from localStorage
  const loadActivities = () => {
    const activities = localStorage.getItem('forecastActivities');
    if (activities) {
      setRecentActivities(JSON.parse(activities));
    } else {
      // Default activities if none exist
      const defaultActivities = [
        { 
          type: 'info', 
          message: 'Welcome to Demand Forecaster! Upload your first dataset to get started.', 
          time: 'Just now',
          timestamp: new Date().toISOString()
        },
        { 
          type: 'info', 
          message: 'System initialized and ready for forecasting.', 
          time: 'Just now',
          timestamp: new Date().toISOString()
        }
      ];
      setRecentActivities(defaultActivities);
      localStorage.setItem('forecastActivities', JSON.stringify(defaultActivities));
    }
  };

  // Helper function to add new activity
  const addActivity = (type, message) => {
    console.log('Adding activity:', { type, message });
    const newActivity = {
      type,
      message,
      time: 'Just now',
      timestamp: new Date().toISOString()
    };
    
    setRecentActivities(prev => {
      const updated = [newActivity, ...prev].slice(0, 5); // Keep only last 5 activities
      localStorage.setItem('forecastActivities', JSON.stringify(updated));
      console.log('Activities updated:', updated);
      return updated;
    });
  };

  useEffect(() => {
    // Check backend status
    const checkBackend = async () => {
      try {
        await apiService.healthCheck();
        setBackendStatus('connected');
      } catch (error) {
        setBackendStatus('disconnected');
      }
    };
    
    // Load last forecast info from localStorage
    const loadLastForecast = () => {
      const lastForecast = localStorage.getItem('lastForecast');
      if (lastForecast) {
        const forecastData = JSON.parse(lastForecast);
        setLastForecastTime(forecastData.timestamp);
        setForecastMethod(forecastData.method);
      }
    };
    
    // Listen for localStorage changes (when forecasts are generated)
    const handleStorageChange = (e) => {
      if (e.key === 'lastForecast' && e.newValue) {
        const forecastData = JSON.parse(e.newValue);
        setLastForecastTime(forecastData.timestamp);
        setForecastMethod(forecastData.method);
      }
    };
    
    // Listen for custom forecast events
    const handleForecastGenerated = (e) => {
      console.log('Forecast generated event received:', e.detail);
      const forecastData = e.detail;
      setLastForecastTime(forecastData.timestamp);
      setForecastMethod(forecastData.method);
      
      // Add activity for forecast generation
      addActivity('success', `Forecast generated using ${forecastData.method} with ${forecastData.metrics.mape.toFixed(1)}% MAPE`);
    };
    
    // Listen for data upload events
    const handleDataUploaded = (e) => {
      console.log('Data uploaded event received:', e.detail);
      const detail = e.detail || {};
      const message = `New dataset uploaded: ${detail.fileName || 'data.csv'} (${detail.dataPoints || 'N/A'} data points)`;
      addActivity('info', message);
    };
    
    checkBackend();
    loadLastForecast();
    loadActivities();
    
    // Add event listeners
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('forecastGenerated', handleForecastGenerated);
    window.addEventListener('dataUploaded', handleDataUploaded);
    
    // Update time display every minute
    const timeUpdateInterval = setInterval(() => {
      if (lastForecastTime) {
        // Force re-render to update time display
        setLastForecastTime(prev => prev);
      }
      // Update activity times
      updateActivityTimes();
    }, 60000); // Update every minute
    
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 1000);
    
    return () => {
      clearTimeout(timer);
      clearInterval(timeUpdateInterval);
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('forecastGenerated', handleForecastGenerated);
      window.removeEventListener('dataUploaded', handleDataUploaded);
    };
  }, []);

  // Helper function to format time ago
  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const forecastTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - forecastTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    return forecastTime.toLocaleDateString();
  };

  // Helper function to update activity times
  const updateActivityTimes = () => {
    setRecentActivities(prev => 
      prev.map(activity => ({
        ...activity,
        time: activity.timestamp ? getTimeAgo(activity.timestamp) : activity.time
      }))
    );
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  if (isLoading) {
    return (
      <Box sx={{ width: '100%', mt: 4 }}>
        <LinearProgress />
        <Typography variant="h6" sx={{ mt: 2, textAlign: 'center' }}>
          Loading Dashboard...
        </Typography>
      </Box>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Backend Status Alert */}
      {backendStatus === 'disconnected' && (
        <motion.div variants={itemVariants}>
          <Alert 
            severity="warning" 
            sx={{ mb: 3 }}
            action={
              <Button 
                color="inherit" 
                size="small" 
                onClick={() => window.location.reload()}
              >
                Retry
              </Button>
            }
          >
            Backend server is not running. Please start the backend server on port 5000 to use forecasting features.
          </Alert>
        </motion.div>
      )}

      {/* Welcome Section */}
      <motion.div variants={itemVariants}>
        <Paper
          elevation={0}
          sx={{
            p: 4,
            mb: 4,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            borderRadius: 3,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
                Welcome to Demand Forecaster
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9, mb: 2 }}>
                Optimize your supply chain with intelligent demand forecasting
              </Typography>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  variant="contained"
                  sx={{
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    '&:hover': { backgroundColor: 'rgba(255,255,255,0.3)' },
                  }}
                  onClick={() => navigate('/forecasting')}
                >
                  Start Forecasting
                </Button>
                <Button
                  variant="outlined"
                  sx={{
                    borderColor: 'rgba(255,255,255,0.5)',
                    color: 'white',
                    '&:hover': { borderColor: 'white' },
                  }}
                  onClick={() => navigate('/analytics')}
                >
                  View Analytics
                </Button>
              </Box>
            </Box>
            <Avatar
              sx={{
                width: 120,
                height: 120,
                backgroundColor: 'rgba(255,255,255,0.2)',
                fontSize: '3rem',
              }}
            >
              📊
            </Avatar>
          </Box>
        </Paper>
      </motion.div>

      {/* Key Metrics */}
      <motion.div variants={itemVariants}>
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                    <TrendingUp />
                  </Avatar>
                  <Typography variant="h6" color="text.secondary">
                    Forecast Accuracy
                  </Typography>
                </Box>
                <Typography variant="h3" sx={{ fontWeight: 600, color: 'primary.main' }}>
                  94.2%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  +2.1% from last month
                </Typography>
                <Box sx={{ position: 'absolute', top: 0, right: 0, opacity: 0.1 }}>
                  <TrendingUp sx={{ fontSize: 80 }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: 'success.main', mr: 2 }}>
                    <Assessment />
                  </Avatar>
                  <Typography variant="h6" color="text.secondary">
                    Data Points
                  </Typography>
                </Box>
                <Typography variant="h3" sx={{ fontWeight: 600, color: 'success.main' }}>
                  1,247
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Historical records
                </Typography>
                <Box sx={{ position: 'absolute', top: 0, right: 0, opacity: 0.1 }}>
                  <Assessment sx={{ fontSize: 80 }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: 'warning.main', mr: 2 }}>
                    <Schedule />
                  </Avatar>
                  <Typography variant="h6" color="text.secondary">
                    Last Forecast
                  </Typography>
                </Box>
                <Typography variant="h3" sx={{ fontWeight: 600, color: 'warning.main' }}>
                  {lastForecastTime ? getTimeAgo(lastForecastTime) : 'Never'}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {forecastMethod}
                </Typography>
                <Box sx={{ position: 'absolute', top: 0, right: 0, opacity: 0.1 }}>
                  <Schedule sx={{ fontSize: 80 }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: 'error.main', mr: 2 }}>
                    <TrendingDown />
                  </Avatar>
                  <Typography variant="h6" color="text.secondary">
                    MAE Score
                  </Typography>
                </Box>
                <Typography variant="h3" sx={{ fontWeight: 600, color: 'error.main' }}>
                  8.3
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Mean Absolute Error
                </Typography>
                <Box sx={{ position: 'absolute', top: 0, right: 0, opacity: 0.1 }}>
                  <TrendingDown sx={{ fontSize: 80 }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </motion.div>

      {/* Charts and Data */}
      <Grid container spacing={3}>
        {/* Demand Trend Chart */}
        <Grid item xs={12} lg={8}>
          <motion.div variants={itemVariants}>
            <Card sx={{ height: 400 }}>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                  Demand vs Forecast Trend
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={sampleData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="actual"
                      stroke="#1976d2"
                      strokeWidth={3}
                      dot={{ fill: '#1976d2', strokeWidth: 2, r: 4 }}
                      name="Actual Demand"
                    />
                    <Line
                      type="monotone"
                      dataKey="forecast"
                      stroke="#dc004e"
                      strokeWidth={3}
                      strokeDasharray="5 5"
                      dot={{ fill: '#dc004e', strokeWidth: 2, r: 4 }}
                      name="Forecast"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Recent Activity */}
        <Grid item xs={12} lg={4}>
          <motion.div variants={itemVariants}>
            <Card sx={{ height: 400 }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Recent Activity
                  </Typography>
                  <Button 
                    size="small" 
                    onClick={() => {
                      addActivity('success', 'Sample forecast generated using Moving Average');
                      addActivity('info', 'Data validation completed successfully');
                    }}
                    sx={{ minWidth: 'auto' }}
                  >
                    Add Sample
                  </Button>
                </Box>
                <List>
                  {recentActivities.map((activity, index) => (
                    <React.Fragment key={index}>
                      <ListItem sx={{ px: 0 }}>
                        <ListItemIcon>
                          {activity.type === 'warning' && <Warning color="warning" />}
                          {activity.type === 'success' && <CheckCircle color="success" />}
                          {activity.type === 'info' && <Analytics color="info" />}
                        </ListItemIcon>
                        <ListItemText
                          primary={activity.message}
                          secondary={activity.time}
                        />
                      </ListItem>
                      {index < recentActivities.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Method Performance */}
        <Grid item xs={12} md={6}>
          <motion.div variants={itemVariants}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                  Method Performance
                </Typography>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={recentForecasts}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="method" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="accuracy" fill="#1976d2" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Quick Actions */}
        <Grid item xs={12} md={6}>
          <motion.div variants={itemVariants}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                  Quick Actions
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Button
                    variant="contained"
                    startIcon={<Upload />}
                    onClick={() => navigate('/forecasting')}
                    sx={{ justifyContent: 'flex-start', py: 1.5 }}
                  >
                    Upload New Data
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<Analytics />}
                    onClick={() => navigate('/analytics')}
                    sx={{ justifyContent: 'flex-start', py: 1.5 }}
                  >
                    View Detailed Analytics
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<TrendingUp />}
                    onClick={() => navigate('/forecasting')}
                    sx={{ justifyContent: 'flex-start', py: 1.5 }}
                  >
                    Generate New Forecast
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>
    </motion.div>
  );
};

export default Dashboard;
