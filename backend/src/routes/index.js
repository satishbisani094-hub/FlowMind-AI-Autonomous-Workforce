const express = require('express');
const router = express.Router();

const authRoutes = require('./authRoutes');
const workflowRoutes = require('./workflowRoutes');
const agentRoutes = require('./agentRoutes');
const approvalRoutes = require('./approvalRoutes');
const documentRoutes = require('./documentRoutes');
const analyticsRoutes = require('./analyticsRoutes');
const auditRoutes = require('./auditRoutes');

router.use('/auth', authRoutes);
router.use('/workflows', workflowRoutes);
router.use('/agents', agentRoutes);
router.use('/approvals', approvalRoutes);
router.use('/documents', documentRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/audit-logs', auditRoutes);

module.exports = router;
