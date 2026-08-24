import React, { useState } from 'react';
import { 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  UserCheck, 
  ShieldAlert, 
  FileText, 
  RotateCcw, 
  Send, 
  Lock, 
  Check, 
  X, 
  ChevronRight, 
  MessageSquare, 
  Eye, 
  Key
} from 'lucide-react';
import { COMPLIANCE_SCENARIOS } from '../data/scenarios';
import { ComplianceScenario, EscalationTier } from '../types/compliance';

export const EscalationConsole: React.FC = () => {
  const [escalatedList, setEscalatedList] = useState<ComplianceScenario[]>([
    COMPLIANCE_SCENARIOS[0], // CS-01
    COMPLIANCE_SCENARIOS[3], // CS-04
    COMPLIANCE_SCENARIOS[4], // CS-05
    COMPLIANCE_SCENARIOS[8], // CS-09
    COMPLIANCE_SCENARIOS[16], // CS-17
    COMPLIANCE_SCENARIOS[19]  // CS-20
  ]);

  const [activeIncident, setActiveIncident] = useState<ComplianceScenario>(COMPLIANCE_SCENARIOS[0]);
  const [firstSignOffDone, setFirstSignOffDone] = useState<boolean>(false);
  const [secondSignOffDone, setSecondSignOffDone] = useState<boolean>(false);
  const [overrideMode, setOverrideMode] = useState<boolean>(false);
  const [overrideReason, setOverrideReason] = useState<string>('');
  const [actionSuccessMessage, setActionSuccessMessage] = useState<string | null>(null);

  const handleSelectIncident = (sc: ComplianceScenario) => {
    setActiveIncident(sc);
    setFirstSignOffDone(false);
    setSecondSignOffDone(false);
    setOverrideMode(false);
    setOverrideReason('');
    setActionSuccessMessage(null);
  };

  const handleAuthorizeFiling = () => {
    setActionSuccessMessage(`Regulatory Filing ${activeIncident.generatedReport.reportType} electronically signed and submitted under Dual Sign-Off.`);
    setTimeout(() => {
      // Remove from list or mark resolved
      setEscalatedList(prev => prev.filter(item => item.id !== activeIncident.id));
      if (escalatedList.length > 1) {
        const next = escalatedList.find(item => item.id !== activeIncident.id);
        if (next) handleSelectIncident(next);
      }
    }, 1500);
  };

  const handleExecuteOverride = () => {
    if (!overrideReason.trim()) return;
    setActionSuccessMessage(`Human Supervisor Override executed and logged in WORM Audit Ledger: "${overrideReason}"`);
    setTimeout(() => {
      setEscalatedList(prev => prev.filter(item => item.id !== activeIncident.id));
      if (escalatedList.length > 1) {
        const next = escalatedList.find(item => item.id !== activeIncident.id);
        if (next) handleSelectIncident(next);
      }
    }, 1500);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20">
                <AlertTriangle className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold text-slate-100">Human-in-the-Loop (HITL) Escalation Console</h2>
            </div>
            <p className="text-sm text-slate-400 mt-1">
              4-Tier hierarchical escalation, Decision Support Package (DSP) review, dual sign-off SAR/STR workflow, and override calibration.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300">
              Active Queue: <strong className="text-rose-400">{escalatedList.length} Incidents Pending</strong>
            </span>
          </div>
        </div>
      </div>

      {actionSuccessMessage && (
        <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/50 text-emerald-300 text-xs flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{actionSuccessMessage}</span>
          </div>
        </div>
      )}

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left 4 Columns: Escalation Queue */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">Escalation Queue</span>
              <span className="text-[10px] font-mono text-slate-500">SLA Priority Sorted</span>
            </div>

            <div className="space-y-2">
              {escalatedList.map((inc) => {
                const isSelected = activeIncident.id === inc.id;
                return (
                  <div
                    key={inc.id}
                    id={`escalate-item-${inc.id}`}
                    onClick={() => handleSelectIncident(inc)}
                    className={`p-3 rounded-lg border transition-all cursor-pointer text-xs space-y-1.5 ${
                      isSelected
                        ? 'bg-rose-950/30 border-rose-500 ring-1 ring-rose-500/40'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-blue-400">{inc.id}</span>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                        {inc.escalationPlan.tier}
                      </span>
                    </div>

                    <h4 className="font-semibold text-slate-200 line-clamp-1">{inc.title}</h4>

                    <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-900">
                      <span className="flex items-center gap-1 text-amber-400">
                        <Clock className="w-3 h-3" />
                        <span>SLA: {inc.escalationPlan.slaMinutes}m</span>
                      </span>
                      <span>Target: {inc.escalationPlan.targetRole.split('&')[0]}</span>
                    </div>
                  </div>
                );
              })}

              {escalatedList.length === 0 && (
                <div className="p-8 text-center text-slate-500 text-xs italic">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2 opacity-60" />
                  All escalated compliance cases resolved. Queue is clear!
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right 8 Columns: Decision Support Package (DSP) */}
        {activeIncident && (
          <div className="lg:col-span-8 space-y-6">
            
            {/* DSP Header */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 border border-rose-500/30">
                      {activeIncident.id}
                    </span>
                    <h3 className="font-bold text-slate-100 text-base">{activeIncident.title}</h3>
                  </div>
                  <span className="text-xs text-slate-400 mt-1 block">
                    Escalated by Multi-Agent Consensus: <strong>{(activeIncident.stepByStepTrace[activeIncident.stepByStepTrace.length - 1].confidence * 100).toFixed(1)}% Confidence</strong>
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold px-3 py-1.5 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/30 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Emergency SLA: {activeIncident.escalationPlan.slaMinutes} min</span>
                  </span>
                </div>
              </div>

              {/* Executive Incident Abstract */}
              <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 text-xs leading-relaxed text-slate-300">
                <span className="font-semibold text-slate-200 block mb-1">Executive Summary for Reviewer:</span>
                {activeIncident.generatedReport.summary}
              </div>

              {/* Recommended Actions */}
              <div>
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1.5">Mandatory Remediation Protocol</span>
                <div className="space-y-1.5 text-xs text-slate-300">
                  {activeIncident.escalationPlan.recommendedActions.map((act, idx) => (
                    <div key={idx} className="p-2 rounded bg-slate-950 border border-slate-800/80 flex items-start gap-2">
                      <span className="text-blue-400 font-bold font-mono">{idx + 1}.</span>
                      <span>{act}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Electronic Regulatory Filing & Dual Sign-Off Authorization */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-400" />
                  <h4 className="font-bold text-slate-100 text-sm">Regulatory Filing Package ({activeIncident.generatedReport.reportType})</h4>
                </div>
                <span className="text-[11px] font-mono text-slate-400">Audience: {activeIncident.generatedReport.targetAudience}</span>
              </div>

              <pre className="p-3 rounded-lg bg-slate-950 text-slate-300 text-xs font-mono whitespace-pre-wrap border border-slate-800 max-h-48 overflow-y-auto">
                {activeIncident.generatedReport.regulatoryFilingDraft}
              </pre>

              {/* Dual Sign-Off Workflow */}
              {activeIncident.escalationPlan.dualSignOffRequired ? (
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-blue-400" />
                      <span>Statutory Dual Sign-Off Required (SAR / OFAC / Critical Market Abuse)</span>
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">2 Cryptographic Signatures</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    
                    {/* Sign-Off 1 */}
                    <div className={`p-3 rounded-lg border transition-all ${
                      firstSignOffDone ? 'bg-emerald-950/30 border-emerald-500/50 text-emerald-300' : 'bg-slate-900 border-slate-800'
                    }`}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">1. Senior Compliance Officer</span>
                        {firstSignOffDone && <Check className="w-4 h-4 text-emerald-400" />}
                      </div>
                      <button
                        id="signoff-1-btn"
                        onClick={() => setFirstSignOffDone(prev => !prev)}
                        className={`w-full py-1.5 px-3 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                          firstSignOffDone ? 'bg-slate-800 text-slate-300' : 'bg-blue-600 hover:bg-blue-500 text-white'
                        }`}
                      >
                        {firstSignOffDone ? 'Signature Recorded (Revoke)' : 'Apply Digital Signature (Sign-Off 1)'}
                      </button>
                    </div>

                    {/* Sign-Off 2 */}
                    <div className={`p-3 rounded-lg border transition-all ${
                      secondSignOffDone ? 'bg-emerald-950/30 border-emerald-500/50 text-emerald-300' : 'bg-slate-900 border-slate-800'
                    }`}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">2. MLRO / Chief Compliance Officer</span>
                        {secondSignOffDone && <Check className="w-4 h-4 text-emerald-400" />}
                      </div>
                      <button
                        id="signoff-2-btn"
                        disabled={!firstSignOffDone}
                        onClick={() => setSecondSignOffDone(prev => !prev)}
                        className={`w-full py-1.5 px-3 rounded-md text-xs font-semibold transition-all cursor-pointer disabled:opacity-40 ${
                          secondSignOffDone ? 'bg-slate-800 text-slate-300' : 'bg-blue-600 hover:bg-blue-500 text-white'
                        }`}
                      >
                        {secondSignOffDone ? 'Signature Recorded (Revoke)' : 'Apply Digital Signature (Sign-Off 2)'}
                      </button>
                    </div>
                  </div>

                  {/* Submission Button */}
                  <div className="pt-2 flex items-center justify-between">
                    <button
                      id="authorize-filing-btn"
                      disabled={!firstSignOffDone || !secondSignOffDone}
                      onClick={handleAuthorizeFiling}
                      className="px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-xs shadow-md transition-all cursor-pointer disabled:opacity-40"
                    >
                      Authorize & Electronically Submit SAR / Regulatory Filing
                    </button>

                    <button
                      onClick={() => setOverrideMode(prev => !prev)}
                      className="text-xs text-amber-400 hover:underline cursor-pointer"
                    >
                      {overrideMode ? 'Cancel Override' : 'Supervisor Override...'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950 border border-slate-800">
                  <span className="text-xs text-slate-300">Single compliance officer clearance required for this operational tier.</span>
                  <button
                    onClick={handleAuthorizeFiling}
                    className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold cursor-pointer"
                  >
                    Authorize & Clear Incident
                  </button>
                </div>
              )}

              {/* Override Form */}
              {overrideMode && (
                <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/40 space-y-3 text-xs">
                  <span className="font-bold text-amber-300 block">Supervisor Override & Model Calibration Feedback</span>
                  <p className="text-slate-400 text-[11px]">
                    Document why multi-agent assessment is being overridden. This explanation is permanently recorded in the SHA-256 WORM audit log.
                  </p>
                  <textarea
                    rows={2}
                    value={overrideReason}
                    onChange={(e) => setOverrideReason(e.target.value)}
                    placeholder="Enter formal justification for overriding agent consensus (e.g., pre-authorized block trade exemption on file)..."
                    className="w-full p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-amber-500"
                  />
                  <button
                    id="submit-override-btn"
                    onClick={handleExecuteOverride}
                    className="px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs cursor-pointer"
                  >
                    Execute Supervisor Override & Log to WORM Ledger
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
