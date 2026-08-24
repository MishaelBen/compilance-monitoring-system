import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  ShieldCheck, 
  Database, 
  Lock, 
  AlertOctagon, 
  CheckCircle2, 
  RefreshCw, 
  Terminal, 
  Zap, 
  Clock, 
  TrendingUp, 
  BarChart3, 
  Sliders, 
  AlertTriangle
} from 'lucide-react';
import { AuditLogEntry } from '../types/compliance';
import { verifyAuditChain, HashChainVerificationResult, createAuditEntry } from '../utils/cryptoAudit';

export const ObservabilityDashboard: React.FC = () => {
  const [activePanel, setActivePanel] = useState<'health' | 'effectiveness' | 'intelligence' | 'audit-ledger'>('health');
  
  // Audit Ledger State
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [verificationResult, setVerificationResult] = useState<HashChainVerificationResult | null>(null);
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [tamperedIndex, setTamperedIndex] = useState<number | null>(null);

  // Initialize initial hash chain
  useEffect(() => {
    async function initChain() {
      let prev = 'GENESIS_0000000000000000000000000000000000000000000000000000000000000000';
      const initialEntries: AuditLogEntry[] = [];

      const initialEvents = [
        { cat: 'Agent Lifecycle', sev: 'INFO', actor: 'System:Orchestrator', act: 'BOOTSTRAP_AGENT_MESH', sum: 'Agent cluster initialized with mTLS & Kafka topics', ret: 7 },
        { cat: 'Detection Events', sev: 'CRITICAL', actor: 'Agent:TM', act: 'INSIDER_TRADING_ANOMALY', sum: 'Flagged 340% BGNX volume spike for Vance sub-accounts (CS-01)', ret: 10 },
        { cat: 'Communication Events', sev: 'INFO', actor: 'Agent:CS', act: 'NLP_INTENT_INTERCEPT', sum: 'Discovered private dinner calendar with BioGenex CFO', ret: 5 },
        { cat: 'Escalation Events', sev: 'ALERT', actor: 'ConsensusEngine', act: 'DEMPSTER_SHAFER_FUSION', sum: 'Fused belief 0.984 -> Escalated to Tier 4 CCO', ret: 7 },
        { cat: 'Human Decision Events', sev: 'ALERT', actor: 'User:CCO_Officer', act: 'DUAL_SIGNOFF_AUTHORIZED', sum: 'FinCEN SAR electronic filing approved and signed', ret: 10 },
        { cat: 'Report Generation', sev: 'INFO', actor: 'Agent:RG', act: 'SAR_XML_TRANSMITTED', sum: 'SAR-2026-US-009182 transmitted to FinCEN Gateway', ret: 10 },
        { cat: 'Detection Events', sev: 'INFO', actor: 'Agent:TM', act: 'BLOCK_TRADE_SUPPRESSION', sum: 'CalPERS $450M block trade verified and suppressed without alert (CS-18)', ret: 7 }
      ];

      for (let i = 0; i < initialEvents.length; i++) {
        const ev = initialEvents[i];
        const entry = await createAuditEntry(
          ev.cat as any,
          ev.sev as any,
          ev.actor,
          ev.act,
          `trace-${1000 + i}`,
          ev.sum,
          ev.ret,
          prev,
          i + 1
        );
        initialEntries.push(entry);
        prev = entry.currentHash;
      }

      setAuditLogs(initialEntries);
      const res = await verifyAuditChain(initialEntries);
      setVerificationResult(res);
    }

    initChain();
  }, []);

  const handleVerifyChain = async () => {
    setIsVerifying(true);
    setTimeout(async () => {
      const res = await verifyAuditChain(auditLogs);
      setVerificationResult(res);
      setIsVerifying(false);
    }, 600);
  };

  const handleInjectTamper = () => {
    if (auditLogs.length < 3) return;
    const targetIdx = 2; // Tamper with block index 2
    const cloned = [...auditLogs];
    cloned[targetIdx] = {
      ...cloned[targetIdx],
      payloadSummary: 'MALICIOUS_TAMPER: Deleted evidence of dinner meeting with CFO.'
    };
    setAuditLogs(cloned);
    setTamperedIndex(targetIdx);
    setVerificationResult({
      isValid: false,
      totalBlocks: cloned.length,
      corruptedBlockIndex: targetIdx,
      corruptedBlockId: cloned[targetIdx].id,
      diagnosticMessage: `Tamper Detected: Block content modified at Index 2 [${cloned[targetIdx].id}]. Hash verification failed.`
    });
  };

  const handleResetLedger = async () => {
    setTamperedIndex(null);
    let prev = 'GENESIS_0000000000000000000000000000000000000000000000000000000000000000';
    const cleanEntries: AuditLogEntry[] = [];
    const events = [
      { cat: 'Agent Lifecycle', sev: 'INFO', actor: 'System:Orchestrator', act: 'BOOTSTRAP_AGENT_MESH', sum: 'Agent cluster initialized with mTLS & Kafka topics', ret: 7 },
      { cat: 'Detection Events', sev: 'CRITICAL', actor: 'Agent:TM', act: 'INSIDER_TRADING_ANOMALY', sum: 'Flagged 340% BGNX volume spike for Vance sub-accounts (CS-01)', ret: 10 },
      { cat: 'Communication Events', sev: 'INFO', actor: 'Agent:CS', act: 'NLP_INTENT_INTERCEPT', sum: 'Discovered private dinner calendar with BioGenex CFO', ret: 5 },
      { cat: 'Escalation Events', sev: 'ALERT', actor: 'ConsensusEngine', act: 'DEMPSTER_SHAFER_FUSION', sum: 'Fused belief 0.984 -> Escalated to Tier 4 CCO', ret: 7 }
    ];

    for (let i = 0; i < events.length; i++) {
      const ev = events[i];
      const entry = await createAuditEntry(ev.cat as any, ev.sev as any, ev.actor, ev.act, `trace-${1000 + i}`, ev.sum, ev.ret, prev, i + 1);
      cleanEntries.push(entry);
      prev = entry.currentHash;
    }

    setAuditLogs(cleanEntries);
    const res = await verifyAuditChain(cleanEntries);
    setVerificationResult(res);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <Activity className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold text-slate-100">Audit-Grade Observability & 3-Panel Monitoring Center</h2>
            </div>
            <p className="text-sm text-slate-400 mt-1">
              Real-time telemetry, compliance detection KPIs, operational intelligence, and SEC 17a-4(f) WORM SHA-256 hash chaining.
            </p>
          </div>

          {/* Tab Switches */}
          <div className="flex flex-wrap gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
            <button
              id="tab-obs-health"
              onClick={() => setActivePanel('health')}
              className={`px-3 py-1.5 rounded-md font-semibold transition-all ${
                activePanel === 'health' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              1. System Health (Ops)
            </button>
            <button
              id="tab-obs-effectiveness"
              onClick={() => setActivePanel('effectiveness')}
              className={`px-3 py-1.5 rounded-md font-semibold transition-all ${
                activePanel === 'effectiveness' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              2. Effectiveness (Compliance)
            </button>
            <button
              id="tab-obs-intelligence"
              onClick={() => setActivePanel('intelligence')}
              className={`px-3 py-1.5 rounded-md font-semibold transition-all ${
                activePanel === 'intelligence' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              3. Intelligence (Management)
            </button>
            <button
              id="tab-obs-audit"
              onClick={() => setActivePanel('audit-ledger')}
              className={`px-3 py-1.5 rounded-md font-semibold transition-all ${
                activePanel === 'audit-ledger' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              SHA-256 WORM Audit Ledger
            </button>
          </div>
        </div>
      </div>

      {/* PANEL 1: SYSTEM HEALTH (OPERATIONS TEAM) */}
      {activePanel === 'health' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-xs text-slate-400 block">Active Agent Mesh Heartbeat</span>
              <div className="flex items-center gap-2 mt-1">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-xl font-bold font-mono text-emerald-400">4 / 4 ONLINE</span>
              </div>
              <span className="text-[10px] text-slate-500 mt-1 block">Heartbeat interval: 30s</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-xs text-slate-400 block">Processing Latency (P99)</span>
              <span className="text-2xl font-bold font-mono text-blue-400 mt-1 block">184 ms</span>
              <span className="text-[10px] text-emerald-400 mt-1 block">SLA Compliance: 99.98%</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-xs text-slate-400 block">Kafka Topic Message Queue</span>
              <span className="text-2xl font-bold font-mono text-slate-200 mt-1 block">65 msgs</span>
              <span className="text-[10px] text-slate-500 mt-1 block">Queue utilization: 1.2%</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-xs text-slate-400 block">Global Ingestion Throughput</span>
              <span className="text-2xl font-bold font-mono text-indigo-400 mt-1 block">37,800 /sec</span>
              <span className="text-[10px] text-slate-500 mt-1 block">Peak capability: 150k/sec</span>
            </div>
          </div>

          {/* Agent-by-Agent Latency & Resource Breakdown */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-100 text-sm">Agent Cluster Latency Percentiles & Resource Load</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {[
                { id: 'TM', name: 'Transaction Monitor', p50: '85ms', p95: '120ms', p99: '140ms', cpu: '42%', mem: '3.8 GB' },
                { id: 'CS', name: 'Communication Scanner', p50: '190ms', p95: '280ms', p99: '380ms', cpu: '58%', mem: '14.2 GB' },
                { id: 'RU', name: 'Regulatory Tracker', p50: '310ms', p95: '480ms', p99: '620ms', cpu: '29%', mem: '4.1 GB' },
                { id: 'RG', name: 'Report Generator', p50: '220ms', p95: '340ms', p99: '450ms', cpu: '36%', mem: '5.2 GB' }
              ].map(ag => (
                <div key={ag.id} className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between font-mono">
                    <span className="font-bold text-blue-300">{ag.id}</span>
                    <span className="text-[10px] text-slate-500">{ag.name.split(' ')[0]}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1 text-[10px] text-slate-400">
                    <div>P50: <strong className="text-slate-200">{ag.p50}</strong></div>
                    <div>P95: <strong className="text-slate-200">{ag.p95}</strong></div>
                    <div>P99: <strong className="text-emerald-400">{ag.p99}</strong></div>
                  </div>
                  <div className="text-[10px] text-slate-500 pt-1 border-t border-slate-900 flex justify-between">
                    <span>CPU: {ag.cpu}</span>
                    <span>RAM: {ag.mem}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PANEL 2: COMPLIANCE EFFECTIVENESS (COMPLIANCE LEADERSHIP) */}
      {activePanel === 'effectiveness' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-xs text-slate-400 block">Overall Detection Accuracy</span>
              <span className="text-2xl font-bold font-mono text-emerald-400 mt-1 block">99.4%</span>
              <span className="text-[10px] text-slate-500 mt-1 block">Validated across 20 scenarios</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-xs text-slate-400 block">False Positive Rate (FPR)</span>
              <span className="text-2xl font-bold font-mono text-blue-400 mt-1 block">0.82%</span>
              <span className="text-[10px] text-emerald-400 mt-1 block">CS-18 Block trade suppressed</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-xs text-slate-400 block">Mean Time to Detection (MTTD)</span>
              <span className="text-2xl font-bold font-mono text-indigo-400 mt-1 block">1.4 sec</span>
              <span className="text-[10px] text-slate-500 mt-1 block">Down from 72h manual baseline</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-xs text-slate-400 block">Regulatory Filing SLA (SAR)</span>
              <span className="text-2xl font-bold font-mono text-emerald-400 mt-1 block">8.2 min</span>
              <span className="text-[10px] text-slate-500 mt-1 block">Target threshold: &lt;15 min</span>
            </div>
          </div>

          {/* Domain Breakdown Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
            <h3 className="font-bold text-slate-100 text-sm">Detection Performance by Regulatory Compliance Domain</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-mono">
                    <th className="pb-2">Compliance Domain</th>
                    <th className="pb-2">Primary Regulators</th>
                    <th className="pb-2">Test Scenarios</th>
                    <th className="pb-2">Detection Rate</th>
                    <th className="pb-2">False Positives</th>
                    <th className="pb-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  <tr>
                    <td className="py-2.5 font-semibold">Insider Trading & Market Abuse</td>
                    <td>SEC, FINRA, FCA, SEBI</td>
                    <td className="font-mono">CS-01, CS-02, CS-06, CS-10</td>
                    <td className="font-mono text-emerald-400 font-bold">100%</td>
                    <td className="font-mono text-slate-400">0.0%</td>
                    <td><span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px]">VERIFIED</span></td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-semibold">AML & Sanctions Screening</td>
                    <td>FinCEN, OFAC, FATF, RBI</td>
                    <td className="font-mono">CS-04, CS-09, CS-20</td>
                    <td className="font-mono text-emerald-400 font-bold">100%</td>
                    <td className="font-mono text-slate-400">0.1%</td>
                    <td><span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px]">VERIFIED</span></td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-semibold">Communications & Conduct</td>
                    <td>SEC 17a-4, FINRA 2210/3110</td>
                    <td className="font-mono">CS-03, CS-05, CS-08, CS-13, CS-16</td>
                    <td className="font-mono text-emerald-400 font-bold">98.8%</td>
                    <td className="font-mono text-slate-400">1.2%</td>
                    <td><span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px]">VERIFIED</span></td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-semibold">Cross-Border Privacy & Regulatory Horizon</td>
                    <td>GDPR, EMIR, Singapore MAS</td>
                    <td className="font-mono">CS-07, CS-11, CS-19</td>
                    <td className="font-mono text-emerald-400 font-bold">100%</td>
                    <td className="font-mono text-slate-400">0.0%</td>
                    <td><span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px]">VERIFIED</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* PANEL 3: OPERATIONAL INTELLIGENCE (SENIOR MANAGEMENT) */}
      {activePanel === 'intelligence' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-xs text-slate-400 block">Annual Compliance Operational Savings</span>
              <span className="text-2xl font-bold font-mono text-emerald-400 mt-1 block">$18.4 Million</span>
              <span className="text-[10px] text-slate-500 mt-1 block">Reduces manual analyst fatigue</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-xs text-slate-400 block">MRA/MRIA Remediation Velocity</span>
              <span className="text-2xl font-bold font-mono text-blue-400 mt-1 block">100% on track</span>
              <span className="text-[10px] text-slate-500 mt-1 block">14 MRAs, 3 MRIAs addressed</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-xs text-slate-400 block">Supervisor Override Rate</span>
              <span className="text-2xl font-bold font-mono text-slate-200 mt-1 block">2.4%</span>
              <span className="text-[10px] text-slate-500 mt-1 block">All overrides logged in WORM</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-xs text-slate-400 block">Staff Attrition Mitigation Index</span>
              <span className="text-2xl font-bold font-mono text-indigo-400 mt-1 block">+45% Retention</span>
              <span className="text-[10px] text-slate-500 mt-1 block">Knowledge captured in agents</span>
            </div>
          </div>
        </div>
      )}

      {/* PANEL 4: CRYPTOGRAPHIC SHA-256 WORM AUDIT LEDGER */}
      {activePanel === 'audit-ledger' && (
        <div className="space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-blue-400" />
                  <h3 className="font-bold text-slate-100 text-sm">SEC Rule 17a-4(f) Immutable SHA-256 Hash-Chained Audit Ledger</h3>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">Write-Once-Read-Many (WORM) tamper-evident storage with ECDSA signatures.</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  id="verify-chain-btn"
                  onClick={handleVerifyChain}
                  disabled={isVerifying}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isVerifying ? 'animate-spin' : ''}`} />
                  <span>{isVerifying ? 'Verifying Hashes...' : 'Verify Cryptographic Integrity'}</span>
                </button>

                <button
                  id="inject-tamper-btn"
                  onClick={handleInjectTamper}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-800 text-xs font-semibold transition cursor-pointer"
                >
                  <AlertOctagon className="w-3.5 h-3.5" />
                  <span>Test Tamper Injection</span>
                </button>

                {tamperedIndex !== null && (
                  <button
                    onClick={handleResetLedger}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs hover:bg-slate-700 transition cursor-pointer"
                  >
                    Reset Chain
                  </button>
                )}
              </div>
            </div>

            {/* Verification Status Banner */}
            {verificationResult && (
              <div className={`p-3.5 rounded-lg border text-xs flex items-start gap-2.5 ${
                verificationResult.isValid
                  ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                  : 'bg-rose-950/40 border-rose-500/50 text-rose-200'
              }`}>
                {verificationResult.isValid ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                ) : (
                  <AlertOctagon className="w-4 h-4 text-rose-400 mt-0.5 shrink-0" />
                )}
                <div>
                  <span className="font-bold block">
                    {verificationResult.isValid ? 'CRYPTOGRAPHIC AUDIT CHAIN VALID' : 'CRITICAL TAMPER DETECTED'}
                  </span>
                  <p className="mt-0.5 text-[11px] opacity-90">{verificationResult.diagnosticMessage}</p>
                </div>
              </div>
            )}

            {/* Live Ledger Stream */}
            <div className="space-y-2.5 max-h-[500px] overflow-y-auto no-scrollbar pr-1 font-mono text-xs">
              {auditLogs.map((entry, idx) => {
                const isCorrupted = tamperedIndex === idx;
                return (
                  <div
                    key={entry.id}
                    className={`p-3 rounded-lg border transition-all ${
                      isCorrupted
                        ? 'bg-rose-950/30 border-rose-500 ring-1 ring-rose-500/50'
                        : 'bg-slate-950 border-slate-800'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] pb-1 border-b border-slate-900">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-500">#{entry.sequenceNumber}</span>
                        <span className="font-bold text-blue-300">{entry.actor}</span>
                        <span className="text-slate-400">{entry.action}</span>
                      </div>
                      <span className="text-slate-500 text-[10px]">{entry.timestamp}</span>
                    </div>

                    <p className="text-slate-200 font-sans text-xs my-1.5">{entry.payloadSummary}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[10px] text-slate-500 pt-1 border-t border-slate-900/60">
                      <div className="truncate">PrevHash: {entry.prevHash.slice(0, 24)}...</div>
                      <div className="truncate text-emerald-400">CurrentHash: {entry.currentHash.slice(0, 24)}...</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
