const API_BASE_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');

const getHeaders = () => {
  const token = localStorage.getItem('flowmind_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
};

const parseResponse = async (res) => {
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch (e) {
    console.error('Non-JSON API Response:', text);
    return {
      success: false,
      message: res.ok ? text : `Server Error (${res.status}): ${text.substring(0, 100)}`
    };
  }
};

export const api = {
  // Auth
  login: async (email, password) => {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return parseResponse(res);
  },
  register: async (email, password, fullName, role) => {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, fullName, role })
    });
    return parseResponse(res);
  },
  getMe: async () => {
    const res = await fetch(`${API_BASE_URL}/auth/me`, { headers: getHeaders() });
    return parseResponse(res);
  },

  // Workflows
  getWorkflows: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE_URL}/workflows?${query}`, { headers: getHeaders() });
    return parseResponse(res);
  },
  getWorkflowById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/workflows/${id}`, { headers: getHeaders() });
    return parseResponse(res);
  },
  createWorkflow: async (payload) => {
    const res = await fetch(`${API_BASE_URL}/workflows`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(payload)
    });
    return parseResponse(res);
  },
  runWorkflow: async (id, simulateFailure = false) => {
    const res = await fetch(`${API_BASE_URL}/workflows/${id}/run`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ simulateFailure })
    });
    return parseResponse(res);
  },
  cancelWorkflow: async (id) => {
    const res = await fetch(`${API_BASE_URL}/workflows/${id}/cancel`, {
      method: 'POST',
      headers: getHeaders()
    });
    return parseResponse(res);
  },

  // Agents
  getAgents: async () => {
    const res = await fetch(`${API_BASE_URL}/agents`, { headers: getHeaders() });
    return parseResponse(res);
  },
  getAgentById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/agents/${id}`, { headers: getHeaders() });
    return parseResponse(res);
  },

  // Approvals
  getApprovals: async () => {
    const res = await fetch(`${API_BASE_URL}/approvals`, { headers: getHeaders() });
    return parseResponse(res);
  },
  approveRequest: async (id, notes) => {
    const res = await fetch(`${API_BASE_URL}/approvals/${id}/approve`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ notes })
    });
    return parseResponse(res);
  },
  rejectRequest: async (id, notes) => {
    const res = await fetch(`${API_BASE_URL}/approvals/${id}/reject`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ notes })
    });
    return parseResponse(res);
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
    return parseResponse(res);
  },

  // Analytics & Audit Logs
  getDashboardAnalytics: async () => {
    const res = await fetch(`${API_BASE_URL}/analytics/dashboard`, { headers: getHeaders() });
    return parseResponse(res);
  },
  getAuditLogs: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE_URL}/audit-logs?${query}`, { headers: getHeaders() });
    return parseResponse(res);
  }
};
