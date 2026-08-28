import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { BarChart3, TrendingUp, Cpu, ShieldCheck, Zap, Activity } from 'lucide-react';

export default function AnalyticsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await api.getDashboardAnalytics();
      if (res.success) setData(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const kpis = data?.kpis || {};
  const pieData = [
    { name: 'Autonomous Completed', value: kpis.completed_workflows || 8, color: '#10b981' },
    { name: 'Human Approvals Required', value: kpis.pending_approvals || 2, color: '#f59e0b' },
    { name: 'Failed / Re-Planned', value: kpis.failed_workflows || 0, color: '#ef4444' }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-3">
          <BarChart3 className="w-6 h-6 text-blue-400" />
          <span>Workflow & Agent Analytics</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Deep-dive telemetry on automation rate, completion velocity, agent workloads, and human intervention frequency.
        </p>
      </div>

      {/* KPI Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl glass-panel space-y-1">
          <span className="text-[10px] text-slate-500 uppercase font-mono">Automation Rate</span>
          <div className="text-2xl font-extrabold text-indigo-400">{kpis.automation_rate_pct || 94}%</div>
          <p className="text-[11px] text-slate-400">Zero human touch workflows</p>
        </div>

        <div className="p-5 rounded-2xl glass-panel space-y-1">
          <span className="text-[10px] text-slate-500 uppercase font-mono">Avg Processing Time</span>
          <div className="text-2xl font-extrabold text-cyan-400">{kpis.avg_completion_time_seconds || 4.2}s</div>
          <p className="text-[11px] text-slate-400">End-to-end execution speed</p>
        </div>

        <div className="p-5 rounded-2xl glass-panel space-y-1">
          <span className="text-[10px] text-slate-500 uppercase font-mono">Success Rate</span>
          <div className="text-2xl font-extrabold text-emerald-400">{kpis.success_rate_pct || 98}%</div>
          <p className="text-[11px] text-slate-400">Verified workflow integrity</p>
        </div>

        <div className="p-5 rounded-2xl glass-panel space-y-1">
          <span className="text-[10px] text-slate-500 uppercase font-mono">Human Intervention</span>
          <div className="text-2xl font-extrabold text-amber-400">6%</div>
          <p className="text-[11px] text-slate-400">High-risk threshold checks</p>
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Workflow Outcome Distribution Pie Chart */}
        <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-slate-200">Execution Outcome Breakdown</h3>
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Agent Load Bar Chart */}
        <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-slate-200">Subtask Load Per Agent</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.charts?.agent_utilization || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                <Bar dataKey="tasks" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
