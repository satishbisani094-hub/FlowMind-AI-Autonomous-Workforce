-- FlowMind AI Schema Definitions (PostgreSQL & SQLite Compatible)

CREATE TABLE IF NOT EXISTS organizations (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    domain TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    full_name TEXT NOT NULL,
    role TEXT DEFAULT 'EMPLOYEE', -- ADMIN, MANAGER, EMPLOYEE, OPERATOR
    org_id TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (org_id) REFERENCES organizations(id)
);

CREATE TABLE IF NOT EXISTS agents (
    id TEXT PRIMARY KEY,
    code TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    description TEXT,
    status TEXT DEFAULT 'IDLE', -- IDLE, BUSY, ERROR, MAINTENANCE
    total_tasks INTEGER DEFAULT 0,
    success_count INTEGER DEFAULT 0,
    avg_time_ms INTEGER DEFAULT 0,
    last_active_at TIMESTAMP
);

CREATE TABLE IF NOT EXISTS workflows (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    request_text TEXT NOT NULL,
    template_type TEXT DEFAULT 'CUSTOM', -- LEAVE_REQUEST, PURCHASE_REQUEST, COMPLAINT, INVOICE, ONBOARDING, CUSTOM
    priority TEXT DEFAULT 'MEDIUM', -- LOW, MEDIUM, HIGH, URGENT
    deadline TIMESTAMP,
    status TEXT DEFAULT 'CREATED', -- CREATED, PLANNING, RUNNING, WAITING_FOR_APPROVAL, APPROVED, REJECTED, VERIFYING, COMPLETED, FAILED, CANCELLED
    current_step TEXT,
    result_summary TEXT,
    created_by TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS workflow_steps (
    id TEXT PRIMARY KEY,
    workflow_id TEXT NOT NULL,
    agent_id TEXT,
    agent_name TEXT NOT NULL,
    action TEXT NOT NULL,
    input TEXT,
    output TEXT,
    status TEXT DEFAULT 'WAITING', -- WAITING, RUNNING, COMPLETED, FAILED, NEEDS_APPROVAL
    confidence REAL DEFAULT 0.0,
    risk_level TEXT DEFAULT 'LOW', -- LOW, MEDIUM, HIGH
    tool_used TEXT,
    execution_time_ms INTEGER DEFAULT 0,
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    error_message TEXT,
    retry_count INTEGER DEFAULT 0,
    FOREIGN KEY (workflow_id) REFERENCES workflows(id) ON DELETE CASCADE,
    FOREIGN KEY (agent_id) REFERENCES agents(id)
);

CREATE TABLE IF NOT EXISTS agent_tasks (
    id TEXT PRIMARY KEY,
    workflow_id TEXT NOT NULL,
    agent_id TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    assigned_to TEXT,
    status TEXT DEFAULT 'PENDING', -- PENDING, IN_PROGRESS, COMPLETED, CANCELLED
    deadline TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (workflow_id) REFERENCES workflows(id) ON DELETE CASCADE,
    FOREIGN KEY (agent_id) REFERENCES agents(id)
);

CREATE TABLE IF NOT EXISTS approvals (
    id TEXT PRIMARY KEY,
    workflow_id TEXT NOT NULL,
    request_title TEXT NOT NULL,
    ai_recommendation TEXT NOT NULL,
    rationale TEXT NOT NULL,
    evidence TEXT,
    risk_level TEXT DEFAULT 'MEDIUM', -- LOW, MEDIUM, HIGH
    confidence REAL DEFAULT 0.9,
    status TEXT DEFAULT 'PENDING', -- PENDING, APPROVED, REJECTED, CHANGES_REQUESTED
    requested_by TEXT,
    decision_by TEXT,
    decision_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    decided_at TIMESTAMP,
    FOREIGN KEY (workflow_id) REFERENCES workflows(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS documents (
    id TEXT PRIMARY KEY,
    workflow_id TEXT,
    filename TEXT NOT NULL,
    original_name TEXT NOT NULL,
    file_size INTEGER NOT NULL,
    mime_type TEXT NOT NULL,
    extracted_data TEXT,
    status TEXT DEFAULT 'PROCESSED',
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (workflow_id) REFERENCES workflows(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS notifications (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type TEXT DEFAULT 'INFO', -- INFO, APPROVAL_REQUEST, SUCCESS, ALERT
    read INTEGER DEFAULT 0,
    workflow_id TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS audit_logs (
    id TEXT PRIMARY KEY,
    workflow_id TEXT,
    agent_name TEXT NOT NULL,
    action TEXT NOT NULL,
    details TEXT,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS business_rules (
    id TEXT PRIMARY KEY,
    category TEXT NOT NULL,
    rule_key TEXT UNIQUE NOT NULL,
    rule_name TEXT NOT NULL,
    description TEXT,
    policy_threshold TEXT,
    auto_approve INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS employees (
    id TEXT PRIMARY KEY,
    employee_code TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    department TEXT NOT NULL,
    position TEXT NOT NULL,
    leave_balance INTEGER DEFAULT 15,
    manager_id TEXT,
    joining_date DATE
);

CREATE TABLE IF NOT EXISTS leave_requests (
    id TEXT PRIMARY KEY,
    workflow_id TEXT,
    employee_id TEXT NOT NULL,
    leave_type TEXT DEFAULT 'ANNUAL',
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    total_days INTEGER NOT NULL,
    reason TEXT,
    status TEXT DEFAULT 'PENDING',
    FOREIGN KEY (employee_id) REFERENCES employees(id),
    FOREIGN KEY (workflow_id) REFERENCES workflows(id)
);

CREATE TABLE IF NOT EXISTS purchase_requests (
    id TEXT PRIMARY KEY,
    workflow_id TEXT,
    department TEXT NOT NULL,
    item_description TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    unit_price REAL NOT NULL,
    total_amount REAL NOT NULL,
    vendor TEXT,
    budget_code TEXT,
    status TEXT DEFAULT 'PENDING',
    FOREIGN KEY (workflow_id) REFERENCES workflows(id)
);

CREATE TABLE IF NOT EXISTS customer_complaints (
    id TEXT PRIMARY KEY,
    workflow_id TEXT,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    order_id TEXT NOT NULL,
    issue_type TEXT NOT NULL,
    priority TEXT DEFAULT 'HIGH',
    status TEXT DEFAULT 'OPEN',
    resolution_summary TEXT,
    FOREIGN KEY (workflow_id) REFERENCES workflows(id)
);

CREATE TABLE IF NOT EXISTS invoices (
    id TEXT PRIMARY KEY,
    workflow_id TEXT,
    invoice_number TEXT UNIQUE NOT NULL,
    vendor_name TEXT NOT NULL,
    invoice_date DATE NOT NULL,
    due_date DATE NOT NULL,
    total_amount REAL NOT NULL,
    line_items TEXT,
    status TEXT DEFAULT 'UNPAID',
    FOREIGN KEY (workflow_id) REFERENCES workflows(id)
);
