const { runSql, queryOne } = require('../config/db');

async function createApproval({ workflowId, title, aiRecommendation, rationale, evidence, riskLevel, confidence, requestedBy }) {
  const approvalId = `appr_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

  await runSql(
    `INSERT INTO approvals (id, workflow_id, request_title, ai_recommendation, rationale, evidence, risk_level, confidence, status, requested_by, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'PENDING', ?, CURRENT_TIMESTAMP)`,
    [
      approvalId,
      workflowId,
      title,
      aiRecommendation,
      rationale,
      typeof evidence === 'object' ? JSON.stringify(evidence) : (evidence || ''),
      riskLevel || 'MEDIUM',
      confidence || 0.9,
      requestedBy || 'SYSTEM'
    ]
  );

  await runSql(`UPDATE workflows SET status = 'WAITING_FOR_APPROVAL' WHERE id = ?`, [workflowId]);

  return {
    approval_id: approvalId,
    workflow_id: workflowId,
    status: 'PENDING',
    ai_recommendation: aiRecommendation,
    risk_level: riskLevel
  };
}

async function createTask({ workflowId, agentId, title, description, assignedTo, deadline }) {
  const taskId = `task_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

  await runSql(
    `INSERT INTO agent_tasks (id, workflow_id, agent_id, title, description, assigned_to, status, deadline, created_at)
     VALUES (?, ?, ?, ?, ?, ?, 'PENDING', ?, CURRENT_TIMESTAMP)`,
    [taskId, workflowId, agentId, title, description || '', assignedTo || 'SYSTEM', deadline || null]
  );

  return { task_id: taskId, status: 'PENDING', title };
}

async function updateTask(taskId, status) {
  await runSql(`UPDATE agent_tasks SET status = ? WHERE id = ?`, [status, taskId]);
  return { task_id: taskId, status };
}

async function updateWorkflowStatus(workflowId, status, currentStep = null, resultSummary = null) {
  let sql = `UPDATE workflows SET status = ?, updated_at = CURRENT_TIMESTAMP`;
  const params = [status];

  if (currentStep) {
    sql += `, current_step = ?`;
    params.push(currentStep);
  }
  if (resultSummary) {
    sql += `, result_summary = ?`;
    params.push(resultSummary);
  }

  sql += ` WHERE id = ?`;
  params.push(workflowId);

  await runSql(sql, params);
  return { workflow_id: workflowId, status, current_step: currentStep };
}

async function recordStep({ workflowId, agentId, agentName, action, input, output, status, confidence, riskLevel, toolUsed, executionTimeMs, error = null }) {
  const stepId = `step_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

  await runSql(
    `INSERT INTO workflow_steps (id, workflow_id, agent_id, agent_name, action, input, output, status, confidence, risk_level, tool_used, execution_time_ms, started_at, completed_at, error_message)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, ?)`,
    [
      stepId,
      workflowId,
      agentId,
      agentName,
      action,
      typeof input === 'object' ? JSON.stringify(input) : (input || ''),
      typeof output === 'object' ? JSON.stringify(output) : (output || ''),
      status || 'COMPLETED',
      confidence || 0.95,
      riskLevel || 'LOW',
      toolUsed || null,
      executionTimeMs || 300,
      error
    ]
  );

  return stepId;
}

module.exports = {
  createApproval,
  createTask,
  updateTask,
  updateWorkflowStatus,
  recordStep
};
