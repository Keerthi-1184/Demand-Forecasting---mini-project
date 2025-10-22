import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Tabs,
  Tab,
  Paper,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  Assessment,
  BarChart,
  PieChart,
  TableChart,
  Download,
  Refresh,
  Warning,
  CheckCircle,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart as RechartsBarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
} from 'recharts';

const Analytics = () => {
  const [tabValue, setTabValue] = useState(0);
  const [timeRange, setTimeRange] = useState('6m');
  const [isLoading, setIsLoading] = useState(true);

  // Sample data
  const timeSeriesData = [
    { name: 'Jan', actual: 100, forecast: 95, trend: 2.5, seasonal: 1.1 },
    { name: 'Feb', actual: 120, forecast: 115, trend: 3.2, seasonal: 1.3 },
    { name: 'Mar', actual: 110, forecast: 125, trend: 2.8, seasonal: 0.9 },
    { name: 'Apr', actual: 130, forecast: 120, trend: 3.5, seasonal: 1.2 },
    { name: 'May', actual: 140, forecast: 135, trend: 4.1, seasonal: 1.4 },
    { name: 'Jun', actual: 135, forecast: 145, trend: 3.8, seasonal: 1.1 },
    { name: 'Jul', actual: 150, forecast: 140, trend: 4.5, seasonal: 1.3 },
    { name: 'Aug', actual: 160, forecast: 155, trend: 5.2, seasonal: 1.5 },
  ];

  const methodPerformance = [
    { method: 'Moving Average', accuracy: 94.2, mae: 8.3, mape: 12.1, speed: 'Fast' },
    { method: 'Exponential Smoothing', accuracy: 88.3, mae: 12.7, mape: 18.5, speed: 'Fast' },
    { method: 'ARIMA', accuracy: 91.7, mae: 10.2, mape: 15.3, speed: 'Medium' },
    { method: 'Neural Network', accuracy: 96.8, mae: 6.8, mape: 9.2, speed: 'Slow' },
  ];

  const seasonalData = [
    { name: 'Q1', value: 330, color: '#8884d8' },
    { name: 'Q2', value: 405, color: '#82ca9d' },
    { name: 'Q3', value: 450, color: '#ffc658' },
    { name: 'Q4', value: 380, color: '#ff7300' },
  ];

  const errorAnalysis = [
    { range: '0-5%', count: 45, percentage: 56.3 },
    { range: '5-10%', count: 20, percentage: 25.0 },
    { range: '10-15%', count: 10, percentage: 12.5 },
    { range: '15%+', count: 5, percentage: 6.2 },
  ];

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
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
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <Typography variant="h6">Loading Analytics...</Typography>
      </Box>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <Paper
          elevation={0}
          sx={{
            p: 3,
            mb: 4,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            borderRadius: 3,
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
                Analytics Dashboard
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9 }}>
                Deep insights into your demand forecasting performance
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel>Time Range</InputLabel>
                <Select
                  value={timeRange}
                  label="Time Range"
                  onChange={(e) => setTimeRange(e.target.value)}
                  sx={{ color: 'white', '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.5)' } }}
                >
                  <MenuItem value="1m">1 Month</MenuItem>
                  <MenuItem value="3m">3 Months</MenuItem>
                  <MenuItem value="6m">6 Months</MenuItem>
                  <MenuItem value="1y">1 Year</MenuItem>
                </Select>
              </FormControl>
              <Button
                variant="outlined"
                startIcon={<Download />}
                sx={{
                  borderColor: 'rgba(255,255,255,0.5)',
                  color: 'white',
                  '&:hover': { borderColor: 'white' },
                }}
              >
                Export
              </Button>
            </Box>
          </Box>
        </Paper>
      </motion.div>

      {/* Tabs */}
      <motion.div variants={itemVariants}>
        <Card sx={{ mb: 4 }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={tabValue} onChange={handleTabChange}>
              <Tab icon={<TrendingUp />} label="Trends" />
              <Tab icon={<BarChart />} label="Performance" />
              <Tab icon={<PieChart />} label="Distribution" />
              <Tab icon={<TableChart />} label="Data Table" />
            </Tabs>
          </Box>
        </Card>
      </motion.div>

      {/* Tab Content */}
      {tabValue === 0 && (
        <motion.div variants={itemVariants}>
          <Grid container spacing={3}>
            {/* Time Series Analysis */}
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                    Time Series Analysis
                  </Typography>
                  <ResponsiveContainer width="100%" height={400}>
                    <AreaChart data={timeSeriesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="actual"
                        stackId="1"
                        stroke="#1976d2"
                        fill="#1976d2"
                        fillOpacity={0.6}
                        name="Actual Demand"
                      />
                      <Area
                        type="monotone"
                        dataKey="forecast"
                        stackId="2"
                        stroke="#dc004e"
                        fill="#dc004e"
                        fillOpacity={0.4}
                        name="Forecast"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>

            {/* Trend Analysis */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                    Trend Analysis
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={timeSeriesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="trend"
                        stroke="#82ca9d"
                        strokeWidth={3}
                        dot={{ fill: '#82ca9d', strokeWidth: 2, r: 4 }}
                        name="Trend"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>

            {/* Seasonal Pattern */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                    Seasonal Pattern
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <RechartsPieChart>
                      <Pie
                        data={seasonalData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percentage }) => `${name} ${percentage}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {seasonalData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </motion.div>
      )}

      {tabValue === 1 && (
        <motion.div variants={itemVariants}>
          <Grid container spacing={3}>
            {/* Method Performance Table */}
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                    Method Performance Comparison
                  </Typography>
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Method</TableCell>
                          <TableCell align="right">Accuracy (%)</TableCell>
                          <TableCell align="right">MAE</TableCell>
                          <TableCell align="right">MAPE (%)</TableCell>
                          <TableCell align="right">Speed</TableCell>
                          <TableCell align="right">Status</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {methodPerformance.map((method, index) => (
                          <TableRow key={index}>
                            <TableCell>{method.method}</TableCell>
                            <TableCell align="right">{method.accuracy}</TableCell>
                            <TableCell align="right">{method.mae}</TableCell>
                            <TableCell align="right">{method.mape}</TableCell>
                            <TableCell align="right">{method.speed}</TableCell>
                            <TableCell align="right">
                              <Chip
                                label={index === 0 ? 'Best' : 'Good'}
                                color={index === 0 ? 'success' : 'default'}
                                size="small"
                              />
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </CardContent>
              </Card>
            </Grid>

            {/* Performance Charts */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                    Accuracy Comparison
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <RechartsBarChart data={methodPerformance}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="method" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="accuracy" fill="#1976d2" />
                    </RechartsBarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                    Error Distribution
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <RechartsBarChart data={errorAnalysis}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="range" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#ff9800" />
                    </RechartsBarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </motion.div>
      )}

      {tabValue === 2 && (
        <motion.div variants={itemVariants}>
          <Grid container spacing={3}>
            {/* Distribution Analysis */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                    Demand Distribution
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <RechartsBarChart data={timeSeriesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="actual" fill="#8884d8" />
                    </RechartsBarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                    Forecast vs Actual Scatter
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <ScatterChart data={timeSeriesData}>
                      <CartesianGrid />
                      <XAxis dataKey="actual" name="Actual" />
                      <YAxis dataKey="forecast" name="Forecast" />
                      <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                      <Scatter dataKey="forecast" fill="#1976d2" />
                    </ScatterChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>

            {/* Statistical Summary */}
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                    Statistical Summary
                  </Typography>
                  <Grid container spacing={3}>
                    <Grid item xs={6} sm={3}>
                      <Paper sx={{ p: 2, textAlign: 'center' }}>
                        <Typography variant="h4" color="primary.main" sx={{ fontWeight: 600 }}>
                          125.6
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Mean Demand
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <Paper sx={{ p: 2, textAlign: 'center' }}>
                        <Typography variant="h4" color="success.main" sx={{ fontWeight: 600 }}>
                          18.3
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Std Deviation
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <Paper sx={{ p: 2, textAlign: 'center' }}>
                        <Typography variant="h4" color="warning.main" sx={{ fontWeight: 600 }}>
                          0.85
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Correlation
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <Paper sx={{ p: 2, textAlign: 'center' }}>
                        <Typography variant="h4" color="info.main" sx={{ fontWeight: 600 }}>
                          0.12
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Skewness
                        </Typography>
                      </Paper>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </motion.div>
      )}

      {tabValue === 3 && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Raw Data Table
                </Typography>
                <Button variant="outlined" startIcon={<Download />}>
                  Export CSV
                </Button>
              </Box>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Period</TableCell>
                      <TableCell align="right">Actual Demand</TableCell>
                      <TableCell align="right">Forecast</TableCell>
                      <TableCell align="right">Error</TableCell>
                      <TableCell align="right">Error %</TableCell>
                      <TableCell align="right">Trend</TableCell>
                      <TableCell align="right">Seasonal</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {timeSeriesData.map((row, index) => (
                      <TableRow key={index}>
                        <TableCell>{row.name}</TableCell>
                        <TableCell align="right">{row.actual}</TableCell>
                        <TableCell align="right">{row.forecast}</TableCell>
                        <TableCell align="right">{row.actual - row.forecast}</TableCell>
                        <TableCell align="right">
                          {(((row.actual - row.forecast) / row.actual) * 100).toFixed(1)}%
                        </TableCell>
                        <TableCell align="right">{row.trend}</TableCell>
                        <TableCell align="right">{row.seasonal}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Analytics;
