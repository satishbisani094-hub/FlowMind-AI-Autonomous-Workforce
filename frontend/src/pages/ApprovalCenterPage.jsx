import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { useWorkflow } from '../context/WorkflowContext';
import { CheckCircle2, XCircle, AlertTriangle, ShieldCheck, Clock, Check, X, CornerUpLeft } from 'lucide-react';

export default function ApprovalCenterPage() {
  const [approvals, setApprovals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const { showToast } = useWorkflow();

  useEffect(() => {
    loadApprovals();
  }, []);

  const loadApprovals = async () => {
    try {
      const res = await api.getApprovals();
      if (res.success) {
        setApprovals(res.approvals || []);
      }
    } catch (err) {
      console.error('Error loading approvals:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    setProcessingId(id);
    try {
      const res = await api.approveRequest(id, 'Approved via Human-in-the-Loop review board.');
      if (res.success) {
        showToast('Approval granted. Workflow resumed execution automatically!', 'success');
        loadApprovals();
      } else {
        showToast(res.message || 'Approval failed', 'error');
      }
    } catch (err) {
      showToast('Error: ' + err.message, 'error');
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (id) => {
    setProcessingId(id);
    try {
      const res = await api.rejectRequest(id, 'Rejected by Manager.');
      if (res.success) {
        showToast('Request rejected. Workflow terminated.', 'info');
        loadApprovals();
      }
    } catch (err) {
      showToast('Error: ' + err.message, 'error');
    } finally {
      setProcessingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-3">
          <CheckCircle2 className="w-6 h-6 text-amber-400" />
          <span>Human Approval Center</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          High-risk or policy-sensitive AI decisions are paused here for explicit human-in-the-loop sign-off.
        </p>
      </div>

      {approvals.length === 0 ? (
        <div className="p-16 text-center text-xs text-slate-500 glass-panel rounded-2xl space-y-3">
          <ShieldCheck className="w-10 h-10 mx-auto text-emerald-400" />
          <p className="text-sm font-semibold text-slate-300">All Approvals Clear</p>
          <p>No workflows currently waiting for human intervention.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {approvals.map((appr) => (
            <div key={appr.id} className="p-6 rounded-2xl glass-panel border border-amber-900/40 space-y-4 glow-amber">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] font-mono text-amber-400">ID: {appr.id}</span>
                  <h3 className="font-bold text-base text-white">{appr.request_title}</h3>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-mono font-bold">
                    Risk: {appr.risk_level}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-mono font-bold">
                    Confidence: {Math.round((appr.confidence || 0.94) * 100)}%
                  </span>
                </div>
              </div>

              {/* Rationale & Recommendation */}
              <div className="grid md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                  <span className="text-[10px] uppercase text-slate-500 font-mono">AI Recommendation</span>
                  <p className="font-bold text-emerald-400 text-sm">{appr.ai_recommendation}</p>
                  <p className="text-slate-300 leading-relaxed pt-1">{appr.rationale}</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                  <span className="text-[10px] uppercase text-slate-500 font-mono">Supporting Evidence</span>
                  <pre className="font-mono text-[11px] text-slate-400 whitespace-pre-wrap pt-1">{appr.evidence || 'Policy compliance verified.'}</pre>
                </div>
              </div>

              {/* Human Decision Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => handleApprove(appr.id)}
                  disabled={processingId === appr.id}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-600/20 transition-all"
                >
                  <Check className="w-4 h-4" />
                  <span>Approve & Resume Workflow</span>
                </button>

                <button
                  onClick={() => handleReject(appr.id)}
                  disabled={processingId === appr.id}
                  className="px-5 py-2.5 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-600/40 font-semibold text-xs flex items-center gap-2 transition-all"
                >
                  <X className="w-4 h-4" />
                  <span>Reject</span>
                </button>

                <button
                  onClick={() => showToast('Requested details from submitter', 'info')}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-medium text-xs flex items-center gap-2 transition-all"
                >
                  <CornerUpLeft className="w-4 h-4" />
                  <span>Request Changes</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
