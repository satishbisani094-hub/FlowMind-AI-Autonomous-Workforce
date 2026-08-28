const orchestratorAgent = require('./orchestratorAgent');
const runAnalysisAgent = require('./analysisAgent');
const runDocumentAgent = require('./documentAgent');
const runDecisionAgent = require('./decisionAgent');
const runTaskAgent = require('./taskAgent');
const runCommunicationAgent = require('./communicationAgent');
const runVerificationAgent = require('./verificationAgent');
const runReportingAgent = require('./reportingAgent');

module.exports = {
  orchestratorAgent,
  runAnalysisAgent,
  runDocumentAgent,
  runDecisionAgent,
  runTaskAgent,
  runCommunicationAgent,
  runVerificationAgent,
  runReportingAgent
};
