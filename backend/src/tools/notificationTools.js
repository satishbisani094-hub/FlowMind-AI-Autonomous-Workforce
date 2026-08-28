const { runSql } = require('../config/db');

async function sendNotification({ userId, title, message, type = 'INFO', workflowId = null }) {
  const notifId = `notif_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

  await runSql(
    `INSERT INTO notifications (id, user_id, title, message, type, read, workflow_id, created_at)
     VALUES (?, ?, ?, ?, ?, 0, ?, CURRENT_TIMESTAMP)`,
    [notifId, userId || 'usr_john', title, message, type, workflowId]
  );

  return { notification_id: notifId, status: 'SENT', title, user_id: userId };
}

async function createAuditLog({ workflowId, agentName, action, details }) {
  const logId = `log_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

  await runSql(
    `INSERT INTO audit_logs (id, workflow_id, agent_name, action, details, timestamp)
     VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP)`,
    [
      logId,
      workflowId || null,
      agentName,
      action,
      typeof details === 'object' ? JSON.stringify(details) : (details || '')
    ]
  );

  return logId;
}

module.exports = {
  sendNotification,
  createAuditLog
};
