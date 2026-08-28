const employeeTools = require('./employeeTools');
const businessTools = require('./businessTools');
const workflowTools = require('./workflowTools');
const notificationTools = require('./notificationTools');

module.exports = {
  ...employeeTools,
  ...businessTools,
  ...workflowTools,
  ...notificationTools
};
