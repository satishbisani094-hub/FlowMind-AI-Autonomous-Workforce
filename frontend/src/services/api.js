const API_BASE_URL = '/api';

const getHeaders = () => {
  const token = localStorage.getItem('flowmind_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
};

export const api = {
  // Auth
  login: async (email, password) => {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return res.json();
  },
  register: async (email, password, fullName, role) => {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, fullName, role })
    });
    return res.json();
  },
  getMe: async () => {
    const res = await fetch(`${API_BASE_URL}/auth/me`, { headers: getHeaders() });
    return res.json();
  },

  // Workflows
  getWorkflows: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE_URL}/workflows?${query}`, { headers: getHeaders() });
    return res.json();
  },
  getWorkflowById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/workflows/${id}`, { headers: getHeaders() });
    return res.json();
  },
  createWorkflow: async (payload) => {
    const res = await fetch(`${API_BASE_URL}/workflows`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(payload)
    });
    return res.json();
  },
  runWorkflow: async (id, simulateFailure = false) => {
    const res = await fetch(`${API_BASE_URL}/workflows/${id}/run`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ simulateFailure })
    });
    return res.json();
  },
  cancelWorkflow: async (id) => {
    const res = await fetch(`${API_BASE_URL}/workflows/${id}/cancel`, {
      method: 'POST',
      headers: getHeaders()
    });
    return res.json();
  },

  // Agents
  getAgents: async () => {
    const res = await fetch(`${API_BASE_URL}/agents`, { headers: getHeaders() });
    return res.json();
  },
  getAgentById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/agents/${id}`, { headers: getHeaders() });
    return res.json();
  },

  // Approvals
  getApprovals: async () => {
    const res = await fetch(`${API_BASE_URL}/approvals`, { headers: getHeaders() });
    return res.json();
  },
  approveRequest: async (id, notes) => {
    const res = await fetch(`${API_BASE_URL}/approvals/${id}/approve`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ notes })
    });
    return res.json();
  },
  rejectRequest: async (id, notes) => {
    const res = await fetch(`${API_BASE_URL}/approvals/${id}/reject`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ notes })
    });
    return res.json();
  },

  // Document upload
  uploadDocument: async (file, workflowId) => {
    const token = localStorage.getItem('flowmind_token');
    const formData = new FormData();
    formData.append('document', file);
    if (workflowId) formData.append('workflowId', workflowId);

    const res = await fetch(`${API_BASE_URL}/documents/upload`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData
    });
    return res.json();
  },

  // Analytics & Audit Logs
  getDashboardAnalytics: async () => {
    const res = await fetch(`${API_BASE_URL}/analytics/dashboard`, { headers: getHeaders() });
    return res.json();
  },
  getAuditLogs: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE_URL}/audit-logs?${query}`, { headers: getHeaders() });
    return res.json();
  }
};
