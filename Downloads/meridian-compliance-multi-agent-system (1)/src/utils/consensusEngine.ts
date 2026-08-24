import { AlertSeverity } from '../types/compliance';

export interface DempsterShaferInput {
  massViolation1: number; // m1(V)
  massLegitimate1: number; // m1(L)
  massUncertainty1: number; // m1(Theta)
  massViolation2: number; // m2(V)
  massLegitimate2: number; // m2(L)
  massUncertainty2: number; // m2(Theta)
}

export interface DempsterShaferResult {
  conflictCoefficientK: number;
  normalizationFactor: number;
  fusedViolationMass: number;
  fusedLegitimateMass: number;
  fusedUncertaintyMass: number;
  resolvedSeverity: AlertSeverity;
  interpretation: string;
  stepByStepDerivation: string[];
}

export interface BayesianInput {
  priorProbability: number; // P(H)
  likelihoodGivenViolation: number; // P(E|H)
  likelihoodGivenLegitimate: number; // P(E|~H)
  secondaryEvidenceLikelihoods?: Array<{
    name: string;
    pGivenH: number;
    pGivenNotH: number;
  }>;
}

export interface BayesianResult {
  prior: number;
  posterior: number;
  marginalLikelihood: number;
  oddsRatio: number;
  resolvedSeverity: AlertSeverity;
  interpretation: string;
  stepCalculations: string[];
}

/**
 * Calculates Dempster-Shafer orthogonal sum for two independent agent evidence sources
 */
export function calculateDempsterShafer(input: DempsterShaferInput): DempsterShaferResult {
  const m1V = Math.max(0, Math.min(1, input.massViolation1));
  const m1L = Math.max(0, Math.min(1, input.massLegitimate1));
  const m1T = Math.max(0, 1 - m1V - m1L);

  const m2V = Math.max(0, Math.min(1, input.massViolation2));
  const m2L = Math.max(0, Math.min(1, input.massLegitimate2));
  const m2T = Math.max(0, 1 - m2V - m2L);

  // Conflict coefficient K represents sum of all empty set intersections:
  // K = m1(V)*m2(L) + m1(L)*m2(V)
  const conflictK = m1V * m2L + m1L * m2V;
  const normalizationFactor = 1 - conflictK;

  if (normalizationFactor <= 0.0001) {
    return {
      conflictCoefficientK: 1.0,
      normalizationFactor: 0.0,
      fusedViolationMass: 0.5,
      fusedLegitimateMass: 0.5,
      fusedUncertaintyMass: 0.0,
      resolvedSeverity: 'HIGH',
      interpretation: 'Complete Dempster-Shafer Conflict (K=1.0) - Reverting to Human Escalation Tier 3.',
      stepByStepDerivation: ['Conflict coefficient K = 1.0 (Total contradiction between agents). Automatic mediation trigger.']
    };
  }

  // Orthogonal combinations for focal elements
  const unnormalizedV = (m1V * m2V) + (m1V * m2T) + (m1T * m2V);
  const unnormalizedL = (m1L * m2L) + (m1L * m2T) + (m1T * m2L);
  const unnormalizedT = m1T * m2T;

  const fusedV = unnormalizedV / normalizationFactor;
  const fusedL = unnormalizedL / normalizationFactor;
  const fusedT = unnormalizedT / normalizationFactor;

  let severity: AlertSeverity = 'LOW';
  if (fusedV >= 0.90) severity = 'CRITICAL';
  else if (fusedV >= 0.75) severity = 'HIGH';
  else if (fusedV >= 0.50) severity = 'MEDIUM';
  else if (fusedL >= 0.85) severity = 'NO_ALERT';
  else severity = 'INFORMATIONAL';

  const steps = [
    `1. Input Mass m1 (Agent A): m1(V)=${m1V.toFixed(3)}, m1(L)=${m1L.toFixed(3)}, m1(Θ)=${m1T.toFixed(3)}`,
    `2. Input Mass m2 (Agent B): m2(V)=${m2V.toFixed(3)}, m2(L)=${m2L.toFixed(3)}, m2(Θ)=${m2T.toFixed(3)}`,
    `3. Conflict Coefficient K = m1(V)m2(L) + m1(L)m2(V) = (${m1V.toFixed(3)} × ${m2L.toFixed(3)}) + (${m1L.toFixed(3)} × ${m2V.toFixed(3)}) = ${conflictK.toFixed(4)}`,
    `4. Normalization Factor (1 - K) = ${(1 - conflictK).toFixed(4)}`,
    `5. Combined Mass m12(Violation) = [(m1(V)m2(V) + m1(V)m2(Θ) + m1(Θ)m2(V))] / (1 - K) = ${fusedV.toFixed(4)} (${(fusedV * 100).toFixed(1)}%)`,
    `6. Combined Mass m12(Legitimate) = ${fusedL.toFixed(4)} (${(fusedL * 100).toFixed(1)}%)`,
    `7. Residual Uncertainty m12(Θ) = ${fusedT.toFixed(4)} (${(fusedT * 100).toFixed(1)}%)`
  ];

  let interp = `Dempster-Shafer rule combined orthogonal evidence: ${(fusedV * 100).toFixed(1)}% belief in regulatory violation.`;
  if (conflictK > 0.3) {
    interp += ` Moderate inter-agent conflict (K=${conflictK.toFixed(2)}) resolved through focal normalization.`;
  }

  return {
    conflictCoefficientK: conflictK,
    normalizationFactor,
    fusedViolationMass: fusedV,
    fusedLegitimateMass: fusedL,
    fusedUncertaintyMass: fusedT,
    resolvedSeverity: severity,
    interpretation: interp,
    stepByStepDerivation: steps
  };
}

