const { queryOne, queryAll, runSql } = require('../config/db');
const { runWorkflow } = require('../workflows/engine');

async function createWorkflow(req, res) {
  try {
    const { title, requestText, templateType, priority, deadline } = req.body;

    if (!requestText) {
      return res.status(400).json({ success: false, message: 'Request text is required' });
    }

    const workflowId = `wf_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    const finalTitle = title || `Workflow: ${requestText.substring(0, 40)}...`;
    const finalTemplate = templateType || 'CUSTOM';
    const finalPriority = priority || 'MEDIUM';

    await runSql(
      `INSERT INTO workflows (id, title, request_text, template_type, priority, deadline, status, created_by, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, 'CREATED', ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)`,
      [
        workflowId,
        finalTitle,
        requestText,
        finalTemplate,
        finalPriority,
        deadline || null,
        req.user?.id || 'usr_john'
      ]
    );

    const createdWf = await queryOne('SELECT * FROM workflows WHERE id = ?', [workflowId]);

    // Automatically trigger workflow execution asynchronously or synchronously based on runImmediately flag
    if (req.body.runImmediately !== false) {
      runWorkflow(workflowId, { simulateFailure: req.body.simulateFailure }).catch(err => {
        console.error(`Workflow execution error (${workflowId}):`, err);
      });
    }

    res.status(201).json({
      success: true,
      workflow: createdWf
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function getWorkflows(req, res) {
  try {
    const { status, templateType, search } = req.query;

    let sql = `SELECT w.*, u.full_name as creator_name FROM workflows w LEFT JOIN users u ON w.created_by = u.id WHERE 1=1`;
    const params = [];

    if (status) {
      sql += ` AND w.status = ?`;
      params.push(status);
    }
    if (templateType) {
      sql += ` AND w.template_type = ?`;
      params.push(templateType);
    }
    if (search) {
      sql += ` AND (w.title LIKE ? OR w.request_text LIKE ?)`;
      params.push(`%${search}%`, `%${search}%`);
    }

    sql += ` ORDER BY w.created_at DESC`;

    const list = await queryAll(sql, params);
    res.json({ success: true, count: list.length, workflows: list });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function getWorkflowById(req, res) {
  try {
    const { id } = req.params;
    const workflow = await queryOne(`SELECT * FROM workflows WHERE id = ?`, [id]);

    if (!workflow) {
      return res.status(404).json({ success: false, message: 'Workflow not found' });
    }

    const steps = await queryAll(`SELECT * FROM workflow_steps WHERE workflow_id = ? ORDER BY started_at ASC`, [id]);
    const approvals = await queryAll(`SELECT * FROM approvals WHERE workflow_id = ? ORDER BY created_at DESC`, [id]);
    const logs = await queryAll(`SELECT * FROM audit_logs WHERE workflow_id = ? ORDER BY timestamp ASC`, [id]);
    const docs = await queryAll(`SELECT * FROM documents WHERE workflow_id = ?`, [id]);

    res.json({
      success: true,
      workflow: {
        ...workflow,
        steps,
        approvals,
        audit_logs: logs,
        documents: docs
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function triggerRunWorkflow(req, res) {
  try {
    const { id } = req.params;
    const { simulateFailure } = req.body;

    const result = await runWorkflow(id, { simulateFailure });
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function cancelWorkflow(req, res) {
  try {
    const { id } = req.params;
    await runSql(`UPDATE workflows SET status = 'CANCELLED', updated_at = CURRENT_TIMESTAMP WHERE id = ?`, [id]);
    res.json({ success: true, message: `Workflow ${id} has been cancelled.` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

module.exports = {
  createWorkflow,
  getWorkflows,
  getWorkflowById,
  triggerRunWorkflow,
  cancelWorkflow
};
