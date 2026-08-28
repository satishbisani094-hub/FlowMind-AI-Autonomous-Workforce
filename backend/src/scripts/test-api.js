const axios = require('axios');

const API_URL = 'http://localhost:5001/api';

async function testBackend() {
  console.log('--- Starting FlowMind AI Backend API Test ---');

  try {
    // 1. Health check
    console.log('1. Testing Root Health Check...');
    const health = await axios.get('http://localhost:5001/');
    console.log('✅ Health check passed:', health.data.status);

    // 2. Login as Admin
    console.log('2. Testing Login Endpoint...');
    const loginRes = await axios.post(`${API_URL}/auth/login`, {
      email: 'admin@flowmind.ai',
      password: 'password123'
    });
    const token = loginRes.data.token;
    console.log('✅ Login successful! Token received.');

    const authHeaders = { headers: { Authorization: `Bearer ${token}` } };

    // 3. List Agents
    console.log('3. Testing Agents List...');
    const agentsRes = await axios.get(`${API_URL}/agents`, authHeaders);
    console.log(`✅ Retrieved ${agentsRes.data.count} AI agents.`);

    // 4. Create Workflow
    console.log('4. Testing Workflow Creation & Execution...');
    const wfRes = await axios.post(
      `${API_URL}/workflows`,
      {
        title: 'API Test: Leave Request John Doe',
        requestText: 'Process John Doe 4-day leave request',
        templateType: 'LEAVE_REQUEST',
        runImmediately: true
      },
      authHeaders
    );
    console.log('✅ Workflow created ID:', wfRes.data.workflow.id);

    // 5. Check Dashboard Analytics
    console.log('5. Testing Analytics Dashboard...');
    const analyticsRes = await axios.get(`${API_URL}/analytics/dashboard`, authHeaders);
    console.log('✅ Dashboard Analytics KPIs:', analyticsRes.data.kpis);

    console.log('🎉 ALL BACKEND API TESTS PASSED SUCCESSFULLY!');
  } catch (err) {
    console.error('❌ API Test Failed:', err.response?.data || err.message);
  }
}

testBackend();
