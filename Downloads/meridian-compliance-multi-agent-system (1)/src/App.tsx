import React, { useState } from 'react';
import { Navigation, ActiveTab } from './components/Navigation';
import { AgentNetworkView } from './components/AgentNetworkView';
import { ScenarioRunner } from './components/ScenarioRunner';
import { ConsensusWorkbench } from './components/ConsensusWorkbench';
import { EscalationConsole } from './components/EscalationConsole';
import { ObservabilityDashboard } from './components/ObservabilityDashboard';
import { ReviewBoardAudit } from './components/ReviewBoardAudit';
import { CaseStudiesViewer } from './components/CaseStudiesViewer';
import { DocumentationViewer } from './components/DocumentationViewer';
import { ExportModal } from './components/ExportModal';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('topology');
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Navigation & Header */}
      <Navigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenExportModal={() => setIsExportModalOpen(true)}
        activeScenarioCount={20}
        unresolvedEscalationCount={6}
      />

      {/* Main Workspace Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {activeTab === 'topology' && <AgentNetworkView />}
        {activeTab === 'scenarios' && <ScenarioRunner />}
        {activeTab === 'consensus' && <ConsensusWorkbench />}
        {activeTab === 'escalation' && <EscalationConsole />}
        {activeTab === 'observability' && <ObservabilityDashboard />}
        {activeTab === 'review-board' && <ReviewBoardAudit />}
        {activeTab === 'case-studies' && <CaseStudiesViewer />}
        {activeTab === 'docs' && <DocumentationViewer />}
      </main>

      {/* Export Center Modal */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />

      {/* Institutional Footer */}
      <footer className="bg-slate-900 border-t border-slate-800/80 py-4 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-400">Meridian Global Bank RegTech Architecture</span>
            <span>•</span>
            <span>Project 1B Production Specification</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-emerald-400 font-mono">SEC 17a-4(f) WORM Compliant</span>
            <span>•</span>
            <button
              onClick={() => setIsExportModalOpen(true)}
              className="text-blue-400 hover:underline cursor-pointer"
            >
              Export Project .ZIP / .DOC
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
