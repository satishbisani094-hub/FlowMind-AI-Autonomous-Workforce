import React, { createContext, useContext, useState } from 'react';
import { api } from '../services/api';

const WorkflowContext = createContext(null);

export const WorkflowProvider = ({ children }) => {
  const [activeWorkflowId, setActiveWorkflowId] = useState(null);
  const [toast, setToast] = useState(null);
  const [isDemoRunning, setIsDemoRunning] = useState(false);

  const showToast = (message, type = 'info') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const startDemoWorkflow = async (navigate) => {
    setIsDemoRunning(true);
    showToast('Starting Autonomous Agentic Demo Workflow...', 'success');

    try {
      const res = await api.createWorkflow({
        title: 'Demo Workflow: Employee Leave Request (John Doe)',
        requestText: 'An employee submitted a leave request for 4 days. Check leave balance, verify company policy, request manager approval, update balance, and notify employee.',
        templateType: 'LEAVE_REQUEST',
        priority: 'MEDIUM',
        runImmediately: true
      });

      if (res.success && res.workflow) {
        setActiveWorkflowId(res.workflow.id);
        if (navigate) {
          navigate(`/workflows/${res.workflow.id}`);
        }
      }
    } catch (err) {
      showToast('Error launching demo workflow: ' + err.message, 'error');
    } finally {
      setIsDemoRunning(false);
    }
  };

  return (
    <WorkflowContext.Provider value={{
      activeWorkflowId,
      setActiveWorkflowId,
      toast,
      showToast,
      isDemoRunning,
      startDemoWorkflow
    }}>
      {children}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-lg shadow-2xl flex items-center gap-3 border text-sm font-medium animate-bounce transition-all ${
          toast.type === 'error'
            ? 'bg-rose-950/90 text-rose-200 border-rose-800'
            : toast.type === 'success'
            ? 'bg-emerald-950/90 text-emerald-200 border-emerald-800'
            : 'bg-blue-950/90 text-blue-200 border-blue-800'
        }`}>
          <span>{toast.message}</span>
        </div>
      )}
    </WorkflowContext.Provider>
  );
};

export const useWorkflow = () => useContext(WorkflowContext);
