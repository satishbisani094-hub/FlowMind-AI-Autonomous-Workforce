const tools = require('../tools');

async function runCommunicationAgent(workflowId, messageType, contextData) {
  const startTime = Date.now();
  let subject = '';
  let body = '';
  let recipient = 'employee@acmeglobal.com';

  if (messageType === 'APPROVAL_REQUEST') {
    recipient = 'manager@acmeglobal.com';
    subject = `Action Required: Leave Approval Request for ${contextData?.employee_name || 'John Doe'}`;
    body = `Dear Manager,\n\n${contextData?.employee_name || 'John Doe'} has submitted a leave request for ${contextData?.requested_days || 4} days.\n\nAI Rationale:\n${contextData?.rationale || 'Employee has sufficient leave balance.'}\n\nPlease review and approve in FlowMind AI Approval Center.`;

  } else if (messageType === 'COMPLETION_NOTIFICATION') {
    recipient = contextData?.email || 'john.doe@acmeglobal.com';
    subject = `Workflow Completed: ${contextData?.title || 'Leave Request Approved'}`;
    body = `Hello,\n\nYour request "${contextData?.title || 'Leave Request'}" has been successfully processed and completed.\n\nSummary:\n${contextData?.summary || 'Request fully approved and recorded.'}\n\nThank you,\nFlowMind AI Workforce`;

  } else if (messageType === 'CUSTOMER_APOLOGY') {
    recipient = contextData?.email || 'customer@acmeglobal.com';
    subject = `Update Regarding Your Order #${contextData?.order_id || 'ORD-9982'}`;
    body = `Dear ${contextData?.customer_name || 'Valued Customer'},\n\nWe sincerely apologize for the delay in your order. We have dispatched an express replacement shipment and issued a 15% discount voucher for your next order.\n\nTracking Number: FX-881920-US`;

  } else {
    subject = `Notification: Workflow Update`;
    body = `Workflow ${workflowId} updated status to ${contextData?.status || 'PROCESSED'}.`;
  }

  const notifResult = await tools.sendNotification({
    userId: 'usr_john',
    title: subject,
    message: body,
    type: messageType === 'APPROVAL_REQUEST' ? 'APPROVAL_REQUEST' : 'SUCCESS',
    workflowId
  });

  return {
    agent_name: 'Communication Agent',
    action: `Generated & Dispatched ${messageType}`,
    input: { workflowId, messageType, contextData },
    output: {
      notification_sent: true,
      recipient,
      subject,
      body,
      delivery_channel: 'EMAIL & IN_APP',
      result: notifResult
    },
    confidence: 0.97,
    risk_level: 'LOW',
    tool_used: 'sendNotification',
    execution_time_ms: Date.now() - startTime
  };
}

module.exports = runCommunicationAgent;
