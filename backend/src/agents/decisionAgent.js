const tools = require('../tools');

async function runDecisionAgent(analysisData, workflowType = 'LEAVE_REQUEST') {
  const startTime = Date.now();
  const entities = analysisData?.extracted_entities || {};

  let decision = 'APPROVAL_REQUIRED';
  let riskLevel = 'MEDIUM';
  let confidence = 0.94;
  let reason = '';
  let evidence = {};
  let requiresHumanApproval = true;

  if (workflowType === 'LEAVE_REQUEST' || workflowType === 'LEAVE') {
    const days = entities.requested_days || 4;
    const emp = entities.employee || { name: 'John Doe', leave_balance: 14 };
    const leaveCheck = await tools.checkLeavePolicy(days, emp.leave_balance || 14);

    requiresHumanApproval = leaveCheck.requires_manager_approval;
    riskLevel = requiresHumanApproval ? 'MEDIUM' : 'LOW';
    confidence = 0.95;
    reason = leaveCheck.reason;
    evidence = {
      employee_name: emp.name,
      requested_days: days,
      leave_balance: emp.leave_balance,
      policy_threshold: leaveCheck.auto_approval_threshold
    };
    decision = requiresHumanApproval ? 'MANAGER_APPROVAL_REQUIRED' : 'AUTO_APPROVED';

  } else if (workflowType === 'PURCHASE_REQUEST' || workflowType === 'PURCHASE') {
    const totalAmount = entities.total_amount || 18500;
    const department = entities.department || 'Marketing';
    const budget = await tools.getPurchaseBudget(department);

    const isHighValue = totalAmount > 2500;
    const budgetAvailable = budget.remaining >= totalAmount;

    requiresHumanApproval = isHighValue;
    riskLevel = isHighValue ? 'HIGH' : 'LOW';
    confidence = 0.92;
    reason = isHighValue
      ? `Purchase total ($${totalAmount.toLocaleString()}) exceeds automatic approval threshold ($2,500). Department budget remaining: $${budget.remaining.toLocaleString()}.`
      : `Purchase total ($${totalAmount.toLocaleString()}) is within department budget limits.`;
    
    evidence = {
      department,
      total_amount: totalAmount,
      budget_remaining: budget.remaining,
      budget_sufficient: budgetAvailable,
      high_value_policy_threshold: 2500
    };
    decision = budgetAvailable ? (isHighValue ? 'FINANCE_APPROVAL_REQUIRED' : 'AUTO_APPROVED') : 'REJECTED_BUDGET_EXCEEDED';

  } else if (workflowType === 'COMPLAINT') {
    const orderId = entities.order_id || 'ORD-9982';
    const order = await tools.getCustomerOrder(orderId);

    requiresHumanApproval = false; // Autonomous handling for customer resolution
    riskLevel = 'LOW';
    confidence = 0.96;
    reason = `Order ${orderId} is currently ${order.status}. Verified shipping exception at ${order.current_location}.`;
    evidence = {
      order_id: orderId,
      customer: order.customer_name,
      status: order.status,
      carrier: order.carrier
    };
    decision = 'ISSUE_EXPRESS_REPLACEMENT_AND_VOUCHER';

  } else if (workflowType === 'INVOICE') {
    const invNum = 'INV-2026-904';
    const invCheck = await tools.checkInvoice(invNum, 'Acme Hardware Solutions', 18500);

    requiresHumanApproval = invCheck.is_duplicate || invCheck.risk_level === 'HIGH';
    riskLevel = invCheck.risk_level;
    confidence = 0.93;
    reason = invCheck.message;
    evidence = invCheck;
    decision = invCheck.is_duplicate ? 'FLAG_DUPLICATE' : 'SCHEDULE_PAYMENT';

  } else {
    // Default general decision
    decision = 'EXECUTE_AUTOMATED_TASK';
    requiresHumanApproval = false;
    riskLevel = 'LOW';
    confidence = 0.90;
    reason = 'Request meets standard operational guidelines.';
    evidence = { status: 'VALIDATED' };
  }

  return {
    agent_name: 'Decision Agent',
    action: 'Evaluated Business Rules & Risk Score',
    input: { analysisData, workflowType },
    output: {
      decision,
      reason,
      evidence,
      confidence,
      risk_level: riskLevel,
      requires_human_approval: requiresHumanApproval,
      recommendation: decision
    },
    confidence,
    risk_level: riskLevel,
    tool_used: 'checkLeavePolicy',
    execution_time_ms: Date.now() - startTime
  };
}

module.exports = runDecisionAgent;
