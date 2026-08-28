const app = require('../backend/src/server');

module.exports = (req, res) => {
  // Ensure req.url has /api prefix for Express routing consistency on Vercel
  if (req.url.startsWith('/api/index.js')) {
    req.url = req.url.replace('/api/index.js', '/api');
  }
  if (!req.url.startsWith('/api')) {
    req.url = '/api' + (req.url.startsWith('/') ? req.url : '/' + req.url);
  }
  return app(req, res);
};
