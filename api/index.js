const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const env = require('../backend/src/config/env');
const { initDb } = require('../backend/src/config/db');
const routes = require('../backend/src/routes');
const errorHandler = require('../backend/src/middleware/error');

const app = express();

app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(cors({ origin: '*', credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.get('/api/health', (req, res) => res.json({ status: 'ONLINE', service: 'FlowMind AI' }));
app.get('/health', (req, res) => res.json({ status: 'ONLINE', service: 'FlowMind AI' }));

// Mount routes under /api and root /
app.use('/api', routes);
app.use('/', routes);
app.use(errorHandler);

module.exports = async (req, res) => {
  try {
    await initDb();
  } catch (err) {
    console.error('Vercel DB Init Error:', err);
  }

  // Normalize request URL for Vercel Serverless Function invocation
  if (req.url.startsWith('/api/index.js')) {
    req.url = req.url.replace('/api/index.js', '/api');
  }
  
  return app(req, res);
};
