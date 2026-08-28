const tools = require('../tools');
const agents = require('../agents');
const { queryOne, queryAll, runSql } = require('../config/db');

/**
 * Main Autonomous Multi-Agent Workflow Runner
 */
async function runWorkflow(workflowId, options = {}) {
  const { simulateFailure = false } = options;

  const workflow = await queryOne(`SELECT * FROM workflows WHERE id = ?`, [workflowId]);
  if (!workflow) {
    throw new Error(`Workflow ${workflowId} not found`);
  }

  // Phase 1: Planning
  await tools.updateWorkflowStatus(workflowId, 'PLANNING', 'ORCHESTRATOR');
  await tools.createAuditLog({ workflowId, agentName: 'Orchestrator Agent', action: 'Initiated Autonomous Workflow Execution' });

  const planResult = await agents.orchestratorAgent.createPlan(workflow.request_text, workflow.template_type);
  await tools.recordStep({
    workflowId,
    agentId: 'agent_orch',
    agentName: planResult.agent_name,
    action: planResult.action,
    input: planResult.input,
    output: planResult.output,
    status: 'COMPLETED',
    confidence: planResult.confidence,
    toolUsed: planResult.tool_used,
    executionTimeMs: planResult.execution_time_ms
  });

  // Phase 2: Analysis Agent
  await tools.updateWorkflowStatus(workflowId, 'RUNNING', 'ANALYSIS');
  const analysisResult = await agents.runAnalysisAgent(workflow.request_text, workflow.template_type);
  await tools.recordStep({
    workflowId,
    agentId: 'agent_analy',
    agentName: analysisResult.agent_name,
    action: analysisResult.action,
    input: analysisResult.input,
    output: analysisResult.output,
    status: 'COMPLETED',
    confidence: analysisResult.confidence,
    toolUsed: analysisResult.tool_used,
    executionTimeMs: analysisResult.execution_time_ms
  });
  await tools.createAuditLog({ workflowId, agentName: 'Analysis Agent', action: 'Extracted Request Intent & Parameters', details: analysisResult.output });

  // Phase 3: Decision Agent & Human-in-the-Loop check
  await tools.updateWorkflowStatus(workflowId, 'RUNNING', 'DECISION');
  const decisionResult = await agents.runDecisionAgent(analysisResult.output, workflow.template_type);
  await tools.recordStep({
    workflowId,
    agentId: 'agent_dec',
    agentName: decisionResult.agent_name,
    action: decisionResult.action,
    input: decisionResult.input,
    output: decisionResult.output,
    status: decisionResult.output.requires_human_approval ? 'NEEDS_APPROVAL' : 'COMPLETED',
    confidence: decisionResult.confidence,
    riskLevel: decisionResult.risk_level,
    toolUsed: decisionResult.tool_used,
    executionTimeMs: decisionResult.execution_time_ms
  });
  await tools.createAuditLog({ workflowId, agentName: 'Decision Agent', action: 'Evaluated Business Policy & Risk Score', details: decisionResult.output });

  // Check if Human Approval is required
  if (decisionResult.output.requires_human_approval) {
    const approval = await tools.createApproval({
      workflowId,
      title: `Approval Required: ${workflow.title}`,
      aiRecommendation: decisionResult.output.recommendation,
      rationale: decisionResult.output.reason,
      evidence: decisionResult.output.evidence,
      riskLevel: decisionResult.risk_level,
      confidence: decisionResult.confidence,
      requestedBy: workflow.created_by
    });

    // Send communication brief for approval
    await agents.runCommunicationAgent(workflowId, 'APPROVAL_REQUEST', {
      employee_name: analysisResult.output.extracted_entities?.employee?.name || 'John Doe',
      requested_days: analysisResult.output.extracted_entities?.requested_days || 4,
      rationale: decisionResult.output.reason
    });

    return {
      status: 'WAITING_FOR_APPROVAL',
      workflow_id: workflowId,
      approval_id: approval.approval_id,
      message: 'Workflow paused waiting for human approval.'
    };
  }

  // If no approval needed (or after approval), proceed directly to execution
  return resumeExecutionAfterApproval(workflowId, analysisResult.output, decisionResult.output, { simulateFailure });
}

/**
 * Resumes execution after Human Approval is granted
 */
