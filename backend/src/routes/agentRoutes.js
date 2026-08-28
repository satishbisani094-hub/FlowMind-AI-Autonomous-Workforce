const express = require('express');
const router = express.Router();
const agentController = require('../controllers/agentController');
const { authenticateToken } = require('../middleware/auth');

router.get('/', authenticateToken, agentController.getAgents);
router.get('/:id', authenticateToken, agentController.getAgentById);

module.exports = router;
