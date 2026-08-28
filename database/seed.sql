-- FlowMind AI Seed Data

-- Insert Organization
INSERT INTO organizations (id, name, domain) VALUES
('org_01', 'Acme Global Enterprises', 'acmeglobal.com');

-- Insert Pre-hashed Users (Password: 'password123')
INSERT INTO users (id, email, password_hash, full_name, role, org_id) VALUES
('usr_admin', 'admin@flowmind.ai', '$2a$10$3z7G42K6tE2E69d120W2/.K28qK6Xp278wE6W6X1W6X1W6X1W6X1W', 'Sarah Connor (Admin)', 'ADMIN', 'org_01'),
('usr_manager', 'manager@acmeglobal.com', '$2a$10$3z7G42K6tE2E69d120W2/.K28qK6Xp278wE6W6X1W6X1W6X1W6X1W', 'David Miller (Manager)', 'MANAGER', 'org_01'),
('usr_john', 'john.doe@acmeglobal.com', '$2a$10$3z7G42K6tE2E69d120W2/.K28qK6Xp278wE6W6X1W6X1W6X1W6X1W', 'John Doe (Software Engineer)', 'EMPLOYEE', 'org_01'),
('usr_alice', 'alice.smith@acmeglobal.com', '$2a$10$3z7G42K6tE2E69d120W2/.K28qK6Xp278wE6W6X1W6X1W6X1W6X1W', 'Alice Smith (Marketing Lead)', 'EMPLOYEE', 'org_01');

-- Insert AI Agents
INSERT INTO agents (id, code, name, role, description, status, total_tasks, success_count, avg_time_ms, last_active_at) VALUES
('agent_orch', 'ORCHESTRATOR', 'Orchestrator Agent', 'Workflow Planning & Delegation', 'Decomposes business requests into subtasks, delegates to specialized agents, and triggers autonomous re-planning on exceptions.', 'IDLE', 142, 139, 450, CURRENT_TIMESTAMP),
('agent_analy', 'ANALYSIS', 'Analysis Agent', 'Entity & Intent Extraction', 'Parses unstructured natural language requests, identifies missing criteria, and formulates structured business payloads.', 'IDLE', 138, 136, 320, CURRENT_TIMESTAMP),
('agent_doc', 'DOCUMENT', 'Document Agent', 'Document Parsing & Data Extraction', 'Processes uploaded PDFs, CSVs, and contracts to extract structured fields and detect discrepancies.', 'IDLE', 84, 82, 610, CURRENT_TIMESTAMP),
('agent_dec', 'DECISION', 'Decision Agent', 'Policy & Risk Evaluation', 'Applies company policy rules, calculates risk and confidence metrics, and flags sensitive actions for human approval.', 'IDLE', 156, 154, 280, CURRENT_TIMESTAMP),
('agent_task', 'TASK', 'Task Agent', 'System Execution & State Mutation', 'Performs database updates, status mutations, record creation, and task lifecycle management.', 'IDLE', 198, 195, 390, CURRENT_TIMESTAMP),
('agent_comm', 'COMMUNICATION', 'Communication Agent', 'Notification & Messaging', 'Drafts professional contextual emails, manager approval briefs, and employee progress notifications.', 'IDLE', 170, 168, 410, CURRENT_TIMESTAMP),
('agent_verif', 'VERIFICATION', 'Verification Agent', 'Output Audit & Compliance', 'Audits task execution against original intent and policy criteria; triggers autonomous re-planning if errors occur.', 'IDLE', 135, 133, 310, CURRENT_TIMESTAMP),
('agent_rep', 'REPORTING', 'Reporting Agent', 'Analytics & Summary Generation', 'Aggregates operational metrics, identifies bottleneck trends, and generates executive summaries.', 'IDLE', 92, 91, 520, CURRENT_TIMESTAMP);

-- Insert 10 Employees
INSERT INTO employees (id, employee_code, name, email, department, position, leave_balance, manager_id, joining_date) VALUES
('emp_01', 'EMP-1001', 'John Doe', 'john.doe@acmeglobal.com', 'Engineering', 'Senior Software Engineer', 14, 'usr_manager', '2023-01-15'),
('emp_02', 'EMP-1002', 'Alice Smith', 'alice.smith@acmeglobal.com', 'Marketing', 'Marketing Director', 18, 'usr_manager', '2022-04-10'),
('emp_03', 'EMP-1003', 'Robert Chen', 'robert.chen@acmeglobal.com', 'Engineering', 'DevOps Lead', 8, 'usr_manager', '2021-08-01'),
('emp_04', 'EMP-1004', 'Emily Watson', 'emily.watson@acmeglobal.com', 'Finance', 'Financial Analyst', 22, 'usr_manager', '2023-03-20'),
('emp_05', 'EMP-1005', 'Michael Brown', 'michael.brown@acmeglobal.com', 'Human Resources', 'HR Specialist', 12, 'usr_manager', '2022-11-05'),
('emp_06', 'EMP-1006', 'Sophia Davis', 'sophia.davis@acmeglobal.com', 'Customer Success', 'Support Lead', 10, 'usr_manager', '2023-06-12'),
('emp_07', 'EMP-1007', 'James Wilson', 'james.wilson@acmeglobal.com', 'Sales', 'Account Executive', 15, 'usr_manager', '2022-02-28'),
('emp_08', 'EMP-1008', 'Olivia Taylor', 'olivia.taylor@acmeglobal.com', 'Engineering', 'Frontend Developer', 16, 'usr_manager', '2024-01-08'),
('emp_09', 'EMP-1009', 'Daniel Anderson', 'daniel.anderson@acmeglobal.com', 'Product', 'Product Manager', 9, 'usr_manager', '2021-12-01'),
('emp_10', 'EMP-1010', 'Emma Thomas', 'emma.thomas@acmeglobal.com', 'Legal', 'Compliance Officer', 20, 'usr_manager', '2020-05-18');

