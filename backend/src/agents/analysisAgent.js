const { callGemini } = require('./geminiClient');
const tools = require('../tools');

async function runAnalysisAgent(requestText, templateType) {
  const startTime = Date.now();

  // Try Gemini first if key available
  const systemPrompt = `You are the Analysis Agent of FlowMind AI. Analyze the business request, extract intent, key parameters, employee details, requested quantities/amounts, and missing information.`;
  const geminiResult = await callGemini(systemPrompt, `Request: ${requestText}, Template: ${templateType}`);

  if (geminiResult && geminiResult.extracted_data) {
    return {
      agent_name: 'Analysis Agent',
      action: 'Extracted Intent & Entities via Gemini',
      output: geminiResult,
      confidence: 0.98,
      tool_used: 'NLP_ENTITY_EXTRACTOR',
      execution_time_ms: Date.now() - startTime
    };
  }

  // Heuristic rule parsing
  let employeeName = 'John Doe';
  let daysRequested = 4;
  let department = 'Engineering';
  let totalAmount = 0;
  let orderId = 'ORD-9982';

  const daysMatch = requestText.match(/(\d+)\s*day/i);
  if (daysMatch) daysRequested = parseInt(daysMatch[1], 10);

  const empMatch = requestText.match(/for\s+([A-Z][a-z]+\s+[A-Z][a-z]+)/i) || requestText.match(/([A-Z][a-z]+\s+[A-Z][a-z]+)'s/i);
  if (empMatch) employeeName = empMatch[1];

  const amountMatch = requestText.match(/\$(\d+[\d,]*)/);
  if (amountMatch) totalAmount = parseFloat(amountMatch[1].replace(/,/g, ''));

  const orderMatch = requestText.match(/ORD-\d+/i);
  if (orderMatch) orderId = orderMatch[0].toUpperCase();

  // Lookup employee if relevant
  let employeeRecord = await tools.getEmployee(employeeName);
  if (employeeRecord && employeeRecord.error) {
    employeeRecord = await tools.getEmployee('EMP-1001'); // Fallback demo employee
  }

  return {
    agent_name: 'Analysis Agent',
    action: 'Parsed Request Parameters & Requirements',
    input: { requestText, templateType },
    output: {
      intent: templateType || 'LEAVE_REQUEST',
      extracted_entities: {
        employee: employeeRecord,
        requested_days: daysRequested,
        department: department,
        total_amount: totalAmount,
        order_id: orderId
      },
      missing_info: [],
      ready_for_planning: true
    },
    confidence: 0.96,
    risk_level: 'LOW',
    tool_used: 'getEmployee',
    execution_time_ms: Date.now() - startTime
  };
}

module.exports = runAnalysisAgent;
