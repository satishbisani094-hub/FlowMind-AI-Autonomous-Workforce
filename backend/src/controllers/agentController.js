const { queryAll, queryOne } = require('../config/db');

async function getAgents(req, res) {
  try {
    const agents = await queryAll('SELECT * FROM agents ORDER BY name ASC');
    res.json({ success: true, count: agents.length, agents });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function getAgentById(req, res) {
  try {
    const { id } = req.params;
    const agent = await queryOne('SELECT * FROM agents WHERE id = ? OR code = ?', [id, id]);

    if (!agent) {
      return res.status(404).json({ success: false, message: 'Agent not found' });
    }

    const recentTasks = await queryAll('SELECT * FROM workflow_steps WHERE agent_id = ? ORDER BY started_at DESC LIMIT 10', [agent.id]);

    res.json({
      success: true,
      agent: {
        ...agent,
        recent_tasks: recentTasks
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

module.exports = {
  getAgents,
  getAgentById
};
