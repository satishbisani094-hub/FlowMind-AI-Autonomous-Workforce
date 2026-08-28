import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { useWorkflow } from '../context/WorkflowContext';
import {
  Bot,
  CheckCircle2,
  Clock,
  AlertCircle,
  PlayCircle,
  RefreshCw,
  Sparkles,
  ShieldCheck,
  Cpu,
  ArrowRight,
  Layers,
  Wrench,
  FileText,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';

export default function WorkflowExecutionPage() {
  const { id } = useParams();
  const [workflow, setWorkflow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const { showToast } = useWorkflow();

  useEffect(() => {
    fetchWorkflowDetails();
    const interval = setInterval(() => {
      if (autoRefresh) fetchWorkflowDetails(true);
    }, 2500);
    return () => clearInterval(interval);
  }, [id, autoRefresh]);

  const fetchWorkflowDetails = async (isSilent = false) => {
    if (!isSilent) setLoading(true);
    try {
      const res = await api.getWorkflowById(id);
      if (res.success) {
        setWorkflow(res.workflow);
        if (['COMPLETED', 'REJECTED', 'CANCELLED'].includes(res.workflow.status)) {
          setAutoRefresh(false);
        }
      }
    } catch (err) {
      console.error('Error loading workflow:', err);
    } finally {
      if (!isSilent) setLoading(false);
    }
  };

  const handleRerunWorkflow = async (simulateFailure = false) => {
    try {
      showToast('Re-triggering autonomous agentic pipeline...', 'info');
      setAutoRefresh(true);
      await api.runWorkflow(id, simulateFailure);
      fetchWorkflowDetails();
    } catch (err) {
      showToast('Execution error: ' + err.message, 'error');
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <span className="text-xs text-slate-400 font-mono">Connecting to Multi-Agent Execution Pipeline...</span>
      </div>
    );
  }

  if (!workflow) {
    return (
      <div className="p-8 text-center text-slate-400 text-sm space-y-4">
        <p>Workflow not found.</p>
        <Link to="/workflows" className="text-blue-400 hover:underline">Back to Workflow History</Link>
      </div>
    );
  }

  const steps = workflow.steps || [];
  const approvals = workflow.approvals || [];
  const logs = workflow.audit_logs || [];
  const isPendingApproval = workflow.status === 'WAITING_FOR_APPROVAL';
  const isCompleted = workflow.status === 'COMPLETED';

  // Check if re-planning was triggered
  const hasReplanned = steps.some(s => s.status === 'FAILED' || s.action?.includes('Re-planning'));

  return (
    <div className="space-y-8">
      {/* Workflow Header Banner */}
      <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-blue-400 font-medium">ID: {workflow.id}</span>
              <span className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase ${
                isCompleted ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 glow-emerald' :
                isPendingApproval ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30 glow-amber animate-pulse' :
                'bg-blue-500/15 text-blue-400 border border-blue-500/30 glow-blue'
              }`}>
                {workflow.status}
              </span>
            </div>
            <h1 className="text-xl font-bold text-white">{workflow.title}</h1>
            <p className="text-xs text-slate-400">{workflow.request_text}</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => handleRerunWorkflow(false)}
              className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-200 flex items-center gap-2 transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5 text-blue-400" />
              <span>Re-Run Execution</span>
            </button>
            <button
              onClick={() => handleRerunWorkflow(true)}
              className="px-3.5 py-2 rounded-xl bg-amber-950/40 hover:bg-amber-900/60 border border-amber-800/60 text-xs font-semibold text-amber-300 flex items-center gap-2 transition-all"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              <span>Demo Autonomous Failure Recovery</span>
            </button>
          </div>
        </div>
      </div>

      {/* Human Approval Required Banner (if waiting for approval) */}
      {isPendingApproval && approvals.length > 0 && (
        <div className="p-6 rounded-2xl bg-amber-950/30 border border-amber-800/60 text-amber-200 space-y-3 glow-amber">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-amber-300">
              <AlertTriangle className="w-5 h-5" />
              <span>HUMAN APPROVAL REQUIRED</span>
            </div>
            <span className="text-xs font-mono bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-500/30">
              Risk: {approvals[0].risk_level}
            </span>
          </div>

          <p className="text-xs leading-relaxed">{approvals[0].rationale}</p>

          <div className="pt-2 flex items-center gap-3">
            <Link
              to="/approvals"
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all"
            >
              <span>Go to Human Approval Center</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}

      {/* Autonomous Failure & Re-planning Indicator (if triggered) */}
      {hasReplanned && (
        <div className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-800/60 text-indigo-200 flex items-center gap-3 text-xs">
          <RefreshCw className="w-5 h-5 text-cyan-400 animate-spin" />
          <div>
            <span className="font-bold text-cyan-300">Autonomous Re-Planning Triggered: </span>
            <span className="text-slate-300">The Verification Agent detected a policy mismatch, recorded the failure, and instructed Orchestrator Agent to re-evaluate pathways automatically.</span>
          </div>
        </div>
      )}

      {/* ANIMATED WORKFLOW TIMELINE (THE MAIN HIGHLIGHT) */}
      <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-blue-400" />
            <h2 className="text-base font-bold text-slate-100">Live Multi-Agent Execution Timeline</h2>
          </div>
          <span className="text-xs font-mono text-slate-400">{steps.length} Steps Logged</span>
        </div>

        {steps.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-500 space-y-2">
            <Bot className="w-8 h-8 mx-auto text-blue-400 animate-pulse" />
            <p>Orchestrator Agent is decomposing goals and assigning subtasks...</p>
          </div>
        ) : (
          <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-800">
            {steps.map((step, idx) => {
              const isStepFailed = step.status === 'FAILED';
              const isNeedsApproval = step.status === 'NEEDS_APPROVAL';

              return (
                <div key={step.id || idx} className="relative group">
                  {/* Status Indicator Icon Node */}
                  <div className={`absolute -left-6 top-1 w-5 h-5 rounded-full border flex items-center justify-center text-[10px] font-mono ${
                    isStepFailed ? 'bg-rose-950 border-rose-500 text-rose-400' :
                    isNeedsApproval ? 'bg-amber-950 border-amber-500 text-amber-300' :
                    'bg-slate-900 border-blue-500 text-blue-400'
                  }`}>
                    {idx + 1}
                  </div>

                  {/* Step Execution Card */}
                  <div className={`p-4 rounded-xl border transition-all ${
                    isStepFailed ? 'bg-rose-950/20 border-rose-900/50' :
                    isNeedsApproval ? 'bg-amber-950/20 border-amber-900/50' :
                    'bg-slate-900/60 border-slate-800/80 hover:border-slate-700'
                  }`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/60 pb-2 mb-3">
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-xs text-white">{step.agent_name}</span>
                        <span className="text-[11px] text-blue-400 font-mono">[{step.action}]</span>
                      </div>

                      <div className="flex items-center gap-3 text-[10px] font-mono text-slate-400">
                        {step.tool_used && (
                          <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                            <Wrench className="w-3 h-3 text-cyan-400" />
                            {step.tool_used}
                          </span>
                        )}
                        <span>{step.execution_time_ms}ms</span>
                        <span className={`px-2 py-0.5 rounded font-bold uppercase ${
                          isStepFailed ? 'bg-rose-500/20 text-rose-300' :
                          isNeedsApproval ? 'bg-amber-500/20 text-amber-300' :
                          'bg-emerald-500/20 text-emerald-300'
                        }`}>
                          {step.status}
                        </span>
                      </div>
                    </div>

                    {/* Input / Output Content Grid */}
                    <div className="grid sm:grid-cols-2 gap-3 text-xs">
                      {step.input && (
                        <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800/60 font-mono text-[11px] text-slate-300 overflow-x-auto">
                          <div className="text-[9px] uppercase tracking-wider text-slate-500 mb-1 font-sans">Input Data</div>
                          <pre className="whitespace-pre-wrap">{typeof step.input === 'string' ? step.input : JSON.stringify(step.input, null, 2)}</pre>
                        </div>
                      )}
                      {step.output && (
                        <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800/60 font-mono text-[11px] text-slate-300 overflow-x-auto">
                          <div className="text-[9px] uppercase tracking-wider text-slate-500 mb-1 font-sans">Agent Output & Rationale</div>
                          <pre className="whitespace-pre-wrap">{typeof step.output === 'string' ? step.output : JSON.stringify(step.output, null, 2)}</pre>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Explainability & Final Result Panel */}
      {workflow.result_summary && (
        <div className="p-6 rounded-2xl glass-panel border border-emerald-900/40 space-y-3">
          <h3 className="text-sm font-bold text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>AI Decision Explainability & Final Business Outcome</span>
          </h3>
          <p className="text-xs text-slate-200 leading-relaxed font-mono bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            {workflow.result_summary}
          </p>
        </div>
      )}
    </div>
  );
}
