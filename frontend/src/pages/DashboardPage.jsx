import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useWorkflow } from '../context/WorkflowContext';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import {
  Activity,
  PlayCircle,
  CheckCircle2,
  Clock,
  AlertCircle,
  Cpu,
  ArrowUpRight,
  Sparkles,
  Zap,
  TrendingUp,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { startDemoWorkflow } = useWorkflow();

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const res = await api.getDashboardAnalytics();
      if (res.success) {
        setData(res);
      }
    } catch (err) {
      console.error('Analytics load error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-xs text-slate-400 font-mono">Loading FlowMind AI Telemetry...</span>
        </div>
      </div>
    );
  }

  const kpis = data?.kpis || {};
  const charts = data?.charts || {};
  const recentWfs = data?.recent_workflows || [];
  const pendingApps = data?.pending_approvals || [];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-3">
            <span>Autonomous AI Dashboard</span>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-medium">
              Live Control
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time telemetry on multi-agent execution, decisions, and system performance.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/workflows/new"
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-200 flex items-center gap-2 transition-all"
          >
            <Zap className="w-3.5 h-3.5 text-blue-400" />
            <span>New Workflow</span>
          </Link>
          <button
            onClick={() => startDemoWorkflow(navigate)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-xs font-semibold text-white flex items-center gap-2 shadow-lg shadow-blue-500/20 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            <span>Run Demo Workflow</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {[
          { label: 'Total Workflows', value: kpis.total_workflows, icon: Activity, color: 'text-blue-400' },
          { label: 'Running', value: kpis.running_workflows, icon: PlayCircle, color: 'text-cyan-400' },
          { label: 'Completed', value: kpis.completed_workflows, icon: CheckCircle2, color: 'text-emerald-400' },
          { label: 'Pending Approval', value: kpis.pending_approvals, icon: Clock, color: 'text-amber-400' },
          { label: 'Failed', value: kpis.failed_workflows, icon: AlertCircle, color: 'text-rose-400' },
          { label: 'Avg Time (s)', value: `${kpis.avg_completion_time_seconds}s`, icon: Cpu, color: 'text-purple-400' },
          { label: 'Automation Rate', value: `${kpis.automation_rate_pct}%`, icon: TrendingUp, color: 'text-indigo-400' },
          { label: 'Success Rate', value: `${kpis.success_rate_pct}%`, icon: ShieldCheck, color: 'text-teal-400' }
        ].map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={i} className="p-4 rounded-xl glass-card space-y-1">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[10px] font-medium uppercase tracking-wider">{card.label}</span>
                <Icon className={`w-3.5 h-3.5 ${card.color}`} />
              </div>
              <div className="text-lg font-extrabold text-white">{card.value}</div>
            </div>
          );
        })}
      </div>

      {/* Recharts Section */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Workflow Activity Chart */}
        <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200">Workflow Execution Trends</h3>
            <span className="text-xs font-mono text-slate-500">Last 7 Days</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={charts.daily_activity || []}>
                <defs>
                  <linearGradient id="colorCreated" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="created" stroke="#3b82f6" fillOpacity={1} fill="url(#colorCreated)" name="Created" />
                <Area type="monotone" dataKey="completed" stroke="#10b981" fillOpacity={1} fill="url(#colorCompleted)" name="Completed" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Agent Activity Utilization Bar Chart */}
        <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200">Agent Utilization Load</h3>
            <span className="text-xs font-mono text-slate-500">Subtask Count</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={charts.agent_utilization || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                <Bar dataKey="tasks" fill="#6366f1" radius={[6, 6, 0, 0]} name="Tasks Processed" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Grid: Recent Workflows & Pending Approvals Widget */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Workflows (2 Columns) */}
        <div className="lg:col-span-2 p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200">Recent Autonomous Workflows</h3>
            <Link to="/workflows" className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 font-medium">
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {recentWfs.slice(0, 4).map((wf) => (
              <div key={wf.id} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition-colors flex items-center justify-between gap-4">
                <div className="space-y-1 truncate">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-xs text-slate-200 truncate">{wf.title}</span>
                    <span className={`px-2 py-0.5 text-[9px] font-bold rounded-full uppercase ${
                      wf.status === 'COMPLETED' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                      wf.status === 'WAITING_FOR_APPROVAL' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
                      'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                    }`}>
                      {wf.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 truncate">{wf.request_text}</p>
                </div>
                <Link
                  to={`/workflows/${wf.id}`}
                  className="px-3 py-1.5 rounded-lg bg-blue-600/20 text-blue-300 hover:bg-blue-600 hover:text-white text-xs font-semibold flex items-center gap-1 transition-all shrink-0"
                >
                  <span>Inspect Timeline</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Approvals Widget */}
        <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-400" />
              <span>Pending Approvals</span>
            </h3>
            <Link to="/approvals" className="text-xs text-blue-400 hover:text-blue-300 font-medium">Review Board</Link>
          </div>

          {pendingApps.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500 space-y-2 border border-dashed border-slate-800 rounded-xl">
              <ShieldCheck className="w-6 h-6 mx-auto text-slate-600" />
              <p>No pending human approvals required. System running autonomously.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {pendingApps.map((appr) => (
                <div key={appr.id} className="p-4 rounded-xl bg-amber-950/20 border border-amber-900/40 space-y-2">
                  <div className="font-semibold text-xs text-amber-200">{appr.request_title}</div>
                  <p className="text-[11px] text-slate-400 line-clamp-2">{appr.rationale}</p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] text-amber-400 font-mono">Risk: {appr.risk_level}</span>
                    <Link
                      to="/approvals"
                      className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-[10px] hover:bg-amber-400 transition-colors"
                    >
                      Review & Decide
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
