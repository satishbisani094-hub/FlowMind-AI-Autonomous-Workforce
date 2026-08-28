const express = require('express');
const router = express.Router();
const approvalController = require('../controllers/approvalController');
const { authenticateToken } = require('../middleware/auth');

router.get('/', authenticateToken, approvalController.getApprovals);
router.post('/:id/approve', authenticateToken, approvalController.approveRequest);
router.post('/:id/reject', authenticateToken, approvalController.rejectRequest);

module.exports = router;
