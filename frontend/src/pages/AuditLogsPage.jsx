import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { ScrollText, Search, Bot, Cpu, ShieldCheck } from 'lucide-react';

export default function AuditLogsPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    setLoading(true);
    try {
      const res = await api.getAuditLogs({ search: search || undefined });
      if (res.success) {
        setLogs(res.audit_logs || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadLogs();
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-3">
          <ScrollText className="w-6 h-6 text-blue-400" />
          <span>Autonomous Audit Logs</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Immutable event log of every multi-agent decision, database mutation, policy audit, and human sign-off.
        </p>
      </div>

      <form onSubmit={handleSearch} className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter logs by agent or action..."
          className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
        />
      </form>

      <div className="rounded-2xl glass-panel border border-slate-800 p-6 space-y-4">
        {loading ? (
          <div className="p-8 text-center text-xs text-slate-500 font-mono">Loading audit telemetry...</div>
        ) : logs.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-500">No audit logs found.</div>
        ) : (
          <div className="space-y-3">
            {logs.map((log) => (
              <div key={log.id} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-slate-500 shrink-0">
                    {new Date(log.timestamp).toLocaleTimeString()}
                  </span>
                  <span className="font-bold text-blue-400 font-mono shrink-0">{log.agent_name}</span>
                  <span className="text-slate-200 font-medium truncate">{log.action}</span>
                </div>
                {log.details && (
                  <span className="text-[11px] text-slate-400 font-mono truncate max-w-xs">
                    {typeof log.details === 'object' ? JSON.stringify(log.details) : log.details}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