-- Insert Business Rules
INSERT INTO business_rules (id, category, rule_key, rule_name, description, policy_threshold, auto_approve) VALUES
('rule_01', 'LEAVE', 'LEAVE_MAX_AUTO_DAYS', 'Automatic Leave Threshold', 'Leave requests over 3 consecutive days require explicit manager approval.', '3', 0),
('rule_02', 'PURCHASE', 'PURCHASE_HIGH_VALUE', 'High Value Procurement Threshold', 'Purchase orders above $2,500 require finance & department head approval.', '2500.00', 0),
('rule_03', 'INVOICE', 'INVOICE_DUPLICATE_CHECK', 'Invoice Duplication Guard', 'Invoices with matching vendor and invoice number must be flagged as duplicates.', 'EXACT_MATCH', 0),
('rule_04', 'COMPLAINT', 'COMPLAINT_PRIORITY_SLA', 'High Priority Support SLA', 'VIP order complaints must be assigned within 30 minutes.', '30', 1);

-- Insert Sample Workflows
INSERT INTO workflows (id, title, request_text, template_type, priority, deadline, status, current_step, result_summary, created_by, created_at, updated_at) VALUES
('wf_demo_01', 'Leave Request: John Doe (4 Days)', 'An employee submitted a leave request for 4 days. Check leave balance, verify company policy, request manager approval, update balance, and notify employee.', 'LEAVE_REQUEST', 'MEDIUM', CURRENT_TIMESTAMP, 'COMPLETED', 'VERIFICATION', 'Leave request of 4 days approved for John Doe. Remaining balance updated to 10 days.', 'usr_john', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('wf_demo_02', 'Procurement: 10 Laptops for Marketing', 'Marketing department needs 10 M3 MacBooks ($18,500 total). Verify quarterly budget, check vendor pricing, create approval task, and notify procurement.', 'PURCHASE_REQUEST', 'HIGH', CURRENT_TIMESTAMP, 'WAITING_FOR_APPROVAL', 'DECISION', 'Pending Finance Director approval due to high value ($18,500 > $2,500 threshold).', 'usr_alice', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('wf_demo_03', 'Customer Complaint: Delayed Order #ORD-9982', 'Customer reports order #ORD-9982 missing past delivery window. Trace logistics, verify shipping status, issue priority ticket, and compose apology email.', 'COMPLAINT', 'URGENT', CURRENT_TIMESTAMP, 'COMPLETED', 'VERIFICATION', 'Carrier delay resolved. Issued express replacement and sent email with 15% discount voucher.', 'usr_admin', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Insert Sample Pending Approvals
INSERT INTO approvals (id, workflow_id, request_title, ai_recommendation, rationale, evidence, risk_level, confidence, status, requested_by, created_at) VALUES
('appr_01', 'wf_demo_02', 'Approve Procurement of 10 Laptops ($18,500)', 'APPROVE WITH CONDITIONS', 'Marketing Q3 equipment budget has an available balance of $45,000. Equipment specs meet IT standards.', 'Budget available: $45,000 | Quote: $18,500 | IT Standard: Approved', 'HIGH', 0.94, 'PENDING', 'usr_alice', CURRENT_TIMESTAMP);

-- Insert Audit Logs
INSERT INTO audit_logs (id, workflow_id, agent_name, action, details, timestamp) VALUES
('log_01', 'wf_demo_01', 'Orchestrator Agent', 'Created Execution Plan', 'Decomposed request into 6 discrete subtasks across 5 agents.', CURRENT_TIMESTAMP),
('log_02', 'wf_demo_01', 'Analysis Agent', 'Extracted Employee & Dates', 'Identified Employee ID: EMP-1001 (John Doe), Requested Days: 4.', CURRENT_TIMESTAMP),
('log_03', 'wf_demo_01', 'Task Agent', 'Queried Employee Database', 'Retrieved leave balance: 14 days remaining.', CURRENT_TIMESTAMP),
('log_04', 'wf_demo_01', 'Decision Agent', 'Evaluated Leave Policy', 'Policy threshold: >3 days requires manager approval. Flagged for Human-in-the-Loop.', CURRENT_TIMESTAMP),
('log_05', 'wf_demo_01', 'Communication Agent', 'Generated Manager Approval Brief', 'Sent approval notification to manager David Miller.', CURRENT_TIMESTAMP),
('log_06', 'wf_demo_01', 'Verification Agent', 'Verified Workflow Integrity', 'All inputs, policy rules, and state mutations verified clean.', CURRENT_TIMESTAMP);
