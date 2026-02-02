const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rotas públicas
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Hacking Dashboard API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

app.get('/api', (req, res) => {
  res.json({
    name: 'Hacking Dashboard API',
    endpoints: [
      '/api/health - Health check',
      '/api/auth/register - Register user',
      '/api/auth/login - Login',
      '/api/dashboard - User dashboard'
    ]
  });
});

// Rota 404
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Inicia servidor
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 Environment: ${process.env.NODE_ENV || 'development'}`);
});