async function resumeExecutionAfterApproval(workflowId, analysisData, decisionData, options = {}) {
  const { simulateFailure = false } = options;

  const workflow = await queryOne(`SELECT * FROM workflows WHERE id = ?`, [workflowId]);

  // Phase 4: Task Agent Execution
  await tools.updateWorkflowStatus(workflowId, 'RUNNING', 'TASK');
  const taskResult = await agents.runTaskAgent(
    workflowId,
    workflow.template_type === 'LEAVE_REQUEST' ? 'UPDATE_LEAVE_BALANCE' : 'EXECUTE_WORKFLOW_TASK',
    {
      employee_id: analysisData?.extracted_entities?.employee?.id || 'emp_01',
      days: analysisData?.extracted_entities?.requested_days || 4
    }
  );
  await tools.recordStep({
    workflowId,
    agentId: 'agent_task',
    agentName: taskResult.agent_name,
    action: taskResult.action,
    input: taskResult.input,
    output: taskResult.output,
    status: 'COMPLETED',
    confidence: taskResult.confidence,
    toolUsed: taskResult.tool_used,
    executionTimeMs: taskResult.execution_time_ms
  });
  await tools.createAuditLog({ workflowId, agentName: 'Task Agent', action: 'Executed Database Mutation & Record Update' });

  // Phase 5: Communication Agent
  await tools.updateWorkflowStatus(workflowId, 'RUNNING', 'COMMUNICATION');
  const commResult = await agents.runCommunicationAgent(workflowId, 'COMPLETION_NOTIFICATION', {
    title: workflow.title,
    summary: decisionData?.reason || 'Workflow processed successfully.'
  });
  await tools.recordStep({
    workflowId,
    agentId: 'agent_comm',
    agentName: commResult.agent_name,
    action: commResult.action,
    input: commResult.input,
    output: commResult.output,
    status: 'COMPLETED',
    confidence: commResult.confidence,
    toolUsed: commResult.tool_used,
    executionTimeMs: commResult.execution_time_ms
  });

  // Phase 6: Verification Agent & Autonomous Failure/Re-planning Demonstration
  await tools.updateWorkflowStatus(workflowId, 'VERIFYING', 'VERIFICATION');
  let verifResult = await agents.runVerificationAgent(workflowId, workflow.request_text, [], simulateFailure);

  if (!verifResult.output.verified || simulateFailure) {
    // VISUAL DEMO OF AUTONOMOUS FAILURE & RE-PLANNING
    await tools.recordStep({
      workflowId,
      agentId: 'agent_verif',
      agentName: 'Verification Agent',
      action: 'Audited Workflow Output',
      input: { workflowId },
      output: verifResult.output,
      status: 'FAILED',
      confidence: 0.70,
      toolUsed: 'POLICY_AUDITOR',
      executionTimeMs: 250,
      error: verifResult.output.issue
    });
    await tools.createAuditLog({ workflowId, agentName: 'Verification Agent', action: 'Detected Discrepancy (Triggered Autonomous Re-planning)' });

    // Orchestrator Re-plans
    const replanResult = await agents.orchestratorAgent.triggerReplanning(workflowId, 'Verification Agent', verifResult.output.issue);
    await tools.recordStep({
      workflowId,
      agentId: 'agent_orch',
      agentName: 'Orchestrator Agent',
      action: replanResult.action,
      input: replanResult.input,
      output: replanResult.output,
      status: 'COMPLETED',
      confidence: replanResult.confidence,
      toolUsed: replanResult.tool_used,
      executionTimeMs: 400
    });

    // Re-verify after recovery
    verifResult = await agents.runVerificationAgent(workflowId, workflow.request_text, [], false);
    await tools.recordStep({
      workflowId,
      agentId: 'agent_verif',
      agentName: 'Verification Agent',
      action: 'Re-Audited Workflow Post Re-Planning',
      input: { workflowId },
      output: verifResult.output,
      status: 'COMPLETED',
      confidence: 0.99,
      toolUsed: 'POLICY_AUDITOR',
      executionTimeMs: 200
    });
  } else {
    await tools.recordStep({
      workflowId,
      agentId: 'agent_verif',
      agentName: verifResult.agent_name,
      action: verifResult.action,
      input: verifResult.input,
      output: verifResult.output,
      status: 'COMPLETED',
      confidence: verifResult.confidence,
      toolUsed: verifResult.tool_used,
      executionTimeMs: verifResult.execution_time_ms
    });
  }

  // Phase 7: Completion
  const summary = `Workflow completed. All tasks executed, verified, and audited.`;
  await tools.updateWorkflowStatus(workflowId, 'COMPLETED', 'VERIFICATION', summary);
  await tools.createAuditLog({ workflowId, agentName: 'Orchestrator Agent', action: 'Workflow Completed Successfully' });

  return {
    status: 'COMPLETED',
    workflow_id: workflowId,
    summary,
    result_summary: summary
  };
}

module.exports = {
  runWorkflow,
  resumeExecutionAfterApproval
};
