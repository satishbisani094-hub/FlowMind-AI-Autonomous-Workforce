const { queryAll, queryOne, runSql } = require('../config/db');
const { resumeExecutionAfterApproval } = require('../workflows/engine');
const tools = require('../tools');

async function getApprovals(req, res) {
  try {
    const { status } = req.query;
    let sql = `SELECT a.*, w.title as workflow_title, w.request_text FROM approvals a JOIN workflows w ON a.workflow_id = w.id WHERE 1=1`;
    const params = [];

    if (status) {
      sql += ` AND a.status = ?`;
      params.push(status);
    } else {
      sql += ` AND a.status = 'PENDING'`;
    }

    sql += ` ORDER BY a.created_at DESC`;

    const list = await queryAll(sql, params);
    res.json({ success: true, count: list.length, approvals: list });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function approveRequest(req, res) {
  try {
    const { id } = req.params;
    const { notes } = req.body;

    const approval = await queryOne('SELECT * FROM approvals WHERE id = ?', [id]);
    if (!approval) {
      return res.status(404).json({ success: false, message: 'Approval request not found' });
    }

    await runSql(
      `UPDATE approvals SET status = 'APPROVED', decision_by = ?, decision_notes = ?, decided_at = CURRENT_TIMESTAMP WHERE id = ?`,
      [req.user?.id || 'usr_manager', notes || 'Approved by Manager', id]
    );

    await tools.createAuditLog({
      workflowId: approval.workflow_id,
      agentName: 'Human Supervisor',
      action: 'Granted Manager Approval',
      details: notes || 'Approval granted via Human Approval Center.'
    });

    // Resume execution of paused workflow
    resumeExecutionAfterApproval(approval.workflow_id, {}, { reason: 'Human Approval Granted' }).catch(err => {
      console.error('Error resuming workflow post-approval:', err);
    });

    res.json({
      success: true,
      message: 'Approval granted. Workflow resumed execution automatically.',
      approval_id: id
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function rejectRequest(req, res) {
  try {
    const { id } = req.params;
    const { notes } = req.body;

    const approval = await queryOne('SELECT * FROM approvals WHERE id = ?', [id]);
    if (!approval) {
      return res.status(404).json({ success: false, message: 'Approval request not found' });
    }

    await runSql(
      `UPDATE approvals SET status = 'REJECTED', decision_by = ?, decision_notes = ?, decided_at = CURRENT_TIMESTAMP WHERE id = ?`,
      [req.user?.id || 'usr_manager', notes || 'Rejected by Manager', id]
    );

    await tools.updateWorkflowStatus(approval.workflow_id, 'REJECTED', 'DECISION', 'Rejected by Manager during Human-in-the-Loop review.');
    
    await tools.createAuditLog({
      workflowId: approval.workflow_id,
      agentName: 'Human Supervisor',
      action: 'Rejected Request',
      details: notes || 'Request rejected.'
    });

    res.json({
      success: true,
      message: 'Request rejected. Workflow terminated.',
      approval_id: id
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

module.exports = {
  getApprovals,
  approveRequest,
  rejectRequest
};
