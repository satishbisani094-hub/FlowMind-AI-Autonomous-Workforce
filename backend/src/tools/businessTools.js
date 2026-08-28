const { queryOne, queryAll } = require('../config/db');

async function checkLeavePolicy(daysRequested, leaveBalance) {
  const thresholdRule = await queryOne(`SELECT policy_threshold FROM business_rules WHERE rule_key = 'LEAVE_MAX_AUTO_DAYS'`);
  const maxAutoDays = thresholdRule ? parseInt(thresholdRule.policy_threshold, 10) : 3;

  const sufficientBalance = leaveBalance >= daysRequested;
  const requiresManagerApproval = daysRequested > maxAutoDays;

  return {
    policy_name: 'Corporate Leave & Absence Policy v2026',
    requested_days: daysRequested,
    available_balance: leaveBalance,
    sufficient_balance: sufficientBalance,
    auto_approval_threshold: maxAutoDays,
    requires_manager_approval: requiresManagerApproval,
    recommendation: sufficientBalance
      ? (requiresManagerApproval ? 'APPROVE_WITH_MANAGER_SIGN_OFF' : 'AUTO_APPROVE')
      : 'REJECT_INSUFFICIENT_BALANCE',
    reason: sufficientBalance
      ? (requiresManagerApproval
          ? `Requested leave (${daysRequested} days) exceeds auto-approval threshold (${maxAutoDays} days). Manager sign-off required.`
          : `Requested leave (${daysRequested} days) is within auto-approval threshold (${maxAutoDays} days).`)
      : `Requested ${daysRequested} days but employee only has ${leaveBalance} days remaining.`
  };
}

async function getPurchaseBudget(department) {
  // Mock department budgets
  const budgets = {
    'Marketing': { total: 100000, allocated: 55000, remaining: 45000 },
    'Engineering': { total: 250000, allocated: 180000, remaining: 70000 },
    'Finance': { total: 80000, allocated: 30000, remaining: 50000 },
    'HR': { total: 50000, allocated: 20000, remaining: 30000 },
    'Sales': { total: 150000, allocated: 90000, remaining: 60000 }
  };

  const deptKey = Object.keys(budgets).find(k => k.toLowerCase() === (department || '').toLowerCase()) || 'Marketing';
  return budgets[deptKey];
}

async function checkInvoice(invoiceNumber, vendorName, amount) {
  const existing = await queryOne(`SELECT * FROM invoices WHERE invoice_number = ?`, [invoiceNumber]);
  if (existing) {
    return {
      is_duplicate: true,
      existing_invoice: existing,
      risk_level: 'HIGH',
      message: `Duplicate invoice detected! Invoice #${invoiceNumber} was previously registered on ${existing.invoice_date}.`
    };
  }

  return {
    is_duplicate: false,
    risk_level: amount > 5000 ? 'MEDIUM' : 'LOW',
    message: `Invoice #${invoiceNumber} is valid and unique.`
  };
}

async function getCustomerOrder(orderId) {
  // Mock customer order lookup
  const orders = {
    'ORD-9982': {
      order_id: 'ORD-9982',
      customer_name: 'Sarah Connor',
      item: 'Enterprise AI Developer Kit',
      status: 'DELAYED_IN_TRANSIT',
      carrier: 'FedEx Express',
      tracking_num: 'FX-881920-US',
      promised_delivery: '2026-08-25',
      current_location: 'Regional Sorting Hub (Chicago, IL)'
    }
  };

  return orders[orderId] || {
    order_id: orderId,
    customer_name: 'Valued Customer',
    item: 'Standard Order Package',
    status: 'IN_TRANSIT',
    carrier: 'DHL Logistics',
    tracking_num: 'DHL-55419-US',
    promised_delivery: '2026-08-27',
    current_location: 'In Transit to Local Distribution Center'
  };
}

module.exports = {
  checkLeavePolicy,
  getPurchaseBudget,
  checkInvoice,
  getCustomerOrder
};
