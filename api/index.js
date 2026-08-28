const { initDb } = require('../backend/src/config/db');
const app = require('../backend/src/server');

module.exports = async (req, res) => {
  await initDb();

  // Normalize request URL path for Vercel Serverless Function execution
  if (req.url.startsWith('/api/index.js')) {
    req.url = req.url.replace('/api/index.js', '/api');
  }
  if (!req.url.startsWith('/api')) {
    req.url = '/api' + (req.url.startsWith('/') ? req.url : '/' + req.url);
  }

  return app(req, res);
};
