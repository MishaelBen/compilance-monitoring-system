import React from 'react';
import { 
  ShieldCheck, 
  Activity, 
  Cpu, 
  PlayCircle, 
  GitMerge, 
  AlertTriangle, 
  FileText, 
  Download, 
  Award, 
  BookOpen, 
  Search
} from 'lucide-react';

export type ActiveTab = 
  | 'topology' 
  | 'scenarios' 
  | 'consensus' 
  | 'escalation' 
  | 'observability' 
  | 'review-board' 
  | 'case-studies' 
  | 'docs';

interface NavigationProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenExportModal: () => void;
  activeScenarioCount: number;
  unresolvedEscalationCount: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  setActiveTab,
  onOpenExportModal,
  activeScenarioCount,
  unresolvedEscalationCount
}) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Identity */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-md shadow-blue-500/20 border border-blue-400/30">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-base tracking-tight text-slate-100">MERIDIAN GLOBAL BANK</span>
                <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">Tier-2 RegTech</span>
              </div>
              <p className="text-xs text-slate-400">Multi-Agent Autonomous Compliance System (Project 1B)</p>
            </div>
          </div>

          {/* System Telemetry Pill */}
          <div className="hidden lg:flex items-center gap-4 bg-slate-950/60 border border-slate-800 px-3 py-1.5 rounded-full text-xs">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-emerald-400 font-mono font-medium">4 AGENTS ONLINE</span>
            </div>
            <div className="h-3 w-px bg-slate-700"></div>
            <div className="text-slate-400">
              Flow: <span className="text-slate-200 font-mono font-semibold">2.4M TX / 850k Comms</span>
            </div>
            <div className="h-3 w-px bg-slate-700"></div>
            <div className="text-slate-400">
              Regulators: <span className="text-slate-200 font-mono font-semibold">23 Global</span>
            </div>
          </div>

          {/* Quick Action Export Buttons */}
          <div className="flex items-center gap-2">
            <button
              id="nav-export-btn"
              onClick={onOpenExportModal}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs shadow-md shadow-blue-600/30 transition-all border border-blue-400/40 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Project & DOC</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex space-x-1 overflow-x-auto py-2 border-t border-slate-800/80 no-scrollbar text-xs font-medium">
          <button
            id="tab-topology"
            onClick={() => setActiveTab('topology')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all whitespace-nowrap ${
              activeTab === 'topology'
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>Agent Topology & C4</span>
          </button>

          <button
            id="tab-scenarios"
            onClick={() => setActiveTab('scenarios')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all whitespace-nowrap ${
              activeTab === 'scenarios'
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <PlayCircle className="w-3.5 h-3.5" />
            <span>20-Scenario Challenge</span>
            <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] bg-blue-900/60 text-blue-300 font-mono">20</span>
          </button>

          <button
            id="tab-consensus"
            onClick={() => setActiveTab('consensus')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all whitespace-nowrap ${
              activeTab === 'consensus'
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <GitMerge className="w-3.5 h-3.5" />
            <span>Dempster-Shafer & Bayesian Math</span>
          </button>

          <button
            id="tab-escalation"
            onClick={() => setActiveTab('escalation')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all whitespace-nowrap ${
              activeTab === 'escalation'
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>HITL Escalation Console</span>
            {unresolvedEscalationCount > 0 && (
              <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] bg-rose-900/80 text-rose-200 font-mono font-bold animate-pulse">
                {unresolvedEscalationCount}
              </span>
            )}
          </button>

          <button
            id="tab-observability"
            onClick={() => setActiveTab('observability')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all whitespace-nowrap ${
              activeTab === 'observability'
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>3-Panel Observability & Audit Log</span>
          </button>

          <button
            id="tab-review-board"
            onClick={() => setActiveTab('review-board')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all whitespace-nowrap ${
              activeTab === 'review-board'
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>Review Board & Badges</span>
          </button>

          <button
            id="tab-case-studies"
            onClick={() => setActiveTab('case-studies')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all whitespace-nowrap ${
              activeTab === 'case-studies'
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Case Studies & India Context</span>
          </button>

          <button
            id="tab-docs"
            onClick={() => setActiveTab('docs')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all whitespace-nowrap ${
              activeTab === 'docs'
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Specification Specs (D1–D7)</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
