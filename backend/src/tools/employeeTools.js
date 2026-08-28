const { queryOne, queryAll, runSql } = require('../config/db');

async function getEmployee(identifier) {
  if (!identifier) return null;

  // Check by code, email, or substring name
  const emp = await queryOne(
    `SELECT * FROM employees WHERE employee_code = ? OR email = ? OR LOWER(name) LIKE LOWER(?)`,
    [identifier, identifier, `%${identifier}%`]
  );

  return emp || { error: `Employee '${identifier}' not found in HR directory.` };
}

async function getLeaveBalance(employeeId) {
  const emp = await queryOne(`SELECT id, name, leave_balance FROM employees WHERE id = ? OR employee_code = ?`, [employeeId, employeeId]);
  if (!emp) return { error: `Employee ID ${employeeId} not found.` };
  
  return {
    employee_id: emp.id,
    name: emp.name,
    leave_balance: emp.leave_balance
  };
}

async function updateLeaveBalance(employeeId, daysDeducted) {
  const emp = await queryOne(`SELECT id, leave_balance FROM employees WHERE id = ?`, [employeeId]);
  if (!emp) return { success: false, error: 'Employee not found' };

  const newBalance = Math.max(0, emp.leave_balance - daysDeducted);
  await runSql(`UPDATE employees SET leave_balance = ? WHERE id = ?`, [newBalance, employeeId]);

  return {
    success: true,
    previous_balance: emp.leave_balance,
    new_balance: newBalance,
    days_deducted: daysDeducted
  };
}

module.exports = {
  getEmployee,
  getLeaveBalance,
  updateLeaveBalance
};
