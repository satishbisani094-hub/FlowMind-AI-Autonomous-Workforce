const fs = require('fs');
const path = require('path');

const dbFilePath = path.join(__dirname, '../../../flowmind-db.json');

// In-memory relational state initialized with seed data
let dbState = {
  organizations: [
    { id: 'org_01', name: 'Acme Global Enterprises', domain: 'acmeglobal.com', created_at: new Date().toISOString() }
  ],
  users: [
    { id: 'usr_admin', email: 'admin@flowmind.ai', password_hash: '$2a$10$3z7G42K6tE2E69d120W2/.K28qK6Xp278wE6W6X1W6X1W6X1W6X1W', full_name: 'Sarah Connor (Admin)', role: 'ADMIN', org_id: 'org_01', created_at: new Date().toISOString() },
    { id: 'usr_manager', email: 'manager@acmeglobal.com', password_hash: '$2a$10$3z7G42K6tE2E69d120W2/.K28qK6Xp278wE6W6X1W6X1W6X1W6X1W', full_name: 'David Miller (Manager)', role: 'MANAGER', org_id: 'org_01', created_at: new Date().toISOString() },
    { id: 'usr_john', email: 'john.doe@acmeglobal.com', password_hash: '$2a$10$3z7G42K6tE2E69d120W2/.K28qK6Xp278wE6W6X1W6X1W6X1W6X1W', full_name: 'John Doe (Software Engineer)', role: 'EMPLOYEE', org_id: 'org_01', created_at: new Date().toISOString() },
    { id: 'usr_alice', email: 'alice.smith@acmeglobal.com', password_hash: '$2a$10$3z7G42K6tE2E69d120W2/.K28qK6Xp278wE6W6X1W6X1W6X1W6X1W', full_name: 'Alice Smith (Marketing Lead)', role: 'EMPLOYEE', org_id: 'org_01', created_at: new Date().toISOString() }
  ],
  agents: [
    { id: 'agent_orch', code: 'ORCHESTRATOR', name: 'Orchestrator Agent', role: 'Workflow Planning & Delegation', description: 'Decomposes business requests into subtasks, delegates to specialized agents, and triggers autonomous re-planning on exceptions.', status: 'IDLE', total_tasks: 142, success_count: 139, avg_time_ms: 450, last_active_at: new Date().toISOString() },
    { id: 'agent_analy', code: 'ANALYSIS', name: 'Analysis Agent', role: 'Entity & Intent Extraction', description: 'Parses unstructured natural language requests, identifies missing criteria, and formulates structured business payloads.', status: 'IDLE', total_tasks: 138, success_count: 136, avg_time_ms: 320, last_active_at: new Date().toISOString() },
    { id: 'agent_doc', code: 'DOCUMENT', name: 'Document Agent', role: 'Document Parsing & Data Extraction', description: 'Processes uploaded PDFs, CSVs, and contracts to extract structured fields and detect discrepancies.', status: 'IDLE', total_tasks: 84, success_count: 82, avg_time_ms: 610, last_active_at: new Date().toISOString() },
    { id: 'agent_dec', code: 'DECISION', name: 'Decision Agent', role: 'Policy & Risk Evaluation', description: 'Applies company policy rules, calculates risk and confidence metrics, and flags sensitive actions for human approval.', status: 'IDLE', total_tasks: 156, success_count: 154, avg_time_ms: 280, last_active_at: new Date().toISOString() },
    { id: 'agent_task', code: 'TASK', name: 'Task Agent', role: 'System Execution & State Mutation', description: 'Performs database updates, status mutations, record creation, and task lifecycle management.', status: 'IDLE', total_tasks: 198, success_count: 195, avg_time_ms: 390, last_active_at: new Date().toISOString() },
    { id: 'agent_comm', code: 'COMMUNICATION', name: 'Communication Agent', role: 'Notification & Messaging', description: 'Drafts professional contextual emails, manager approval briefs, and employee progress notifications.', status: 'IDLE', total_tasks: 170, success_count: 168, avg_time_ms: 410, last_active_at: new Date().toISOString() },
    { id: 'agent_verif', code: 'VERIFICATION', name: 'Verification Agent', role: 'Output Audit & Compliance', description: 'Audits task execution against original intent and policy criteria; triggers autonomous re-planning if errors occur.', status: 'IDLE', total_tasks: 135, success_count: 133, avg_time_ms: 310, last_active_at: new Date().toISOString() },
    { id: 'agent_rep', code: 'REPORTING', name: 'Reporting Agent', role: 'Analytics & Summary Generation', description: 'Aggregates operational metrics, identifies bottleneck trends, and generates executive summaries.', status: 'IDLE', total_tasks: 92, success_count: 91, avg_time_ms: 520, last_active_at: new Date().toISOString() }
  ],
  workflows: [
    { id: 'wf_demo_01', title: 'Leave Request: John Doe (4 Days)', request_text: 'An employee submitted a leave request for 4 days. Check leave balance, verify company policy, request manager approval, update balance, and notify employee.', template_type: 'LEAVE_REQUEST', priority: 'MEDIUM', deadline: null, status: 'COMPLETED', current_step: 'VERIFICATION', result_summary: 'Leave request of 4 days approved for John Doe. Remaining balance updated to 10 days.', created_by: 'usr_john', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    { id: 'wf_demo_02', title: 'Procurement: 10 Laptops for Marketing', request_text: 'Marketing department needs 10 M3 MacBooks ($18,500 total). Verify quarterly budget, check vendor pricing, create approval task, and notify procurement.', template_type: 'PURCHASE_REQUEST', priority: 'HIGH', deadline: null, status: 'WAITING_FOR_APPROVAL', current_step: 'DECISION', result_summary: 'Pending Finance Director approval due to high value ($18,500 > $2,500 threshold).', created_by: 'usr_alice', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    { id: 'wf_demo_03', title: 'Customer Complaint: Delayed Order #ORD-9982', request_text: 'Customer reports order #ORD-9982 missing past delivery window. Trace logistics, verify shipping status, issue priority ticket, and compose apology email.', template_type: 'COMPLAINT', priority: 'URGENT', deadline: null, status: 'COMPLETED', current_step: 'VERIFICATION', result_summary: 'Carrier delay resolved. Issued express replacement and sent email with 15% discount voucher.', created_by: 'usr_admin', created_at: new Date().toISOString(), updated_at: new Date().toISOString() }
  ],
  workflow_steps: [],
  agent_tasks: [],
  approvals: [
    { id: 'appr_01', workflow_id: 'wf_demo_02', request_title: 'Approve Procurement of 10 Laptops ($18,500)', ai_recommendation: 'APPROVE WITH CONDITIONS', rationale: 'Marketing Q3 equipment budget has an available balance of $45,000. Equipment specs meet IT standards.', evidence: 'Budget available: $45,000 | Quote: $18,500 | IT Standard: Approved', risk_level: 'HIGH', confidence: 0.94, status: 'PENDING', requested_by: 'usr_alice', created_at: new Date().toISOString() }
  ],
  documents: [],
  notifications: [],
  audit_logs: [
    { id: 'log_01', workflow_id: 'wf_demo_01', agent_name: 'Orchestrator Agent', action: 'Created Execution Plan', details: 'Decomposed request into 6 discrete subtasks across 5 agents.', timestamp: new Date().toISOString() },
    { id: 'log_02', workflow_id: 'wf_demo_01', agent_name: 'Analysis Agent', action: 'Extracted Employee & Dates', details: 'Identified Employee ID: EMP-1001 (John Doe), Requested Days: 4.', timestamp: new Date().toISOString() },
    { id: 'log_03', workflow_id: 'wf_demo_01', agent_name: 'Task Agent', action: 'Queried Employee Database', details: 'Retrieved leave balance: 14 days remaining.', timestamp: new Date().toISOString() },
    { id: 'log_04', workflow_id: 'wf_demo_01', agent_name: 'Decision Agent', action: 'Evaluated Leave Policy', details: 'Policy threshold: >3 days requires manager approval. Flagged for Human-in-the-Loop.', timestamp: new Date().toISOString() },
    { id: 'log_05', workflow_id: 'wf_demo_01', agent_name: 'Communication Agent', action: 'Generated Manager Approval Brief', details: 'Sent approval notification to manager David Miller.', timestamp: new Date().toISOString() },
    { id: 'log_06', workflow_id: 'wf_demo_01', agent_name: 'Verification Agent', action: 'Verified Workflow Integrity', details: 'All inputs, policy rules, and state mutations verified clean.', timestamp: new Date().toISOString() }
  ],
  business_rules: [
    { id: 'rule_01', category: 'LEAVE', rule_key: 'LEAVE_MAX_AUTO_DAYS', rule_name: 'Automatic Leave Threshold', description: 'Leave requests over 3 consecutive days require explicit manager approval.', policy_threshold: '3', auto_approve: 0, created_at: new Date().toISOString() }
  ],
  employees: [
    { id: 'emp_01', employee_code: 'EMP-1001', name: 'John Doe', email: 'john.doe@acmeglobal.com', department: 'Engineering', position: 'Senior Software Engineer', leave_balance: 14, manager_id: 'usr_manager', joining_date: '2023-01-15' },
    { id: 'emp_02', employee_code: 'EMP-1002', name: 'Alice Smith', email: 'alice.smith@acmeglobal.com', department: 'Marketing', position: 'Marketing Director', leave_balance: 18, manager_id: 'usr_manager', joining_date: '2022-04-10' },
    { id: 'emp_03', employee_code: 'EMP-1003', name: 'Robert Chen', email: 'robert.chen@acmeglobal.com', department: 'Engineering', position: 'DevOps Lead', leave_balance: 8, manager_id: 'usr_manager', joining_date: '2021-08-01' },
    { id: 'emp_04', employee_code: 'EMP-1004', name: 'Emily Watson', email: 'emily.watson@acmeglobal.com', department: 'Finance', position: 'Financial Analyst', leave_balance: 22, manager_id: 'usr_manager', joining_date: '2023-03-20' },
    { id: 'emp_05', employee_code: 'EMP-1005', name: 'Michael Brown', email: 'michael.brown@acmeglobal.com', department: 'Human Resources', position: 'HR Specialist', leave_balance: 12, manager_id: 'usr_manager', joining_date: '2022-11-05' },
    { id: 'emp_06', employee_code: 'EMP-1006', name: 'Sophia Davis', email: 'sophia.davis@acmeglobal.com', department: 'Customer Success', position: 'Support Lead', leave_balance: 10, manager_id: 'usr_manager', joining_date: '2023-06-12' },
    { id: 'emp_07', employee_code: 'EMP-1007', name: 'James Wilson', email: 'james.wilson@acmeglobal.com', department: 'Sales', position: 'Account Executive', leave_balance: 15, manager_id: 'usr_manager', joining_date: '2022-02-28' },
    { id: 'emp_08', employee_code: 'EMP-1008', name: 'Olivia Taylor', email: 'olivia.taylor@acmeglobal.com', department: 'Engineering', position: 'Frontend Developer', leave_balance: 16, manager_id: 'usr_manager', joining_date: '2024-01-08' },
    { id: 'emp_09', employee_code: 'EMP-1009', name: 'Daniel Anderson', email: 'daniel.anderson@acmeglobal.com', department: 'Product', position: 'Product Manager', leave_balance: 9, manager_id: 'usr_manager', joining_date: '2021-12-01' },
    { id: 'emp_10', employee_code: 'EMP-1010', name: 'Emma Thomas', email: 'emma.thomas@acmeglobal.com', department: 'Legal', position: 'Compliance Officer', leave_balance: 20, manager_id: 'usr_manager', joining_date: '2020-05-18' }
  ],
  leave_requests: [],
  purchase_requests: [],
  customer_complaints: [],
  invoices: []
};

function persistDb() {
  try {
    fs.writeFileSync(dbFilePath, JSON.stringify(dbState, null, 2), 'utf8');
  } catch (e) {
    console.error('Error saving DB state:', e);
  }
}

async function initDb() {
  if (fs.existsSync(dbFilePath)) {
    try {
      const data = fs.readFileSync(dbFilePath, 'utf8');
      const loaded = JSON.parse(data);
      dbState = { ...dbState, ...loaded };
      console.log('Loaded persisted FlowMind DB from:', dbFilePath);
    } catch (e) {
      console.warn('Could not parse persisted file, using default seed:', e.message);
    }
  } else {
    persistDb();
    console.log('Created fresh FlowMind DB file at:', dbFilePath);
  }
}

function queryTable(sql) {
  const normalized = sql.toLowerCase();
  const tableName = Object.keys(dbState).find(t => normalized.includes(`from ${t}`) || normalized.includes(`into ${t}`) || normalized.includes(`update ${t}`));
  return tableName ? dbState[tableName] : [];
}

async function queryAll(sql, params = []) {
  const normalized = sql.toLowerCase();
  
  if (normalized.includes('from users')) {
    if (params.length > 0) return dbState.users.filter(u => u.id === params[0] || u.email === params[0]);
    return dbState.users;
  }
  if (normalized.includes('from agents')) {
    if (params.length > 0) return dbState.agents.filter(a => a.id === params[0] || a.code === params[0]);
    return dbState.agents;
  }
  if (normalized.includes('from workflows')) {
    let list = [...dbState.workflows];
    if (params.length === 1 && normalized.includes('where status =')) {
      list = list.filter(w => w.status === params[0]);
    }
    return list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  }
  if (normalized.includes('from workflow_steps')) {
    if (params.length > 0) return dbState.workflow_steps.filter(s => s.workflow_id === params[0]);
    return dbState.workflow_steps;
  }
  if (normalized.includes('from approvals')) {
    let list = [...dbState.approvals];
    if (params.length === 1 && normalized.includes('where a.status =')) {
      list = list.filter(a => a.status === params[0]);
    }
    return list;
  }
  if (normalized.includes('from audit_logs')) {
    let list = [...dbState.audit_logs];
    if (params.length === 1 && normalized.includes('where workflow_id =')) {
      list = list.filter(l => l.workflow_id === params[0]);
    }
    return list.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }
  if (normalized.includes('from documents')) {
    if (params.length > 0) return dbState.documents.filter(d => d.workflow_id === params[0]);
    return dbState.documents;
  }
  if (normalized.includes('from employees')) {
    return dbState.employees;
  }

  return [];
}

async function queryOne(sql, params = []) {
  const normalized = sql.toLowerCase();

  if (normalized.includes('count(*)')) {
    if (normalized.includes('from workflows')) {
      if (normalized.includes("status = 'completed'")) return { count: dbState.workflows.filter(w => w.status === 'COMPLETED').length };
      if (normalized.includes("status in ('planning', 'running', 'verifying')")) return { count: dbState.workflows.filter(w => ['PLANNING', 'RUNNING', 'VERIFYING'].includes(w.status)).length };
      if (normalized.includes("status = 'failed'")) return { count: dbState.workflows.filter(w => w.status === 'FAILED').length };
      return { count: dbState.workflows.length };
    }
    if (normalized.includes('from approvals')) {
      return { count: dbState.approvals.filter(a => a.status === 'PENDING').length };
    }
  }

  if (normalized.includes('from users')) {
    return dbState.users.find(u => u.id === params[0] || u.email === params[0]) || null;
  }
  if (normalized.includes('from employees')) {
    return dbState.employees.find(e => e.id === params[0] || e.employee_code === params[0] || e.email === params[0] || (params[0] && e.name.toLowerCase().includes(String(params[0]).toLowerCase()))) || null;
  }
  if (normalized.includes('from business_rules')) {
    return dbState.business_rules.find(r => r.rule_key === params[0]) || { policy_threshold: '3' };
  }
  if (normalized.includes('from workflows')) {
    return dbState.workflows.find(w => w.id === params[0]) || null;
  }
  if (normalized.includes('from approvals')) {
    return dbState.approvals.find(a => a.id === params[0]) || null;
  }
  if (normalized.includes('from documents')) {
    return dbState.documents.find(d => d.id === params[0]) || null;
  }
  if (normalized.includes('from invoices')) {
    return dbState.invoices.find(i => i.invoice_number === params[0]) || null;
  }

  const list = await queryAll(sql, params);
  return list.length > 0 ? list[0] : null;
}

async function runSql(sql, params = []) {
  const normalized = sql.toLowerCase();

  if (normalized.startsWith('insert into users')) {
    const user = { id: params[0], email: params[1], password_hash: params[2], full_name: params[3], role: params[4] || 'EMPLOYEE', org_id: params[5] || 'org_01', created_at: new Date().toISOString() };
    dbState.users.push(user);
  } else if (normalized.startsWith('insert into workflows')) {
    const wf = { id: params[0], title: params[1], request_text: params[2], template_type: params[3], priority: params[4], deadline: params[5], status: params[6] || 'CREATED', created_by: params[7], created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
    dbState.workflows.push(wf);
  } else if (normalized.startsWith('insert into workflow_steps')) {
    const step = { id: params[0], workflow_id: params[1], agent_id: params[2], agent_name: params[3], action: params[4], input: params[5], output: params[6], status: params[7], confidence: params[8], risk_level: params[9], tool_used: params[10], execution_time_ms: params[11], started_at: new Date().toISOString(), completed_at: new Date().toISOString(), error_message: params[12] || null };
    dbState.workflow_steps.push(step);
  } else if (normalized.startsWith('insert into approvals')) {
    const appr = { id: params[0], workflow_id: params[1], request_title: params[2], ai_recommendation: params[3], rationale: params[4], evidence: params[5], risk_level: params[6], confidence: params[7], status: params[8] || 'PENDING', requested_by: params[9], created_at: new Date().toISOString() };
    dbState.approvals.push(appr);
  } else if (normalized.startsWith('insert into audit_logs')) {
    const log = { id: params[0], workflow_id: params[1], agent_name: params[2], action: params[3], details: params[4], timestamp: new Date().toISOString() };
    dbState.audit_logs.push(log);
  } else if (normalized.startsWith('insert into documents')) {
    const doc = { id: params[0], workflow_id: params[1], filename: params[2], original_name: params[3], file_size: params[4], mime_type: params[5], extracted_data: params[6], status: params[7] || 'PROCESSED', uploaded_at: new Date().toISOString() };
    dbState.documents.push(doc);
  } else if (normalized.startsWith('insert into agent_tasks')) {
    const task = { id: params[0], workflow_id: params[1], agent_id: params[2], title: params[3], description: params[4], assigned_to: params[5], status: params[6] || 'PENDING', deadline: params[7], created_at: new Date().toISOString() };
    dbState.agent_tasks.push(task);
  } else if (normalized.startsWith('update workflows')) {
    const wfId = params[params.length - 1];
    const wf = dbState.workflows.find(w => w.id === wfId);
    if (wf) {
      if (normalized.includes('status = ?')) wf.status = params[0];
      if (normalized.includes('current_step = ?')) wf.current_step = params[1];
      if (normalized.includes('result_summary = ?')) wf.result_summary = params[params.length - 2];
      wf.updated_at = new Date().toISOString();
    }
  } else if (normalized.startsWith('update employees')) {
    const empId = params[params.length - 1];
    const emp = dbState.employees.find(e => e.id === empId);
    if (emp && normalized.includes('leave_balance = ?')) {
      emp.leave_balance = params[0];
    }
  } else if (normalized.startsWith('update approvals')) {
    const apprId = params[params.length - 1];
    const appr = dbState.approvals.find(a => a.id === apprId);
    if (appr) {
      if (normalized.includes("status = 'approved'")) appr.status = 'APPROVED';
      if (normalized.includes("status = 'rejected'")) appr.status = 'REJECTED';
      appr.decision_by = params[0];
      appr.decision_notes = params[1];
      appr.decided_at = new Date().toISOString();
    }
  }

  persistDb();
  return { changes: 1 };
}

module.exports = {
  initDb,
  queryAll,
  queryOne,
  runSql
};
