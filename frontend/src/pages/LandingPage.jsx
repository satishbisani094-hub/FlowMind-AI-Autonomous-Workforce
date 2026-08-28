import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useWorkflow } from '../context/WorkflowContext';
import {
  Bot,
  ArrowRight,
  Sparkles,
  Zap,
  ShieldCheck,
  Cpu,
  Layers,
  CheckCircle2,
  AlertTriangle,
  PlayCircle,
  BarChart2,
  FileSearch,
  MessageSquareText,
  Workflow
} from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();
  const { startDemoWorkflow } = useWorkflow();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500 selection:text-white">
      {/* Header */}
      <header className="fixed top-0 inset-x-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 p-0.5 shadow-lg shadow-blue-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Bot className="w-5 h-5 text-blue-400" />
              </div>
            </div>
            <span className="font-extrabold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-200">
              FlowMind AI
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-slate-400">
            <a href="#problem" className="hover:text-slate-200 transition-colors">Problem</a>
            <a href="#solution" className="hover:text-slate-200 transition-colors">Solution</a>
            <a href="#architecture" className="hover:text-slate-200 transition-colors">Multi-Agent System</a>
            <a href="#use-cases" className="hover:text-slate-200 transition-colors">Use Cases</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="px-4 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-900 border border-slate-800 transition-all"
            >
              Sign In
            </Link>
            <button
              onClick={() => startDemoWorkflow(navigate)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-500/20 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Launch Demo</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-36 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-tr from-blue-600/20 to-indigo-600/20 blur-[120px] rounded-full -z-10 pointer-events-none"></div>

        <div className="max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-mono font-medium">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Agentic AI Platform for Business Operations</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-100 leading-tight">
            Turn Business Requests Into <br className="hidden md:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400">
              Autonomous Actions.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-slate-400 text-base md:text-lg leading-relaxed">
            FlowMind AI uses intelligent specialized agents to plan, execute, verify, self-heal, and optimize complex business workflows with minimal human intervention.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/dashboard"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-xl shadow-blue-500/25 transition-all"
            >
              <span>Start Workflow</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => startDemoWorkflow(navigate)}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-semibold text-sm flex items-center justify-center gap-2 transition-all"
            >
              <PlayCircle className="w-4 h-4 text-cyan-400" />
              <span>View Interactive Demo</span>
            </button>
          </div>
        </div>

        {/* Animated Visual Diagram */}
        <div className="max-w-4xl mx-auto mt-16 p-6 rounded-2xl glass-panel border border-slate-800/80 shadow-2xl relative">
          <div className="text-center text-xs font-mono text-slate-400 mb-6 uppercase tracking-wider">
            Multi-Agent Autonomous Execution Pipeline
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-center text-center">
            <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs">
              <MessageSquareText className="w-5 h-5 text-blue-400 mx-auto mb-1" />
              <div className="font-semibold text-slate-200">User Request</div>
              <div className="text-[10px] text-slate-400">Natural Language</div>
            </div>

            <div className="hidden md:block text-slate-600">→</div>

            <div className="p-3.5 rounded-xl bg-blue-950/60 border border-blue-800/50 text-xs glow-blue">
              <Cpu className="w-5 h-5 text-blue-400 mx-auto mb-1 animate-pulse" />
              <div className="font-semibold text-blue-300">Orchestrator</div>
              <div className="text-[10px] text-blue-400">Planning & Tasks</div>
            </div>

            <div className="hidden md:block text-slate-600">→</div>

            <div className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-800/50 text-xs glow-emerald">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
              <div className="font-semibold text-emerald-300">Verification</div>
              <div className="text-[10px] text-emerald-400">Audited Result</div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution Grid */}
      <section id="problem" className="py-20 px-6 bg-slate-900/40 border-y border-slate-800/60">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Problem */}
          <div className="p-8 rounded-2xl bg-rose-950/10 border border-rose-900/30 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-400 text-xs font-mono">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>The Operational Bottleneck</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-100">Manual, Fragmented Workflows</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Businesses lose thousands of hours coordinating across emails, spreadsheets, and legacy tools. Human review, delayed approvals, duplicate data entry, and unverified execution cause severe delays and operational risk.
            </p>
          </div>

          {/* Solution */}
          <div className="p-8 rounded-2xl bg-emerald-950/10 border border-emerald-900/30 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>The FlowMind Solution</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-100">True Autonomous Agentic AI</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              FlowMind AI breaks complex goals into multi-agent plans, calls backend database tools, evaluates policy thresholds, requests human sign-off only when necessary, and self-heals if errors are detected.
            </p>
          </div>
        </div>
      </section>

      {/* Multi-Agent Architecture */}
      <section id="architecture" className="py-24 px-6">
        <div className="max-w-6xl mx-auto text-center space-y-12">
          <div>
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">Multi-Agent Workforce</span>
            <h2 className="text-3xl font-extrabold text-slate-100 mt-2">8 Specialized AI Agents Working in Sync</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: 'Orchestrator Agent', role: 'Goal Decomposition & Re-Planning', icon: Cpu, color: 'text-blue-400' },
              { name: 'Analysis Agent', role: 'Intent & Entity Extraction', icon: FileSearch, color: 'text-indigo-400' },
              { name: 'Document Agent', role: 'PDF & CSV Parsing', icon: Workflow, color: 'text-cyan-400' },
              { name: 'Decision Agent', role: 'Policy & Risk Evaluation', icon: ShieldCheck, color: 'text-amber-400' },
              { name: 'Task Agent', role: 'DB State Mutation & Lifecycle', icon: Layers, color: 'text-emerald-400' },
              { name: 'Communication Agent', role: 'Notifications & Approval Briefs', icon: MessageSquareText, color: 'text-purple-400' },
              { name: 'Verification Agent', role: 'Output Audit & Compliance', icon: CheckCircle2, color: 'text-rose-400' },
              { name: 'Reporting Agent', role: 'Analytics & KPI Aggregation', icon: BarChart2, color: 'text-teal-400' }
            ].map((agent, idx) => {
              const Icon = agent.icon;
              return (
                <div key={idx} className="p-5 rounded-xl glass-card text-left space-y-2">
                  <Icon className={`w-6 h-6 ${agent.color}`} />
                  <h3 className="font-bold text-sm text-slate-100">{agent.name}</h3>
                  <p className="text-xs text-slate-400">{agent.role}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <footer className="py-12 border-t border-slate-800 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Bot className="w-4 h-4 text-blue-400" />
            <span className="font-semibold text-slate-300">FlowMind AI Platform</span>
          </div>
          <div>Built for Agentic AI & Intelligent Systems Hackathon 2026</div>
        </div>
      </footer>
    </div>
  );
}
