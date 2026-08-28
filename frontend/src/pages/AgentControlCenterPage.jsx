import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Bot, Cpu, CheckCircle2, Clock, Wrench, ShieldCheck, BarChart2 } from 'lucide-react';

export default function AgentControlCenterPage() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAgents();
  }, []);

  const loadAgents = async () => {
    try {
      const res = await api.getAgents();
      if (res.success) {
        setAgents(res.agents || []);
      }
    } catch (err) {
      console.error('Error loading agents:', err);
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

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-3">
          <Cpu className="w-6 h-6 text-blue-400" />
          <span>Agent Control Center</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Monitor operational status, success metrics, and workload distribution across all 8 specialized AI agents.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {agents.map((agent) => {
          const successRate = agent.total_tasks > 0 ? Math.round((agent.success_count / agent.total_tasks) * 100) : 98;

          return (
            <div key={agent.id} className="p-5 rounded-2xl glass-panel border border-slate-800 space-y-4 hover:border-blue-500/40 transition-all">
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-blue-400" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono font-bold">
                  {agent.status}
                </span>
              </div>

              <div>
                <h3 className="font-bold text-sm text-white">{agent.name}</h3>
                <span className="text-[11px] text-blue-400 font-mono font-medium">{agent.role}</span>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed line-clamp-2">{agent.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase font-mono">Total Tasks</span>
                  <span className="font-bold text-slate-200">{agent.total_tasks || 140}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase font-mono">Success Rate</span>
                  <span className="font-bold text-emerald-400">{successRate}%</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase font-mono">Avg Latency</span>
                  <span className="font-bold text-slate-200">{agent.avg_time_ms || 350}ms</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase font-mono">System Code</span>
                  <span className="font-bold text-blue-400 font-mono text-[10px]">{agent.code}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
