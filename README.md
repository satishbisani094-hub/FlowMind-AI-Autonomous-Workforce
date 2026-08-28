# FlowMind AI – Autonomous Business Workflow & Decision Agent

> **Agentic AI & Intelligent Systems Hackathon Project 2026**
> An autonomous multi-agent business process platform that plans, delegates, executes, verifies, self-heals, and audits enterprise workflows.

---

## 🌟 Key Agentic Features

- 🧠 **Autonomous Planning & Goal Decomposition**: The Orchestrator Agent breaks high-level natural language objectives into ordered multi-agent execution graphs.
- 🤝 **Collaborative 8-Agent Architecture**:
  1. **Orchestrator Agent**: Master planner, task decomposer & autonomous recovery manager.
  2. **Analysis Agent**: NLP entity extractor & intent parser.
  3. **Document Agent**: PDF/CSV/DOCX field extraction & OCR parser.
  4. **Decision Agent**: Policy evaluator, risk scorer (Low/Medium/High), & confidence metric engine.
  5. **Task Agent**: System database state mutator (updates leave balances, issues POs, updates tickets).
  6. **Communication Agent**: Contextual email/Slack message generator & approval brief sender.
  7. **Verification Agent**: Policy auditor & anomaly detector (triggers autonomous re-planning on failure).
  8. **Reporting Agent**: Workflow KPI aggregator & performance analytics summary.
- 🔄 **Autonomous Recovery & Re-Planning**: Visually demonstrates self-healing when verification detects discrepancies, re-evaluating rules without manual code changes.
- 🧑‍⚖️ **Human-in-the-Loop Approval**: Pauses execution at high-risk policy thresholds, showing clear AI recommendations, rationale, evidence, and risk scores, then automatically resumes execution upon human approval.
- 📊 **Real-Time Telemetry & Visual Execution Timeline**: Step-by-step interactive timeline rendering agent inputs, outputs, confidence metrics, tools used, and latency.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Lucide React Icons, Recharts, Framer Motion, Axios.
- **Backend**: Node.js, Express.js, JWT, bcryptjs, Zod, Multer, SQLite / Supabase PostgreSQL.
- **AI Integration**: Backend-only Google Gemini API (`@google/genai` / REST) with zero-friction heuristic fallback engine for bulletproof offline/hackathon demo reliability.

---

## 🚀 Quick Start & Local Setup

### 1. Prerequisites
- Node.js >= 18.x installed.

### 2. Install Dependencies
```bash
# Install root, backend, and frontend dependencies
npm run setup
```

### 3. Environment Setup
Create a `.env` file inside `backend/`:
```env
PORT=5000
NODE_ENV=development
JWT_SECRET=flowmind_ai_super_secret_jwt_key_2026
GEMINI_API_KEY=your_optional_gemini_api_key
```

### 4. Run Backend & Seed Data
```bash
npm run dev:backend
```

### 5. Run Frontend Application
In a second terminal:
```bash
npm run dev:frontend
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🎮 Hackathon Demo Guide

1. Click **"Run Demo Workflow"** on the top header or landing page.
2. Observe the **Orchestrator Agent** decompose the 4-day leave request for John Doe into 6 subtask steps.
3. Watch the **Decision Agent** evaluate company policy (requiring manager sign-off for >3 days) and route to **Human Approval Center**.
4. Click **"Approve & Resume Workflow"**.
5. Observe the **Task Agent** deduct the 4 days from John's leave balance in the database and the **Verification Agent** audit the final state!
