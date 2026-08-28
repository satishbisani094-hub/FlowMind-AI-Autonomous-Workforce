import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useWorkflow } from '../context/WorkflowContext';
import {
  Sparkles,
  Upload,
  FileText,
  AlertCircle,
  CheckCircle2,
  Calendar,
  Layers,
  ArrowRight,
  Bot,
  Zap
} from 'lucide-react';

export default function WorkflowBuilderPage() {
  const [requestText, setRequestText] = useState('An employee submitted a leave request for 4 days. Check employee leave balance, verify company policy, request manager approval, update balance, and notify employee.');
  const [templateType, setTemplateType] = useState('LEAVE_REQUEST');
  const [priority, setPriority] = useState('MEDIUM');
  const [deadline, setDeadline] = useState('');
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedDoc, setUploadedDoc] = useState(null);
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useWorkflow();

  const templates = [
    {
      id: 'LEAVE_REQUEST',
      title: 'Employee Leave Request',
      prompt: 'John Doe submitted a 4-day leave request. Check leave balance, verify company policy, request manager approval, update balance, and notify employee.',
      icon: '🏖️'
    },
    {
      id: 'PURCHASE_REQUEST',
      title: 'Procurement & Purchase Request',
      prompt: 'Marketing department needs 10 M3 MacBooks ($18,500 total). Verify quarterly budget, check vendor pricing, create approval task, and notify procurement.',
      icon: '💻'
    },
    {
      id: 'COMPLAINT',
      title: 'Customer Complaint Resolution',
      prompt: 'Customer reports order #ORD-9982 missing past delivery window. Trace logistics, verify shipping status, issue replacement order, and send apology voucher.',
      icon: '📦'
    },
    {
      id: 'INVOICE',
      title: 'Invoice Processing',
      prompt: 'Read invoice document INV-2026-904 from Acme Hardware Solutions for $18,500. Extract details, check duplicate invoice registry, and schedule accounts payable.',
      icon: '🧾'
    },
    {
      id: 'ONBOARDING',
      title: 'Employee Onboarding',
      prompt: 'Create onboarding checklist for new hire Sarah Connor in Engineering. Assign IT hardware setup task, issue welcome email, and generate HR report.',
      icon: '🚀'
    }
  ];

  const handleSelectTemplate = (tpl) => {
    setTemplateType(tpl.id);
    setRequestText(tpl.prompt);
  };

  const handleFileUpload = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    if (selectedFile.size > 5 * 1024 * 1024) {
      showToast('File size exceeds maximum 5MB limit.', 'error');
      return;
    }

    setFile(selectedFile);
    setIsUploading(true);

    try {
      const res = await api.uploadDocument(selectedFile);
      if (res.success) {
        setUploadedDoc(res.document);
        showToast('Document parsed & key fields extracted by AI!', 'success');
      } else {
        showToast(res.message || 'Upload failed', 'error');
      }
    } catch (err) {
      showToast('Upload error: ' + err.message, 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!requestText.trim()) return;

    setLoading(true);

    try {
      const res = await api.createWorkflow({
        title: `${templateType} - ${requestText.substring(0, 30)}...`,
        requestText,
        templateType,
        priority,
        deadline: deadline || null,
        runImmediately: true,
        simulateFailure
      });

      if (res.success && res.workflow) {
        showToast('Autonomous Workflow Initiated!', 'success');
        navigate(`/workflows/${res.workflow.id}`);
      } else {
        showToast(res.message || 'Failed to create workflow', 'error');
      }
    } catch (err) {
      showToast('Error: ' + err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-3">
          <Bot className="w-6 h-6 text-blue-400" />
          <span>AI Workflow Builder</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Submit an operational request in plain English. The AI Orchestrator will plan, delegate, execute, and verify the multi-agent execution pipeline.
        </p>
      </div>

      {/* Workflow Template Selector Cards */}
      <div className="space-y-3">
        <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
          Select Workflow Template
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {templates.map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              onClick={() => handleSelectTemplate(tpl)}
              className={`p-3.5 rounded-xl border text-left space-y-1.5 transition-all ${
                templateType === tpl.id
                  ? 'bg-blue-600/15 border-blue-500 text-white shadow-lg shadow-blue-500/10'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <div className="text-xl">{tpl.icon}</div>
              <div className="font-semibold text-xs text-slate-200 leading-tight">{tpl.title}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Request Form */}
      <form onSubmit={handleSubmit} className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-6">
        {/* Prompt Input */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
            <span>Natural Language Business Request</span>
            <span className="text-[10px] text-blue-400 font-mono">Agentic AI Prompt</span>
          </label>
          <textarea
            rows={4}
            value={requestText}
            onChange={(e) => setRequestText(e.target.value)}
            required
            placeholder="Describe the business goal, e.g., 'Process John's 4-day leave request...'"
            className="w-full p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
          ></textarea>
        </div>

        {/* Supporting Document Uploader */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300">Supporting Document (Optional)</label>
          <div className="border-2 border-dashed border-slate-800 hover:border-slate-700 rounded-xl p-4 text-center cursor-pointer transition-colors bg-slate-900/30">
            <input
              type="file"
              accept=".pdf,.docx,.txt,.csv"
              onChange={handleFileUpload}
              className="hidden"
              id="doc-upload"
            />
            <label htmlFor="doc-upload" className="cursor-pointer flex flex-col items-center gap-2">
              <Upload className="w-5 h-5 text-blue-400" />
              <span className="text-xs text-slate-300 font-medium">
                {file ? file.name : 'Click to upload PDF, DOCX, TXT, or CSV (Max 5MB)'}
              </span>
              {isUploading && <span className="text-[10px] text-cyan-400 animate-pulse font-mono">Extracting AI Fields...</span>}
            </label>
          </div>

          {uploadedDoc && (
            <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-900/40 text-xs text-emerald-300 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Extracted metadata from {uploadedDoc.original_name}</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400">PROCESSED</span>
            </div>
          )}
        </div>

        {/* Priority, Deadline, and Failure Simulation Settings */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block text-slate-400 mb-1.5 font-medium">Priority Level</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 focus:outline-none focus:border-blue-500"
            >
              <option value="LOW">LOW</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HIGH">HIGH</option>
              <option value="URGENT">URGENT</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-400 mb-1.5 font-medium">Target Deadline</label>
            <input
              type="datetime-local"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Hackathon Visual Demo Mode Toggle */}
          <div className="flex flex-col justify-end">
            <label className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={simulateFailure}
                onChange={(e) => setSimulateFailure(e.target.checked)}
                className="rounded border-slate-700 bg-slate-900 text-blue-600"
              />
              <span className="text-[11px] text-amber-300 font-medium">Simulate Verification Discrepancy (Show Re-Planning)</span>
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm flex items-center justify-center gap-3 shadow-xl shadow-blue-500/25 transition-all"
        >
          <Sparkles className="w-5 h-5 text-cyan-300" />
          <span>{loading ? 'Initializing Agentic Engine...' : 'Run with AI'}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}
