import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { 
  Terminal, 
  LayoutDashboard, 
  ShieldAlert, 
  Plus, 
  HelpCircle, 
  Search, 
  Bell, 
  X,
  CheckCircle2,
  AlertTriangle,
  Info
} from 'lucide-react';
import { cn } from '../lib/utils';

export type ToastType = 'success' | 'error' | 'info';

export interface OutletContextType {
  showToast: (message: string, type?: ToastType) => void;
}

const navItems = [
  { icon: LayoutDashboard, label: 'Command Center', path: '/' },
  { icon: Terminal, label: 'Agent Logs', path: '/logs' },
  { icon: ShieldAlert, label: 'Risk Analysis', path: '/risk' },
];

export default function Layout() {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [toast, setToast] = useState<{message: string, type: ToastType} | null>(null);

  const showToast = (message: string, type: ToastType = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const closeModal = () => setActiveModal(null);

  const renderModalContent = () => {
    switch (activeModal) {
      case 'deploy':
        return (
          <div className="bg-surface-container-low border border-outline-variant/20 rounded-xl p-6 max-w-md w-full shadow-2xl" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-bold mb-4">Deploy New Agent</h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase text-on-surface-variant mb-1 block">Agent Type</label>
                <select className="w-full bg-surface-container-highest border border-outline-variant/20 rounded p-2 text-sm outline-none focus:border-primary text-on-surface">
                  <option>Data Analyst</option>
                  <option>Risk Critic</option>
                  <option>Marketing AI</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-on-surface-variant mb-1 block">Target Region</label>
                <select className="w-full bg-surface-container-highest border border-outline-variant/20 rounded p-2 text-sm outline-none focus:border-primary text-on-surface">
                  <option>Global</option>
                  <option>US-East</option>
                  <option>EMEA</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button onClick={closeModal} className="px-4 py-2 text-sm font-bold text-on-surface-variant hover:text-on-surface">Cancel</button>
                <button onClick={() => { showToast('Agent deployed successfully', 'success'); closeModal(); }} className="px-4 py-2 text-sm font-bold bg-primary text-on-primary rounded hover:opacity-90">Deploy</button>
              </div>
            </div>
          </div>
        );
      case 'halt':
        return (
          <div className="bg-error/10 border border-error/30 rounded-xl p-6 max-w-md w-full shadow-2xl shadow-error/20" onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-3 mb-4 text-error">
              <ShieldAlert className="w-8 h-8" />
              <h2 className="text-xl font-black uppercase tracking-widest">Emergency Halt</h2>
            </div>
            <p className="text-sm text-on-surface mb-6">Are you sure you want to halt all active agents? This will sever all external connections and immediately pause operations.</p>
            <div className="flex justify-end gap-3">
              <button onClick={closeModal} className="px-4 py-2 text-sm font-bold text-on-surface hover:bg-surface-variant rounded">Cancel</button>
              <button onClick={() => { showToast('Emergency halt initiated. All agents suspended.', 'error'); closeModal(); }} className="px-4 py-2 text-sm font-bold bg-error text-white rounded hover:opacity-90">CONFIRM HALT</button>
            </div>
          </div>
        );
      case 'mission':
        return (
          <div className="bg-surface-container-low border border-outline-variant/20 rounded-xl p-6 max-w-md w-full shadow-2xl" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-bold mb-4">Initialize New Mission</h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase text-on-surface-variant mb-1 block">Mission Designation</label>
                <input type="text" placeholder="e.g. Operation Blackout" className="w-full bg-surface-container-highest border border-outline-variant/20 rounded p-2 text-sm outline-none focus:border-primary text-on-surface" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-on-surface-variant mb-1 block">Primary Objective</label>
                <textarea placeholder="Describe the mission goals..." className="w-full bg-surface-container-highest border border-outline-variant/20 rounded p-2 text-sm outline-none focus:border-primary h-24 resize-none text-on-surface"></textarea>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button onClick={closeModal} className="px-4 py-2 text-sm font-bold text-on-surface-variant hover:text-on-surface">Cancel</button>
                <button onClick={() => { showToast('Mission initialized', 'success'); closeModal(); }} className="px-4 py-2 text-sm font-bold bg-primary text-on-primary rounded hover:opacity-90">Initialize</button>
              </div>
            </div>
          </div>
        );
      case 'support':
        return (
          <div className="bg-surface-container-low border border-outline-variant/20 rounded-xl p-6 max-w-md w-full shadow-2xl" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-bold mb-4">Command Support</h2>
            <p className="text-sm text-on-surface-variant mb-6">Need assistance with the Obsidian Logic interface? Contact the engineering team.</p>
            <div className="space-y-4">
              <button onClick={() => { showToast('Opening documentation...', 'info'); closeModal(); }} className="w-full py-3 bg-surface-container-highest rounded-lg text-sm font-bold hover:bg-surface-variant transition-colors">View Documentation</button>
              <button onClick={() => { showToast('Support ticket created', 'success'); closeModal(); }} className="w-full py-3 bg-surface-container-highest rounded-lg text-sm font-bold hover:bg-surface-variant transition-colors">Open Support Ticket</button>
            </div>
            <div className="flex justify-end mt-6">
              <button onClick={closeModal} className="px-4 py-2 text-sm font-bold text-on-surface-variant hover:text-on-surface">Close</button>
            </div>
          </div>
        );
      case 'notifications':
        return (
          <div className="bg-surface-container-low border border-outline-variant/20 rounded-xl p-0 max-w-sm w-full shadow-2xl absolute top-20 right-8 overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="p-4 border-b border-outline-variant/10 bg-surface-container-high flex justify-between items-center">
              <h2 className="text-sm font-bold uppercase tracking-widest">Notifications</h2>
              <button onClick={closeModal} className="text-on-surface-variant hover:text-on-surface"><X className="w-4 h-4" /></button>
            </div>
            <div className="divide-y divide-outline-variant/10 max-h-96 overflow-y-auto custom-scrollbar">
              <div className="p-4 hover:bg-surface-variant/30 transition-colors">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-error"></span>
                  <span className="text-xs font-bold text-error">Critical Alert</span>
                </div>
                <p className="text-sm text-on-surface">Latency spike detected in EU-West-1.</p>
                <p className="text-[10px] text-on-surface-variant mt-1">2 mins ago</p>
              </div>
              <div className="p-4 hover:bg-surface-variant/30 transition-colors">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-tertiary"></span>
                  <span className="text-xs font-bold text-tertiary">Agent Update</span>
                </div>
                <p className="text-sm text-on-surface">Marketing AI completed campaign synthesis.</p>
                <p className="text-[10px] text-on-surface-variant mt-1">15 mins ago</p>
              </div>
              <div className="p-4 hover:bg-surface-variant/30 transition-colors">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-primary"></span>
                  <span className="text-xs font-bold text-primary">System</span>
                </div>
                <p className="text-sm text-on-surface">Daily backup completed successfully.</p>
                <p className="text-[10px] text-on-surface-variant mt-1">1 hour ago</p>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-surface text-on-surface">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col h-full py-6 px-4 gap-4 bg-[#131313] w-64 shrink-0 border-r border-outline-variant/15 z-40">
        <div className="px-2 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <Terminal className="text-surface w-5 h-5" />
            </div>
            <div>
              <h1 className="text-[#e7e5e4] font-black tracking-tight text-xl leading-none">Obsidian Logic</h1>
              <p className="text-on-surface-variant text-[10px] tracking-widest uppercase mt-1">AI War Room</p>
            </div>
          </div>
        </div>

        <nav className="flex flex-col gap-1 flex-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group",
                isActive 
                  ? "text-[#e7e5e4] bg-[#252626] font-semibold border-r-2 border-[#c6c6c7] translate-x-1" 
                  : "text-[#acabaa] hover:text-[#c6c6c7] hover:bg-[#1f2020]"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-sm">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="mt-4 px-2">
          <button onClick={() => setActiveModal('mission')} className="w-full py-2.5 px-4 bg-primary text-on-primary font-bold rounded-lg text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2 active:scale-95">
            <Plus className="w-4 h-4" />
            New Mission
          </button>
        </div>

        <div className="mt-auto flex flex-col gap-1">
          <button onClick={() => setActiveModal('support')} className="flex items-center gap-3 px-3 py-2 text-[#acabaa] hover:text-[#c6c6c7] hover:bg-[#1f2020] transition-all rounded-lg w-full text-left">
            <HelpCircle className="w-5 h-5" />
            <span className="text-sm font-medium">Support</span>
          </button>
          
          <div className="flex items-center mt-4 gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center overflow-hidden border border-outline-variant/30">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAba3nm7hGF0eMlkPkT8KxJJHyrKuQ81Teuzwey66RRUzbvINKEPkC-WAFr-0NDJLQF2iCacrnCEc2gFo_4C38XxbWCJPeO6D9Beh5UWb8MfJj43I4WkRbBtv2mBVXHry0ILRWyWB6RWNq4RS7kYN3FFuxh1AZXyOZCjWGN6G4b_nYUTvX9KDLNYVK4BrZV2sBw6cq01M4MF4MBP2rWyfxhfNI2Dy6B_DJZkUAtReVu-3VjI1p6MeEPBLuMvDcv-xVkcHH8ho8pzgM" alt="Commander" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-on-surface">Commander Vane</span>
              <span className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Level 4 Access</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative grid-bg">
        {/* Top Header */}
        <header className="flex justify-between items-center w-full px-8 h-16 sticky top-0 z-50 bg-[#0e0e0e]/70 backdrop-blur-xl border-b border-outline-variant/15 shadow-2xl shadow-black/50">
          <div className="flex items-center gap-8">
            <span className="text-lg font-black text-[#e7e5e4] tracking-tight">War Room Alpha</span>
            <nav className="hidden md:flex items-center gap-6">
              <NavLink 
                to="/overview" 
                className={({isActive}) => isActive ? "text-sm font-medium text-[#c6c6c7] border-b-2 border-[#c6c6c7] pb-1" : "text-sm font-medium text-[#acabaa] hover:text-[#e7e5e4] transition-colors"}
              >
                Overview
              </NavLink>
              <NavLink 
                to="/" 
                className={({isActive}) => isActive ? "text-sm font-medium text-[#c6c6c7] border-b-2 border-[#c6c6c7] pb-1" : "text-sm font-medium text-[#acabaa] hover:text-[#e7e5e4] transition-colors"}
              >
                Live Feed
              </NavLink>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center bg-surface-container-lowest px-3 py-1.5 rounded-lg border border-outline-variant/10 min-w-[240px]">
              <Search className="text-on-surface-variant w-4 h-4 mr-2" />
              <input type="text" placeholder="Search parameters..." onKeyDown={(e) => { if (e.key === 'Enter') showToast(`Searching for: ${e.currentTarget.value}`); }} className="bg-transparent border-none text-xs focus:ring-0 text-on-surface placeholder:text-on-surface-variant w-full outline-none" />
            </div>

            <div className="flex items-center gap-2">
              <button onClick={() => setActiveModal('notifications')} className="p-2 text-[#acabaa] hover:text-[#699cff] transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-tertiary rounded-full"></span>
              </button>
              <button onClick={() => setActiveModal('support')} className="p-2 text-[#acabaa] hover:text-[#699cff] transition-colors">
                <HelpCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="h-6 w-px bg-outline-variant/30 mx-2"></div>

            <div className="flex items-center gap-3">
              <button onClick={() => setActiveModal('deploy')} className="px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-on-primary-container bg-primary-container rounded hover:bg-surface-variant transition-colors border border-outline-variant/20">
                Deploy Agent
              </button>
              <button onClick={() => setActiveModal('halt')} className="px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-on-error bg-error/10 border border-error/20 rounded hover:bg-error/20 active:opacity-80 transition-all">
                Emergency Halt
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto custom-scrollbar">
          <Outlet context={{ showToast }} />
        </main>
      </div>

      {/* Modals Overlay */}
      {activeModal && (
        <div 
          className={cn(
            "fixed inset-0 z-[100] flex bg-[#000000]/60 backdrop-blur-sm p-4",
            activeModal === 'notifications' ? "items-start justify-end pt-20 pr-8" : "items-center justify-center"
          )}
          onClick={closeModal}
        >
          {renderModalContent()}
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className={`fixed bottom-8 right-8 px-6 py-3 rounded-lg shadow-2xl border flex items-center gap-3 z-[110] animate-in slide-in-from-bottom-5 ${
          toast.type === 'success' ? 'bg-success/10 border-success/30 text-success' :
          toast.type === 'error' ? 'bg-error/10 border-error/30 text-error' :
          'bg-surface-container-high border-outline-variant/30 text-on-surface'
        }`}>
          {toast.type === 'success' && <CheckCircle2 className="w-5 h-5" />}
          {toast.type === 'error' && <AlertTriangle className="w-5 h-5" />}
          {toast.type === 'info' && <Info className="w-5 h-5" />}
          <span className="font-medium text-sm">{toast.message}</span>
        </div>
      )}
    </div>
  );
}
