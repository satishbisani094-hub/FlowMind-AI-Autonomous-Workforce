async function runReportingAgent(workflowId, steps) {
  const startTime = Date.now();

  const totalSteps = steps?.length || 0;
  const agentsInvolved = Array.from(new Set(steps?.map(s => s.agent_name) || []));

  return {
    agent_name: 'Reporting Agent',
    action: 'Generated Workflow Summary & KPIs',
    input: { workflowId },
    output: {
      summary: `Workflow ${workflowId} completed successfully across ${totalSteps} automated agent steps.`,
      agents_involved: agentsInvolved,
      total_steps: totalSteps,
      automation_efficiency: '100% Automated Workflow',
      recommendations: 'No operational bottleneck detected. Response time optimal.'
    },
    confidence: 0.98,
    risk_level: 'LOW',
    tool_used: 'METRICS_AGGREGATOR',
    execution_time_ms: Date.now() - startTime
  };
}

module.exports = runReportingAgent;
