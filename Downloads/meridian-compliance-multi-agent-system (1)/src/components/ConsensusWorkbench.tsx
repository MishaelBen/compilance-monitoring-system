import React, { useState } from 'react';
import { 
  GitMerge, 
  Calculator, 
  HelpCircle, 
  CheckCircle2, 
  AlertTriangle, 
  Sliders, 
  ArrowRight, 
  Zap, 
  BookOpen, 
  Divide
} from 'lucide-react';
import { 
  calculateDempsterShafer, 
  calculateBayesianInference, 
  DempsterShaferInput, 
  BayesianInput 
} from '../utils/consensusEngine';

export const ConsensusWorkbench: React.FC = () => {
  const [activeEngine, setActiveEngine] = useState<'dempster-shafer' | 'bayesian'>('dempster-shafer');

  // Dempster-Shafer State
  const [dsInput, setDsInput] = useState<DempsterShaferInput>({
    massViolation1: 0.85,
    massLegitimate1: 0.05,
    massUncertainty1: 0.10,
    massViolation2: 0.90,
    massLegitimate2: 0.02,
    massUncertainty2: 0.08
  });

  // Bayesian State
  const [bayesianInput, setBayesianInput] = useState<BayesianInput>({
    priorProbability: 0.05,
    likelihoodGivenViolation: 0.88,
    likelihoodGivenLegitimate: 0.04,
    secondaryEvidenceLikelihoods: [
      { name: 'Omni-Channel NLP Intent Match', pGivenH: 0.92, pGivenNotH: 0.03 },
      { name: 'Restricted List Proximity Check', pGivenH: 0.95, pGivenNotH: 0.01 }
    ]
  });

  const dsResult = calculateDempsterShafer(dsInput);
  const bayesianResult = calculateBayesianInference(bayesianInput);

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <GitMerge className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold text-slate-100">Mathematical Consensus & Conflict Resolution Engine</h2>
            </div>
            <p className="text-sm text-slate-400 mt-1">
              Rigorous mathematical formalisms: Dempster-Shafer orthogonal evidence combination and sequential Bayesian posterior updating.
            </p>
          </div>

          <div className="flex space-x-2 bg-slate-950 p-1 rounded-lg border border-slate-800">
            <button
              id="tab-ds-engine"
              onClick={() => setActiveEngine('dempster-shafer')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                activeEngine === 'dempster-shafer'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Dempster-Shafer Combination
            </button>
            <button
              id="tab-bayesian-engine"
              onClick={() => setActiveEngine('bayesian')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                activeEngine === 'bayesian'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Bayesian Posterior Updating
            </button>
          </div>
        </div>
      </div>

      {activeEngine === 'dempster-shafer' ? (
        /* Dempster-Shafer Laboratory */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left 5 Columns: Sliders & Mass Assignments */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-blue-400" />
                  <h3 className="font-bold text-slate-100 text-sm">Agent Belief Mass Inputs</h3>
                </div>
                <span className="text-[11px] font-mono text-slate-400">Frame Θ = {'{V, ¬V}'}</span>
              </div>

              {/* Source 1: Transaction Monitor (TM) */}
              <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-blue-300">Agent 1: Transaction Monitor m₁(·)</span>
                  <span className="text-[10px] font-mono text-slate-500">Quantitative Trade Anomaly</span>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                    <span>m₁(Violation)</span>
                    <span className="font-mono font-bold text-slate-200">{dsInput.massViolation1.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={dsInput.massViolation1}
                    onChange={(e) => {
                      const v = parseFloat(e.target.value);
                      const l = Math.min(dsInput.massLegitimate1, 1 - v);
                      setDsInput(prev => ({ ...prev, massViolation1: v, massLegitimate1: l }));
                    }}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                    <span>m₁(Legitimate / False Positive)</span>
                    <span className="font-mono font-bold text-slate-200">{dsInput.massLegitimate1.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={dsInput.massLegitimate1}
                    onChange={(e) => {
                      const l = parseFloat(e.target.value);
                      const v = Math.min(dsInput.massViolation1, 1 - l);
                      setDsInput(prev => ({ ...prev, massLegitimate1: l, massViolation1: v }));
                    }}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                </div>

                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>m₁(Θ) Residual Uncertainty:</span>
                  <span>{Math.max(0, 1 - dsInput.massViolation1 - dsInput.massLegitimate1).toFixed(2)}</span>
                </div>
              </div>

              {/* Source 2: Communication Scanner (CS) */}
              <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-indigo-300">Agent 2: Communication Scanner m₂(·)</span>
                  <span className="text-[10px] font-mono text-slate-500">NLP Intent & Language</span>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                    <span>m₂(Violation)</span>
                    <span className="font-mono font-bold text-slate-200">{dsInput.massViolation2.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={dsInput.massViolation2}
                    onChange={(e) => {
                      const v = parseFloat(e.target.value);
                      const l = Math.min(dsInput.massLegitimate2, 1 - v);
                      setDsInput(prev => ({ ...prev, massViolation2: v, massLegitimate2: l }));
                    }}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                    <span>m₂(Legitimate / False Positive)</span>
                    <span className="font-mono font-bold text-slate-200">{dsInput.massLegitimate2.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={dsInput.massLegitimate2}
                    onChange={(e) => {
                      const l = parseFloat(e.target.value);
                      const v = Math.min(dsInput.massViolation2, 1 - l);
                      setDsInput(prev => ({ ...prev, massLegitimate2: l, massViolation2: v }));
                    }}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                </div>

                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>m₂(Θ) Residual Uncertainty:</span>
                  <span>{Math.max(0, 1 - dsInput.massViolation2 - dsInput.massLegitimate2).toFixed(2)}</span>
                </div>
              </div>

              {/* Quick Presets */}
              <div className="pt-2">
                <span className="text-[11px] text-slate-400 block mb-2 font-semibold">Test Real Compliance Presets:</span>
                <div className="grid grid-cols-3 gap-1.5 text-[10px]">
                  <button
                    onClick={() => setDsInput({ massViolation1: 0.90, massLegitimate1: 0.02, massUncertainty1: 0.08, massViolation2: 0.94, massLegitimate2: 0.01, massUncertainty2: 0.05 })}
                    className="p-1.5 rounded bg-slate-800 text-slate-200 hover:bg-slate-700 transition"
                  >
                    High Agreement (CS-01)
                  </button>
                  <button
                    onClick={() => setDsInput({ massViolation1: 0.10, massLegitimate1: 0.85, massUncertainty1: 0.05, massViolation2: 0.05, massLegitimate2: 0.90, massUncertainty2: 0.05 })}
                    className="p-1.5 rounded bg-slate-800 text-slate-200 hover:bg-slate-700 transition"
                  >
                    False Positive (CS-18)
                  </button>
                  <button
                    onClick={() => setDsInput({ massViolation1: 0.80, massLegitimate1: 0.15, massUncertainty1: 0.05, massViolation2: 0.10, massLegitimate2: 0.80, massUncertainty2: 0.10 })}
                    className="p-1.5 rounded bg-slate-800 text-slate-200 hover:bg-slate-700 transition"
                  >
                    High Conflict (K &gt; 0.6)
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Step-by-Step Derivation & Fused Result */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Output Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-slate-400 text-xs block">Combined Belief (m₁ ⊕ m₂)</span>
                <span className="text-2xl font-bold font-mono text-blue-400 mt-1 block">
                  {(dsResult.fusedViolationMass * 100).toFixed(1)}%
                </span>
                <span className="text-[10px] text-slate-500">Violation Certainty</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-slate-400 text-xs block">Conflict Coefficient (K)</span>
                <span className={`text-2xl font-bold font-mono mt-1 block ${
                  dsResult.conflictCoefficientK > 0.5 ? 'text-rose-400' : 'text-emerald-400'
                }`}>
                  {dsResult.conflictCoefficientK.toFixed(3)}
                </span>
                <span className="text-[10px] text-slate-500">Intersensory Contradiction</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-slate-400 text-xs block">Resolved Outcome</span>
                <span className={`text-xl font-bold font-mono mt-1.5 block ${
                  dsResult.resolvedSeverity === 'CRITICAL' ? 'text-rose-400' :
                  dsResult.resolvedSeverity === 'HIGH' ? 'text-amber-400' :
                  dsResult.resolvedSeverity === 'NO_ALERT' ? 'text-emerald-400' : 'text-blue-400'
                }`}>
                  {dsResult.resolvedSeverity}
                </span>
                <span className="text-[10px] text-slate-500">Escalation Trigger</span>
              </div>
            </div>

            {/* Step-by-Step Mathematical Derivation */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <Calculator className="w-4 h-4 text-blue-400" />
                <h4 className="font-bold text-slate-100 text-sm">Step-by-Step Dempster's Orthogonal Combination Derivation</h4>
              </div>

              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/80 font-mono text-xs text-slate-300 space-y-2">
                {dsResult.stepByStepDerivation.map((step, idx) => (
                  <div key={idx} className="leading-relaxed border-b border-slate-900/80 pb-1.5 last:border-0 last:pb-0">
                    {step}
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-lg bg-blue-950/20 border border-blue-500/30 text-xs text-slate-300">
                <strong>Consensus Engine Interpretation:</strong> {dsResult.interpretation}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Bayesian Laboratory */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left 5 Columns: Bayesian Priors & Likelihoods */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-blue-400" />
                  <h3 className="font-bold text-slate-100 text-sm">Bayesian Prior & Likelihood Ratios</h3>
                </div>
                <span className="text-[11px] font-mono text-slate-400">P(V|E) = P(E|V)P(V)/P(E)</span>
              </div>

              {/* Base Prior */}
              <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-300">Base Base Prior Probability P(Violation)</span>
                  <span className="font-mono font-bold text-blue-400">{(bayesianInput.priorProbability * 100).toFixed(1)}%</span>
                </div>
                <input
                  type="range"
                  min="0.001"
                  max="0.5"
                  step="0.005"
                  value={bayesianInput.priorProbability}
                  onChange={(e) => setBayesianInput(prev => ({ ...prev, priorProbability: parseFloat(e.target.value) }))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
                <p className="text-[10px] text-slate-500">Historical base rate of compliance violations in tier-2 bank flow (typically 2-5%).</p>
              </div>

              {/* Evidence 1 Likelihoods */}
              <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-3">
                <span className="text-xs font-semibold text-slate-300 block">Initial Evidence Likelihood: Trade Anomaly</span>
                
                <div>
                  <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                    <span>P(E | Violation) - True Positive Sensitivity</span>
                    <span className="font-mono font-bold text-slate-200">{(bayesianInput.likelihoodGivenViolation * 100).toFixed(1)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="0.99"
                    step="0.01"
                    value={bayesianInput.likelihoodGivenViolation}
                    onChange={(e) => setBayesianInput(prev => ({ ...prev, likelihoodGivenViolation: parseFloat(e.target.value) }))}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                    <span>P(E | Legitimate) - False Positive Rate</span>
                    <span className="font-mono font-bold text-slate-200">{(bayesianInput.likelihoodGivenLegitimate * 100).toFixed(1)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.001"
                    max="0.2"
                    step="0.005"
                    value={bayesianInput.likelihoodGivenLegitimate}
                    onChange={(e) => setBayesianInput(prev => ({ ...prev, likelihoodGivenLegitimate: parseFloat(e.target.value) }))}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Bayesian Derivations */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-slate-400 text-xs block">Updated Posterior Probability</span>
                <span className="text-2xl font-bold font-mono text-emerald-400 mt-1 block">
                  {(bayesianResult.posterior * 100).toFixed(2)}%
                </span>
                <span className="text-[10px] text-slate-500">P(Violation | Evidence Chain)</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-slate-400 text-xs block">Marginal Evidence P(E)</span>
                <span className="text-2xl font-bold font-mono text-blue-400 mt-1 block">
                  {bayesianResult.marginalLikelihood.toFixed(4)}
                </span>
                <span className="text-[10px] text-slate-500">Denominator Normalizer</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-slate-400 text-xs block">Posterior Odds Ratio</span>
                <span className="text-2xl font-bold font-mono text-indigo-400 mt-1 block">
                  {bayesianResult.oddsRatio.toFixed(1)} : 1
                </span>
                <span className="text-[10px] text-slate-500">Bayes Factor Multiplier</span>
              </div>
            </div>

            {/* Calculations Breakdown */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <Calculator className="w-4 h-4 text-blue-400" />
                <h4 className="font-bold text-slate-100 text-sm">Sequential Bayesian Derivation Calculations</h4>
              </div>

              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/80 font-mono text-xs text-slate-300 space-y-2">
                {bayesianResult.stepCalculations.map((step, idx) => (
                  <div key={idx} className="leading-relaxed border-b border-slate-900/80 pb-1.5 last:border-0 last:pb-0">
                    {step}
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/30 text-xs text-slate-300">
                <strong>Posterior Belief Summary:</strong> {bayesianResult.interpretation}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Conflict Taxonomy Reference Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-blue-400" />
          <h4 className="font-bold text-slate-100 text-sm">Multi-Agent Conflict Taxonomy & Resolution Matrix</h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1.5">
            <span className="font-bold text-blue-300 block">1. Factual Disagreement</span>
            <p className="text-slate-400 text-[11px]">TM detects volume anomaly; CS finds no communication signals.</p>
            <div className="text-[10px] text-slate-500 pt-1 border-t border-slate-900 font-mono">
              Resolution: Dempster-Shafer Orthogonal Fusion
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1.5">
            <span className="font-bold text-amber-300 block">2. Severity Contradiction</span>
            <p className="text-slate-400 text-[11px]">TM rates trade P1 CRITICAL; RU rates rule breach P3 MEDIUM.</p>
            <div className="text-[10px] text-slate-500 pt-1 border-t border-slate-900 font-mono">
              Resolution: Maximum Severity Principle (P1 takes precedence)
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1.5">
            <span className="font-bold text-rose-300 block">3. Jurisdictional Collision</span>
            <p className="text-slate-400 text-[11px]">EU EMIR mandates reporting; Singapore MAS mandates secrecy (CS-19).</p>
            <div className="text-[10px] text-slate-500 pt-1 border-t border-slate-900 font-mono">
              Resolution: Pseudonymization & Legal Counsel Escalation
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1.5">
            <span className="font-bold text-purple-300 block">4. Severe Intersensory Clash</span>
            <p className="text-slate-400 text-[11px]">Conflict coefficient K ≥ 0.70 indicating irreconcilable agent beliefs.</p>
            <div className="text-[10px] text-slate-500 pt-1 border-t border-slate-900 font-mono">
              Resolution: Tier 3 MLRO Mediation Trigger
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
