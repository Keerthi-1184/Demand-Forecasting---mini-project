import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Avatar,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import {
  TrendingUp,
  Security,
  Speed,
  Analytics,
  CloudUpload,
  Assessment,
  ExpandMore,
  CheckCircle,
  Star,
  Code,
  Public,
  Support,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const About = () => {
  const features = [
    {
      icon: <TrendingUp />,
      title: 'Advanced Forecasting',
      description: 'Multiple forecasting algorithms including Moving Average, Exponential Smoothing, ARIMA, and Neural Networks.',
    },
    {
      icon: <Analytics />,
      title: 'Real-time Analytics',
      description: 'Comprehensive analytics dashboard with interactive charts and performance metrics.',
    },
    {
      icon: <CloudUpload />,
      title: 'Easy Data Upload',
      description: 'Simple drag-and-drop interface for uploading CSV files with automatic data validation.',
    },
    {
      icon: <Assessment />,
      title: 'Performance Metrics',
      description: 'Detailed accuracy metrics including MAE, MAPE, and trend analysis.',
    },
    {
      icon: <Security />,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security with data encryption and secure cloud storage.',
    },
    {
      icon: <Speed />,
      title: 'Fast Processing',
      description: 'Optimized algorithms for quick forecast generation and real-time updates.',
    },
  ];

  const benefits = [
    'Reduce inventory costs by up to 30%',
    'Improve forecast accuracy by 25%',
    'Minimize stockouts and overstock situations',
    'Optimize supply chain planning',
    'Enhance decision-making with data-driven insights',
    'Streamline demand planning processes',
  ];

  const technicalSpecs = [
    { category: 'Frontend', details: 'React 18, Material-UI, Recharts, Framer Motion' },
    { category: 'Backend', details: 'Python, FastAPI, Pandas, NumPy, Statsmodels' },
    { category: 'Database', details: 'PostgreSQL, Redis for caching' },
    { category: 'Deployment', details: 'Docker, AWS/GCP, CI/CD Pipeline' },
    { category: 'Security', details: 'JWT Authentication, HTTPS, Data Encryption' },
    { category: 'Monitoring', details: 'Prometheus, Grafana, Error Tracking' },
  ];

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

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Hero Section */}
      <motion.div variants={itemVariants}>
        <Paper
          elevation={0}
          sx={{
            p: 6,
            mb: 4,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            borderRadius: 3,
            textAlign: 'center',
          }}
        >
          <Avatar
            sx={{
              width: 100,
              height: 100,
              mx: 'auto',
              mb: 3,
              bgcolor: 'rgba(255,255,255,0.2)',
              fontSize: '3rem',
            }}
          >
            📊
          </Avatar>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
            Supply Chain Demand Forecaster
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9, mb: 4, maxWidth: '600px', mx: 'auto' }}>
            A powerful, user-friendly application designed to help businesses optimize their supply chain 
            through intelligent demand forecasting and comprehensive analytics.
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
            <Chip
              icon={<Star />}
              label="Enterprise Ready"
              sx={{ backgroundColor: 'rgba(255,255,255,0.2)', color: 'white' }}
            />
            <Chip
              icon={<Security />}
              label="Secure & Reliable"
              sx={{ backgroundColor: 'rgba(255,255,255,0.2)', color: 'white' }}
            />
            <Chip
              icon={<Speed />}
              label="High Performance"
              sx={{ backgroundColor: 'rgba(255,255,255,0.2)', color: 'white' }}
            />
          </Box>
        </Paper>
      </motion.div>

      {/* Features Section */}
      <motion.div variants={itemVariants}>
        <Typography variant="h4" sx={{ fontWeight: 600, mb: 4, textAlign: 'center' }}>
          Key Features
        </Typography>
        <Grid container spacing={3} sx={{ mb: 6 }}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={6} lg={4} key={index}>
              <Card sx={{ height: '100%', transition: 'transform 0.2s ease-in-out', '&:hover': { transform: 'translateY(-4px)' } }}>
                <CardContent sx={{ p: 3 }}>
                  <Avatar
                    sx={{
                      bgcolor: 'primary.main',
                      mb: 2,
                      width: 56,
                      height: 56,
                    }}
                  >
                    {feature.icon}
                  </Avatar>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </motion.div>

      {/* Benefits Section */}
      <motion.div variants={itemVariants}>
        <Grid container spacing={4} sx={{ mb: 6 }}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, display: 'flex', alignItems: 'center' }}>
                  <TrendingUp sx={{ mr: 2, color: 'primary.main' }} />
                  Business Benefits
                </Typography>
                <List>
                  {benefits.map((benefit, index) => (
                    <ListItem key={index} sx={{ px: 0 }}>
                      <ListItemIcon>
                        <CheckCircle color="success" />
                      </ListItemIcon>
                      <ListItemText primary={benefit} />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, display: 'flex', alignItems: 'center' }}>
                  <Code sx={{ mr: 2, color: 'primary.main' }} />
                  Technical Specifications
                </Typography>
                <List>
                  {technicalSpecs.map((spec, index) => (
                    <React.Fragment key={index}>
                      <ListItem sx={{ px: 0, py: 1 }}>
                        <ListItemText
                          primary={spec.category}
                          secondary={spec.details}
                          primaryTypographyProps={{ fontWeight: 600 }}
                        />
                      </ListItem>
                      {index < technicalSpecs.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </motion.div>

      {/* FAQ Section */}
      <motion.div variants={itemVariants}>
        <Typography variant="h4" sx={{ fontWeight: 600, mb: 4, textAlign: 'center' }}>
          Frequently Asked Questions
        </Typography>
        <Card sx={{ mb: 6 }}>
          <CardContent sx={{ p: 0 }}>
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h6">What data formats are supported?</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography>
                  We support CSV, Excel (.xlsx), and JSON formats. The data should contain 'Date' and 'Demand' columns 
                  for optimal forecasting results. Our system automatically validates and cleans the data upon upload.
                </Typography>
              </AccordionDetails>
            </Accordion>
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h6">How accurate are the forecasts?</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography>
                  Our forecasting accuracy typically ranges from 85-95% depending on data quality and method selection. 
                  We provide multiple algorithms and automatically recommend the best performing method for your data.
                </Typography>
              </AccordionDetails>
            </Accordion>
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h6">Is my data secure?</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography>
                  Yes, we implement enterprise-grade security measures including data encryption, secure cloud storage, 
                  and compliance with industry standards. Your data is never shared with third parties.
                </Typography>
              </AccordionDetails>
            </Accordion>
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h6">Can I integrate with existing systems?</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography>
                  Yes, we provide REST APIs and webhook support for seamless integration with your existing ERP, 
                  WMS, or other business systems. Our team can assist with custom integration requirements.
                </Typography>
              </AccordionDetails>
            </Accordion>
          </CardContent>
        </Card>
      </motion.div>

      {/* Contact Section */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardContent sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Need Help or Have Questions?
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Our team is here to help you get the most out of your demand forecasting solution.
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
              <Chip
                icon={<Support />}
                label="support@demandforecaster.com"
                variant="outlined"
                clickable
              />
              <Chip
                icon={<Public />}
                label="Documentation"
                variant="outlined"
                clickable
              />
              <Chip
                icon={<Code />}
                label="API Reference"
                variant="outlined"
                clickable
              />
            </Box>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default About;
