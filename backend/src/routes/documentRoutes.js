const express = require('express');
const router = express.Router();
const documentController = require('../controllers/documentController');
const { authenticateToken } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/upload', authenticateToken, upload.single('document'), documentController.uploadDocument);
router.get('/:id', authenticateToken, documentController.getDocumentById);

module.exports = router;
