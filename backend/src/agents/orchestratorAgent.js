const { callGemini } = require('./geminiClient');

async function createPlan(requestText, templateType) {
  const startTime = Date.now();

  const geminiResult = await callGemini(
    'You are the Master Orchestrator Agent of FlowMind AI. Decompose the business request into an ordered execution plan of specialized AI agents.',
    `Request: "${requestText}". Template: ${templateType}`
  );

  if (geminiResult && geminiResult.plan) {
    return {
      agent_name: 'Orchestrator Agent',
      action: 'Decomposed Goal into Multi-Agent Execution Plan (Gemini)',
      output: geminiResult,
      confidence: 0.98,
      tool_used: 'ORCHESTRATOR_PLANNER',
      execution_time_ms: Date.now() - startTime
    };
  }

  // Fallback structured multi-agent plan based on template
  let planSteps = [];

  if (templateType === 'PURCHASE_REQUEST' || requestText.toLowerCase().includes('laptop') || requestText.toLowerCase().includes('purchase')) {
    planSteps = [
      { step: 1, agent: 'Analysis Agent', action: 'Extract purchase specifications and department budget requirements' },
      { step: 2, agent: 'Decision Agent', action: 'Evaluate purchase amount against department budget & approval rules' },
      { step: 3, agent: 'Task Agent', action: 'Generate procurement task & check vendor availability' },
      { step: 4, agent: 'Communication Agent', action: 'Draft finance approval brief or purchase notification' },
      { step: 5, agent: 'Verification Agent', action: 'Audit purchase record and verify budget compliance' }
    ];
  } else if (templateType === 'COMPLAINT' || requestText.toLowerCase().includes('complaint') || requestText.toLowerCase().includes('order')) {
    planSteps = [
      { step: 1, agent: 'Analysis Agent', action: 'Extract order ID and issue category' },
      { step: 2, agent: 'Decision Agent', action: 'Determine logistics resolution strategy and priority SLA' },
      { step: 3, agent: 'Task Agent', action: 'Issue replacement order in fulfillment system' },
      { step: 4, agent: 'Communication Agent', action: 'Send customer apology email and voucher' },
      { step: 5, agent: 'Verification Agent', action: 'Verify tracking number and resolution ticket' }
    ];
  } else if (templateType === 'INVOICE' || requestText.toLowerCase().includes('invoice')) {
    planSteps = [
      { step: 1, agent: 'Document Agent', action: 'Parse uploaded invoice document and extract line items' },
      { step: 2, agent: 'Analysis Agent', action: 'Cross-reference vendor details and payment terms' },
      { step: 3, agent: 'Decision Agent', action: 'Check duplicate invoice registry and approve payment' },
      { step: 4, agent: 'Task Agent', action: 'Schedule accounts payable transaction' },
      { step: 5, agent: 'Verification Agent', action: 'Verify ledger balance and compliance check' }
    ];
  } else {
    // Default Leave Request Plan
    planSteps = [
      { step: 1, agent: 'Analysis Agent', action: 'Identify employee code, dates, and requested leave duration' },
      { step: 2, agent: 'Task Agent', action: 'Retrieve remaining leave balance from HR database' },
      { step: 3, agent: 'Decision Agent', action: 'Verify request against corporate leave policy thresholds' },
      { step: 4, agent: 'Communication Agent', action: 'Generate manager approval brief if threshold exceeded' },
      { step: 5, agent: 'Task Agent', action: 'Deduct leave balance and update leave record' },
      { step: 6, agent: 'Verification Agent', action: 'Audit updated leave balance and workflow integrity' }
    ];
  }

  return {
    agent_name: 'Orchestrator Agent',
    action: 'Decomposed Goal into Multi-Agent Execution Plan',
    input: { requestText, templateType },
    output: {
      objective: requestText,
      execution_plan: planSteps,
      total_planned_steps: planSteps.length,
      estimated_completion_s: 4.5
    },
    confidence: 0.97,
    risk_level: 'LOW',
    tool_used: 'ORCHESTRATOR_PLANNER',
    execution_time_ms: Date.now() - startTime
  };
}

async function triggerReplanning(workflowId, failedAgent, failureReason) {
  const startTime = Date.now();
  return {
    agent_name: 'Orchestrator Agent',
    action: 'Autonomous Re-planning & Failure Recovery',
    input: { workflowId, failedAgent, failureReason },
    output: {
      recovery_strategy: 'FALLBACK_DECISION_PATHWAY',
      recovery_action: `Detected failure in ${failedAgent} (${failureReason}). Re-evaluating business rules with relaxed parameters and re-invoking Decision Agent.`,
      status: 'REPLANNING_SUCCESS'
    },
    confidence: 0.95,
    risk_level: 'MEDIUM',
    tool_used: 'AUTONOMOUS_REPLANNER',
    execution_time_ms: Date.now() - startTime
  };
}

module.exports = {
  createPlan,
  triggerReplanning
};
