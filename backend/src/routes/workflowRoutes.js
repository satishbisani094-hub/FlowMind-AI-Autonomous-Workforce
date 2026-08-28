const express = require('express');
const router = express.Router();
const workflowController = require('../controllers/workflowController');
const { authenticateToken } = require('../middleware/auth');

router.post('/', authenticateToken, workflowController.createWorkflow);
router.get('/', authenticateToken, workflowController.getWorkflows);
router.get('/:id', authenticateToken, workflowController.getWorkflowById);
router.post('/:id/run', authenticateToken, workflowController.triggerRunWorkflow);
router.post('/:id/cancel', authenticateToken, workflowController.cancelWorkflow);

module.exports = router;
