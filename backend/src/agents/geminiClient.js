const axios = require('axios');
const env = require('../config/env');

async function callGemini(systemPrompt, userPrompt, responseFormat = 'json') {
  if (!env.GEMINI_API_KEY) {
    // Key not set - fall back gracefully
    return null;
  }

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${env.GEMINI_API_KEY}`;
    
    const contents = [
      {
        role: 'user',
        parts: [
          { text: `${systemPrompt}\n\nUser Request: ${userPrompt}\n\nReturn strictly valid JSON.` }
        ]
      }
    ];

    const response = await axios.post(url, { contents }, { headers: { 'Content-Type': 'application/json' } });
    const textOutput = response.data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    
    if (responseFormat === 'json') {
      const cleanJson = textOutput.replace(/```json/g, '').replace(/```/g, '').trim();
      return JSON.parse(cleanJson);
    }
    
    return textOutput;
  } catch (err) {
    console.warn('Gemini API call warning (using fallback logic):', err.message);
    return null;
  }
}

module.exports = {
  callGemini
};