/**
 * Sequential Bayesian Posterior Updating
 */
export function calculateBayesianInference(input: BayesianInput): BayesianResult {
  const pPrior = Math.max(0.001, Math.min(0.999, input.priorProbability));
  const pEGivenH = Math.max(0.001, Math.min(0.999, input.likelihoodGivenViolation));
  const pEGivenNotH = Math.max(0.001, Math.min(0.999, input.likelihoodGivenLegitimate));

  // P(E) = P(E|H)*P(H) + P(E|~H)*P(~H)
  const marginalE = (pEGivenH * pPrior) + (pEGivenNotH * (1 - pPrior));
  let currentPosterior = (pEGivenH * pPrior) / marginalE;

  const steps: string[] = [
    `1. Prior Probability P(Violation) = ${(pPrior * 100).toFixed(2)}%`,
    `2. Likelihood of Evidence given Violation P(E|V) = ${(pEGivenH * 100).toFixed(1)}%`,
    `3. False Positive Likelihood given Legitimate P(E|¬V) = ${(pEGivenNotH * 100).toFixed(1)}%`,
    `4. Marginal Evidence Probability P(E) = P(E|V)P(V) + P(E|¬V)P(¬V) = ${marginalE.toFixed(4)}`,
    `5. Stage 1 Posterior P(V|E1) = [P(E|V) × P(V)] / P(E) = ${(currentPosterior * 100).toFixed(2)}%`
  ];

  // If secondary evidence sources exist, update sequentially
  if (input.secondaryEvidenceLikelihoods && input.secondaryEvidenceLikelihoods.length > 0) {
    input.secondaryEvidenceLikelihoods.forEach((ev, idx) => {
      const priorStage = currentPosterior;
      const marg = (ev.pGivenH * priorStage) + (ev.pGivenNotH * (1 - priorStage));
      currentPosterior = (ev.pGivenH * priorStage) / marg;
      steps.push(
        `6.${idx + 1} Sequential Update with [${ev.name}]: P(E${idx + 2}|V)=${(ev.pGivenH * 100).toFixed(1)}% -> Updated Posterior = ${(currentPosterior * 100).toFixed(2)}%`
      );
    });
  }

  const odds = currentPosterior / (1 - currentPosterior);

  let severity: AlertSeverity = 'LOW';
  if (currentPosterior >= 0.92) severity = 'CRITICAL';
  else if (currentPosterior >= 0.75) severity = 'HIGH';
  else if (currentPosterior >= 0.40) severity = 'MEDIUM';
  else if (currentPosterior < 0.05) severity = 'NO_ALERT';

  return {
    prior: pPrior,
    posterior: currentPosterior,
    marginalLikelihood: marginalE,
    oddsRatio: odds,
    resolvedSeverity: severity,
    interpretation: `Bayesian belief updated from ${(pPrior * 100).toFixed(1)}% prior to ${(currentPosterior * 100).toFixed(1)}% posterior certainty.`,
    stepCalculations: steps
  };
}
