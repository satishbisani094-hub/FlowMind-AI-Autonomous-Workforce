const { queryAll } = require('../config/db');

async function getAuditLogs(req, res) {
  try {
    const { workflowId, agentName, search } = req.query;

    let sql = `SELECT * FROM audit_logs WHERE 1=1`;
    const params = [];

    if (workflowId) {
      sql += ` AND workflow_id = ?`;
      params.push(workflowId);
    }
    if (agentName) {
      sql += ` AND agent_name = ?`;
      params.push(agentName);
    }
    if (search) {
      sql += ` AND (action LIKE ? OR details LIKE ?)`;
      params.push(`%${search}%`, `%${search}%`);
    }

    sql += ` ORDER BY timestamp DESC LIMIT 100`;

    const logs = await queryAll(sql, params);
    res.json({ success: true, count: logs.length, audit_logs: logs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

module.exports = {
  getAuditLogs
};
