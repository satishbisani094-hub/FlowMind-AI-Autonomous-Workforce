const tools = require('../tools');

async function runTaskAgent(workflowId, actionType, payload) {
  const startTime = Date.now();
  let result = null;

  if (actionType === 'UPDATE_LEAVE_BALANCE' || payload?.action === 'UPDATE_LEAVE_BALANCE') {
    const empId = payload?.employee_id || 'emp_01';
    const days = payload?.days || 4;
    result = await tools.updateLeaveBalance(empId, days);

  } else if (actionType === 'CREATE_PROCUREMENT_TASK') {
    result = await tools.createTask({
      workflowId,
      agentId: 'agent_task',
      title: `Fulfill Purchase Order: ${payload?.item || '10 Laptops'}`,
      description: `Purchase order approved. Proceed with vendor PO generation.`,
      assignedTo: 'Procurement Department'
    });

  } else if (actionType === 'RESOLVE_CUSTOMER_TICKET') {
    result = await tools.createTask({
      workflowId,
      agentId: 'agent_task',
      title: `Dispatch Replacement Order for ${payload?.order_id || 'ORD-9982'}`,
      description: `Dispatched express shipment via FedEx Express with priority queueing.`,
      assignedTo: 'Fulfillment Ops'
    });

  } else {
    result = await tools.createTask({
      workflowId,
      agentId: 'agent_task',
      title: `Execute Workflow Task: ${actionType || 'General Action'}`,
      description: `Executed automated system task.`,
      assignedTo: 'System Engine'
    });
  }

  return {
    agent_name: 'Task Agent',
    action: `Executed Action: ${actionType}`,
    input: { workflowId, actionType, payload },
    output: {
      result,
      status: 'MUTATION_SUCCESS',
      timestamp: new Date().toISOString()
    },
    confidence: 0.98,
    risk_level: 'LOW',
    tool_used: 'updateLeaveBalance',
    execution_time_ms: Date.now() - startTime
  };
}

module.exports = runTaskAgent;
