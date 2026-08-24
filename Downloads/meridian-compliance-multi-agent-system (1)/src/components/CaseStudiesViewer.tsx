import React, { useState } from 'react';
import { 
  BookOpen, 
  Building, 
  DollarSign, 
  Globe, 
  ShieldAlert, 
  Cpu, 
  ChevronRight, 
  Sparkles, 
  Scale 
} from 'lucide-react';
import { HISTORICAL_CASE_STUDIES, COMPLIANCE_REGULATORY_MATRIX, CaseStudy } from '../data/regulatoryMatrix';

export const CaseStudiesViewer: React.FC = () => {
  const [selectedCase, setSelectedCase] = useState<CaseStudy>(HISTORICAL_CASE_STUDIES[0]);
  const [activeTab, setActiveTab] = useState<'cases' | 'india-matrix' | 'global-matrix'>('cases');

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <BookOpen className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold text-slate-100">Historical Enforcement Case Studies & Regulatory Architecture</h2>
            </div>
            <p className="text-sm text-slate-400 mt-1">
              Real-world enforcement analysis ($2.7B+ in total penalties) and comparative cross-jurisdiction analysis including India (SEBI / RBI).
            </p>
          </div>

          <div className="flex space-x-2 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
            <button
              id="tab-view-cases"
              onClick={() => setActiveTab('cases')}
              className={`px-3 py-1.5 rounded-md font-semibold transition-all ${
                activeTab === 'cases' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              5 Enforcement Case Studies
            </button>
            <button
              id="tab-view-india"
              onClick={() => setActiveTab('india-matrix')}
              className={`px-3 py-1.5 rounded-md font-semibold transition-all ${
                activeTab === 'india-matrix' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              India Regulatory Deep Dive (SEBI / RBI)
            </button>
            <button
              id="tab-view-global"
              onClick={() => setActiveTab('global-matrix')}
              className={`px-3 py-1.5 rounded-md font-semibold transition-all ${
                activeTab === 'global-matrix' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Global 12-Jurisdiction Matrix
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'cases' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left 4 Columns: Case Study Selector */}
          <div className="lg:col-span-4 space-y-3">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">Historical Enforcement Actions</span>
              
              {HISTORICAL_CASE_STUDIES.map((cs) => {
                const isSelected = selectedCase.id === cs.id;
                return (
                  <div
                    key={cs.id}
                    id={`case-item-${cs.id}`}
                    onClick={() => setSelectedCase(cs)}
                    className={`p-3 rounded-lg border transition-all cursor-pointer text-xs space-y-1 ${
                      isSelected
                        ? 'bg-indigo-950/40 border-indigo-500 ring-1 ring-indigo-500/40'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-indigo-400">{cs.id}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300">
                        {cs.penalties}
                      </span>
                    </div>

                    <h4 className="font-semibold text-slate-200 line-clamp-1">{cs.title}</h4>
                    <span className="text-[11px] text-slate-400 block">{cs.institution} • {cs.jurisdiction}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 8 Columns: Case Study Deep Dive */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-bold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                      {selectedCase.id}
                    </span>
                    <h3 className="font-bold text-slate-100 text-base">{selectedCase.title}</h3>
                  </div>
                  <span className="text-xs text-slate-400 mt-0.5 block">{selectedCase.institution} • {selectedCase.jurisdiction} ({selectedCase.timeframe})</span>
                </div>

                <span className="text-xs font-mono font-bold px-3 py-1.5 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/30">
                  Total Penalties: {selectedCase.penalties}
                </span>
              </div>

              {/* Case Overview */}
              <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 text-xs leading-relaxed text-slate-300">
                <span className="font-semibold text-slate-200 block mb-1">Enforcement Summary:</span>
                {selectedCase.overview}
              </div>

              {/* Systemic Root Causes */}
              <div>
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1.5 flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                  <span>Systemic Surveillance Failures & Root Causes</span>
                </span>
                <div className="space-y-1.5 text-xs text-slate-300">
                  {selectedCase.rootCauses.map((rc, idx) => (
                    <div key={idx} className="p-2 rounded bg-slate-950 border border-slate-800/80 flex items-start gap-2">
                      <span className="text-rose-400 font-bold">•</span>
                      <span>{rc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Multi-Agent Architectural Solution */}
              <div>
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1.5 flex items-center gap-1">
                  <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                  <span>How Meridian's Multi-Agent Architecture Prevents This</span>
                </span>
                <div className="space-y-2 text-xs">
                  {selectedCase.multiAgentDesignSolutions.map((sol, idx) => (
                    <div key={idx} className="p-2.5 rounded bg-slate-950 border border-slate-800 text-slate-300">
                      <div className="font-bold text-blue-300 font-mono text-[11px] mb-0.5">{sol.agent}</div>
                      <p className="text-slate-400 text-[11px]">{sol.solution}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* India Relevance */}
              {selectedCase.indiaRegulatoryRelevance && (
                <div className="p-3.5 rounded-lg bg-indigo-950/20 border border-indigo-500/30 text-xs text-slate-300 space-y-1">
                  <span className="font-bold text-indigo-300 flex items-center gap-1">
                    <Scale className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Indian Regulatory Equivalence (SEBI / RBI / PMLA):</span>
                  </span>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    {selectedCase.indiaRegulatoryRelevance}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'india-matrix' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Scale className="w-4 h-4 text-indigo-400" />
            <h3 className="font-bold text-slate-100 text-sm">India Banking & Securities Regulatory Compliance Framework</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="font-bold text-blue-300 text-sm block">1. Securities and Exchange Board of India (SEBI)</span>
              <ul className="space-y-1.5 text-slate-400">
                <li>• <strong>SEBI (Prohibition of Insider Trading) Regulations, 2015:</strong> Structured Digital Database (SDD) mandate with timestamped UPSI tracking.</li>
                <li>• <strong>SEBI (Prohibition of Fraudulent and Unfair Trade Practices) Regulations, 2003:</strong> Algo surveillance against circular trading and spoofing.</li>
                <li>• <strong>Inter-Agent Solution:</strong> TM maintains hash-chained SDD ledger cross-referenced with CS unapproved communications.</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="font-bold text-indigo-300 text-sm block">2. Reserve Bank of India (RBI) & FIU-IND</span>
              <ul className="space-y-1.5 text-slate-400">
                <li>• <strong>Prevention of Money Laundering Act (PMLA), 2002:</strong> Mandatory STR submission to FIU-IND within 7 days of suspicion.</li>
                <li>• <strong>RBI Digital Lending Guidelines (2022):</strong> Ban on first-loss default guarantees (FLDG) and data privacy consent rules.</li>
                <li>• <strong>RBI Master Direction - KYC & Fair Practices Code:</strong> Strict APR disclosure and grievance redressal surveillance.</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="font-bold text-emerald-300 text-sm block">3. Digital Personal Data Protection Act (DPDPA), 2023</span>
              <ul className="space-y-1.5 text-slate-400">
                <li>• <strong>Data Principal Rights & Consent Managers:</strong> Explicit purpose limitation for financial data processing.</li>
                <li>• <strong>Cross-Border Data Flows:</strong> Compliance with negative list of prohibited transfer jurisdictions.</li>
                <li>• <strong>Inter-Agent Solution:</strong> CS sanitizes PII and Aadhaar/PAN tokens before cross-agent routing.</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="font-bold text-amber-300 text-sm block">4. UPI & Real-Time Payments Surveillance</span>
              <ul className="space-y-1.5 text-slate-400">
                <li>• <strong>NPCI High-Velocity Velocity Thresholds:</strong> Real-time mule account detection across UPI rails.</li>
                <li>• <strong>Sub-Second Graph Analytics:</strong> Rapid fan-out mule network identification within 500ms of transaction initiation.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'global-matrix' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
          <h3 className="font-bold text-slate-100 text-sm">Global 12-Jurisdiction Cross-Regulation Matrix</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-mono">
                  <th className="pb-2">Domain</th>
                  <th className="pb-2">United States</th>
                  <th className="pb-2">UK & EU</th>
                  <th className="pb-2">APAC (MAS/HKMA)</th>
                  <th className="pb-2">India (SEBI/RBI)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {COMPLIANCE_REGULATORY_MATRIX.map((m, idx) => (
                  <tr key={idx}>
                    <td className="py-2.5 font-semibold text-blue-300">{m.domain}</td>
                    <td className="py-2.5">{m.usRegulations}</td>
                    <td className="py-2.5">{m.ukEuRegulations}</td>
                    <td className="py-2.5">{m.apacRegulations}</td>
                    <td className="py-2.5">{m.indiaRegulations}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
