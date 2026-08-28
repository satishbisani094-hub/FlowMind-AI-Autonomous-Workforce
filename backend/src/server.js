const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const env = require('./config/env');
const { initDb } = require('./config/db');
const routes = require('./routes');
const errorHandler = require('./middleware/error');

const app = express();

// Immediately trigger DB initialization for serverless and standalone environments
initDb().catch(err => console.error('DB Init Error:', err));

// Security & Utility Middlewares
app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(cors({
  origin: '*',
  credentials: true
}));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false
});
app.use('/api', limiter);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static uploads directory
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Root Health Check
app.get('/', (req, res) => {
  res.json({
    status: 'ONLINE',
    service: 'FlowMind AI Autonomous Engine API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

app.get('/api', (req, res) => {
  res.json({
    status: 'ONLINE',
    service: 'FlowMind AI Autonomous Engine API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// API Routes (Mounted under /api and root / for serverless compatibility)
app.use('/api', routes);
app.use('/', routes);

// Central Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || env.PORT || 5001;

if (require.main === module || !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`⚡ FlowMind AI Engine Server running on port ${PORT}`);
    console.log(`🔗 API Base: http://localhost:${PORT}/api`);
    console.log(`🤖 Gemini API Key Configured: ${env.GEMINI_API_KEY ? 'YES (Backend-Only)' : 'NO (Using Intelligent Fallback Engine)'}`);
    console.log(`====================================================`);
  });
}

module.exports = app;
