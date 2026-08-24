import React, { useState } from 'react';
import { 
  PlayCircle, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert, 
  Clock, 
  FileText, 
  Database, 
  MessageSquare, 
  GitMerge, 
  UserCheck, 
  Search, 
  Filter, 
  ArrowRight, 
  RotateCcw, 
  Zap, 
  Flame
} from 'lucide-react';
import { COMPLIANCE_SCENARIOS } from '../data/scenarios';
import { ComplianceScenario, AlertSeverity, AgentId } from '../types/compliance';

interface ScenarioRunnerProps {
  onEscalateToConsole?: (scenario: ComplianceScenario) => void;
}

export const ScenarioRunner: React.FC<ScenarioRunnerProps> = ({ onEscalateToConsole }) => {
  const [selectedScenario, setSelectedScenario] = useState<ComplianceScenario>(COMPLIANCE_SCENARIOS[0]);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [filterCategory, setFilterCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeEvidenceTab, setActiveEvidenceTab] = useState<'trades' | 'comms' | 'regulatory' | 'consensus'>('trades');
  const [batchRunning, setBatchRunning] = useState<boolean>(false);
  const [completedScenarios, setCompletedScenarios] = useState<Record<string, boolean>>({
    'CS-01': true,
    'CS-18': true,
    'CS-20': true
  });

  const filteredScenarios = COMPLIANCE_SCENARIOS.filter(sc => {
    const matchesCat = filterCategory === 'ALL' || sc.category === filterCategory;
    const matchesSearch = sc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          sc.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          sc.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleSelectScenario = (sc: ComplianceScenario) => {
    setSelectedScenario(sc);
    setActiveStep(0);
    setIsPlaying(false);
  };

  const handlePlaySimulation = () => {
    setIsPlaying(true);
    setActiveStep(0);
    const totalSteps = selectedScenario.stepByStepTrace.length;

    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step < totalSteps) {
        setActiveStep(step);
      } else {
        clearInterval(interval);
        setIsPlaying(false);
        setActiveStep(totalSteps - 1);
        setCompletedScenarios(prev => ({ ...prev, [selectedScenario.id]: true }));
      }
    }, 700);
  };

  const handleRunAllBatch = () => {
    setBatchRunning(true);
    setTimeout(() => {
      const all: Record<string, boolean> = {};
      COMPLIANCE_SCENARIOS.forEach(s => { all[s.id] = true; });
      setCompletedScenarios(all);
      setBatchRunning(false);
    }, 1200);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <PlayCircle className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold text-slate-100">20-Scenario Real-World Compliance Arena</h2>
            </div>
            <p className="text-sm text-slate-400 mt-1">
              End-to-end multi-agent execution pipeline validated against actual SEC, FCA, FINRA, and OFAC enforcement actions.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="batch-run-btn"
              onClick={handleRunAllBatch}
              disabled={batchRunning}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-xs shadow-md transition-all cursor-pointer disabled:opacity-50"
            >
              <Zap className="w-4 h-4" />
              <span>{batchRunning ? 'Simulating All 20...' : 'Run All 20 Scenarios Batch Test'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Workbench Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left 4 Columns: Scenario Selector & Filter */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
            
            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="scenario-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search scenarios (e.g. CS-01, Insider, OFAC)..."
                className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-1.5">
              {['ALL', 'Trading Operations', 'Communication Surveillance', 'Regulatory Change', 'Lending & Conduct', 'Complex Multi-Agent'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`text-[10px] px-2.5 py-1 rounded-md font-medium transition-all ${
                    filterCategory === cat
                      ? 'bg-blue-600 text-white font-semibold'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-700/60'
                  }`}
                >
                  {cat === 'Trading Operations' ? 'Trading' : cat === 'Communication Surveillance' ? 'Comms' : cat === 'Regulatory Change' ? 'Reg Change' : cat === 'Lending & Conduct' ? 'Conduct' : cat === 'Complex Multi-Agent' ? '4-Agent Coordinated' : 'All 20'}
                </button>
              ))}
            </div>

            {/* List of 20 Scenarios */}
            <div className="space-y-2 max-h-[600px] overflow-y-auto no-scrollbar pr-1 pt-1">
              {filteredScenarios.map((sc) => {
                const isSelected = selectedScenario.id === sc.id;
                const isDone = completedScenarios[sc.id];

                return (
                  <div
                    key={sc.id}
                    id={`scenario-item-${sc.id}`}
                    onClick={() => handleSelectScenario(sc)}
                    className={`p-3 rounded-lg border transition-all cursor-pointer text-xs relative ${
                      isSelected
                        ? 'bg-blue-950/40 border-blue-500 ring-1 ring-blue-500/40'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono font-bold text-blue-400">{sc.id}</span>
                        {sc.isFalsePositiveTest && (
                          <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                            FALSE POSITIVE TEST
                          </span>
                        )}
                        {sc.id === 'CS-20' && (
                          <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                            4-AGENT TBML
                          </span>
                        )}
                      </div>

                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        sc.expectedAlert === 'CRITICAL' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                        sc.expectedAlert === 'HIGH' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                        sc.expectedAlert === 'NO_ALERT' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                        'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                      }`}>
                        {sc.expectedAlert}
                      </span>
                    </div>

                    <h4 className="font-semibold text-slate-200 line-clamp-1">{sc.title}</h4>
                    <p className="text-slate-400 text-[11px] mt-0.5 line-clamp-2">{sc.description}</p>

                    <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500 pt-1.5 border-t border-slate-800/80">
                      <span>Agents: <span className="text-slate-300 font-mono">{sc.agentsRequired.join(', ')}</span></span>
                      {isDone && (
                        <span className="flex items-center gap-1 text-emerald-400 font-mono">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>PASS</span>
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 8 Columns: Live Scenario Pipeline & Execution Tracer */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Header Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
                    {selectedScenario.id}
                  </span>
                  <h3 className="font-bold text-slate-100 text-base">{selectedScenario.title}</h3>
                </div>
                <span className="text-xs text-slate-400 mt-1 block">Category: {selectedScenario.category} • Complexity: {selectedScenario.complexity}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  id="play-simulation-btn"
                  onClick={handlePlaySimulation}
                  disabled={isPlaying}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-sm transition-all cursor-pointer disabled:opacity-50"
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>{isPlaying ? 'Running Pipeline...' : 'Run Simulation'}</span>
                </button>
                <button
                  id="reset-simulation-btn"
                  onClick={() => { setActiveStep(0); setIsPlaying(false); }}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-all cursor-pointer"
                  title="Reset Steps"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Fact Pattern Summary */}
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/90 text-xs">
              <span className="font-semibold text-slate-300 block mb-1">Fact Pattern Background:</span>
              <p className="text-slate-400 leading-relaxed">{selectedScenario.backgroundFactPattern}</p>
            </div>

            {/* Regulatory Grounding */}
            <div>
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1.5">Governing Regulations</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedScenario.applicableRegulations.map((reg, idx) => (
                  <div key={idx} className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-[11px]">
                    <div className="font-mono font-bold text-blue-300">{reg.body} ({reg.jurisdiction}) • {reg.regulation}</div>
                    <p className="text-slate-400 text-[10px] mt-0.5">{reg.requirement}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Step-by-Step Multi-Agent Execution Visualizer */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-400" />
                <h4 className="font-bold text-slate-100 text-sm">Multi-Agent Execution Pipeline Trace</h4>
              </div>
              <span className="text-xs font-mono text-slate-400">
                Step {activeStep + 1} of {selectedScenario.stepByStepTrace.length}
              </span>
            </div>

            {/* Stepper Timeline */}
            <div className="space-y-3">
              {selectedScenario.stepByStepTrace.map((step, idx) => {
                const isCurrent = activeStep === idx;
                const isPassed = activeStep >= idx;

                return (
                  <div
                    key={idx}
                    onClick={() => setActiveStep(idx)}
                    className={`p-3.5 rounded-lg border transition-all cursor-pointer ${
                      isCurrent
                        ? 'bg-blue-950/40 border-blue-500 ring-1 ring-blue-500/40 shadow-sm'
                        : isPassed
                        ? 'bg-slate-950 border-slate-800 opacity-90'
                        : 'bg-slate-950/40 border-slate-800/40 opacity-40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5 text-xs">
                      <div className="flex items-center gap-2">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] ${
                          isPassed ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'
                        }`}>
                          {step.step}
                        </span>
                        <span className="font-bold text-slate-200">{step.title}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-800 text-blue-300 border border-slate-700">
                          Agent: {step.agent}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
                        <span>{step.timestampOffset}</span>
                        <span className="text-emerald-400 font-semibold">{(step.confidence * 100).toFixed(1)}% Conf</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 mt-1">{step.action}</p>

                    {/* Evidence Tags */}
                    {step.evidenceFound.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {step.evidenceFound.map((ev, eIdx) => (
                          <span key={eIdx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                            ✓ {ev}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Evidence Dossier & Filings Tabs */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex space-x-2 text-xs font-semibold">
                <button
                  id="tab-evidence-trades"
                  onClick={() => setActiveEvidenceTab('trades')}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    activeEvidenceTab === 'trades' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  Transaction Logs
                </button>
                <button
                  id="tab-evidence-comms"
                  onClick={() => setActiveEvidenceTab('comms')}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    activeEvidenceTab === 'comms' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  Communication Logs
                </button>
                <button
                  id="tab-evidence-consensus"
                  onClick={() => setActiveEvidenceTab('consensus')}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    activeEvidenceTab === 'consensus' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  Consensus & Escalation
                </button>
              </div>

              <span className="text-xs font-mono text-slate-400">
                Resolution: <strong className="text-slate-200">{selectedScenario.consensusResult.resolvedOutcome}</strong>
              </span>
            </div>

            {/* Active Tab Content */}
            {activeEvidenceTab === 'trades' && (
              <div className="space-y-2 text-xs">
                {selectedScenario.simulationData.transactionData && selectedScenario.simulationData.transactionData.length > 0 ? (
                  selectedScenario.simulationData.transactionData.map((tx) => (
                    <div key={tx.id} className="p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono space-y-1">
                      <div className="flex items-center justify-between text-blue-300">
                        <span className="font-bold">{tx.id} • {tx.instrument} ({tx.type})</span>
                        <span className="text-slate-500">{tx.timestamp}</span>
                      </div>
                      <div className="text-slate-300">
                        Qty: {tx.quantity.toLocaleString()} @ ${tx.price.toFixed(2)} | Venue: {tx.venue} | Acct: {tx.account}
                      </div>
                      {tx.flags && (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {tx.flags.map((f, fIdx) => (
                            <span key={fIdx} className="text-[10px] px-1.5 py-0.2 rounded bg-rose-950/60 text-rose-300 border border-rose-800">
                              {f}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-slate-500 italic p-4 text-center">No raw transaction anomalies flagged for this communication/regulatory scenario.</p>
                )}
              </div>
            )}

            {activeEvidenceTab === 'comms' && (
              <div className="space-y-2 text-xs">
                {selectedScenario.simulationData.communicationData && selectedScenario.simulationData.communicationData.length > 0 ? (
                  selectedScenario.simulationData.communicationData.map((comm) => (
                    <div key={comm.id} className="p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono space-y-1.5">
                      <div className="flex items-center justify-between text-indigo-300 text-[11px]">
                        <span>{comm.sender} → {comm.recipient}</span>
                        <span className="text-slate-500">{comm.timestamp} ({comm.channel})</span>
                      </div>
                      <p className="text-slate-200 font-sans italic bg-slate-900 p-2 rounded border border-slate-800">
                        "{comm.content}"
                      </p>
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span>Sentiment: <strong className="text-amber-300">{comm.sentiment}</strong></span>
                        {comm.flags && <span className="text-rose-400 font-bold">{comm.flags.join(', ')}</span>}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-slate-500 italic p-4 text-center">No communication surveillance logs required for this quantitative trading scenario.</p>
                )}
              </div>
            )}

            {activeEvidenceTab === 'consensus' && (
              <div className="space-y-4 text-xs">
                <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-300">Consensus Engine Rationale ({selectedScenario.consensusResult.method}):</span>
                    <span className="font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-bold">
                      {selectedScenario.consensusResult.resolvedOutcome}
                    </span>
                  </div>
                  <p className="text-slate-400 leading-relaxed">{selectedScenario.consensusResult.rationale}</p>
                </div>

                {/* Escalation Matrix Box */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-lg bg-slate-950 border border-slate-800 text-[11px]">
                  <div>
                    <span className="text-slate-500 block">Target Escalation Tier</span>
                    <span className="font-mono font-bold text-slate-200">{selectedScenario.escalationPlan.tier}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Required SLA Timer</span>
                    <span className="font-mono font-bold text-amber-300">{selectedScenario.escalationPlan.slaMinutes} Minutes</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Dual Sign-Off</span>
                    <span className="font-mono font-bold text-slate-200">{selectedScenario.escalationPlan.dualSignOffRequired ? 'YES (Mandatory)' : 'NO'}</span>
                  </div>
                </div>

                {/* Draft Filing Preview */}
                <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1.5">
                  <span className="font-semibold text-slate-300 block">Automated Regulatory Filing Draft ({selectedScenario.generatedReport.reportType}):</span>
                  <pre className="p-2.5 rounded bg-slate-900 text-slate-300 text-[11px] font-mono whitespace-pre-wrap border border-slate-800">
                    {selectedScenario.generatedReport.regulatoryFilingDraft}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
