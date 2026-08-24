import { AgentDefinition } from '../types/compliance';

export const AGENT_REGISTRY: AgentDefinition[] = [
  {
    id: 'TM',
    name: 'Transaction Monitor',
    role: 'Real-Time Market & Flow Surveillance Agent',
    description: 'Continuous algorithmic surveillance of trading, lending, derivatives, and cash flow operations across 12 countries. Detects market abuse, spoofing, wash trading, insider accumulation, late trading, and AML structuring.',
    primaryJurisdictions: ['SEC (US)', 'FINRA (US)', 'FCA (UK)', 'SEBI (India)', 'MAS (Singapore)', 'HKMA (Hong Kong)'],
    capabilities: [
      {
        name: 'Statistical Pattern Anomaly Detection',
        description: 'Multi-timeframe statistical deviations across price, volume, tick rate, and order-to-fill ratios.',
        scope: 'Equities, Fixed Income, FX, Swaps, Commodities, Options'
      },
      {
        name: 'Cross-Market & Venue Correlation',
        description: 'Synchronized order book reconstruction across lit exchanges, dark pools, and OTC venues.',
        scope: 'Multi-venue liquidity aggregation'
      },
      {
        name: 'Temporal Cluster Analysis',
        description: 'Rolling temporal windows (1h, 4h, 1d, 5d, 20d, 60d) correlated with corporate earnings and M&A calendars.',
        scope: 'Pre-announcement anomaly detection'
      },
      {
        name: 'Counterparty & Graph Flow Analysis',
        description: 'Circular trading loops, layering sequences, and rapid pass-through structuring triggers.',
        scope: 'Internal/External counterparty graphs'
      }
    ],
    constraints: [
      'Cannot decrypt end-to-end or access raw customer chats directly (must query CS agent).',
      'Cannot execute autonomous trading halts without Human-in-the-Loop L3 sign-off.',
      'Must maintain sub-second processing latency for high-frequency order flows.'
    ],
    slaLatencyMs: 140,
    status: 'ACTIVE',
    currentLoadPercent: 42,
    messageQueueDepth: 18,
    processedCountToday: 2419080,
    avgConfidence: 0.94
  },
  {
    id: 'CS',
    name: 'Communication Scanner',
    role: 'Omni-Channel NLP & Intent Surveillance Agent',
    description: 'Natural language understanding and behavioral surveillance across emails, Bloomberg chats, Symphony, voice transcripts, and client communications. Detects information leakage, misleading promises, coercion, and off-channel messaging.',
    primaryJurisdictions: ['SEC Rule 17a-4', 'FINRA 2210/3110', 'FCA SYSC 9', 'MiFID II', 'GDPR', 'SEBI LODR'],
    capabilities: [
      {
        name: 'Multilingual Lexicon & Euphemism Detection',
        description: 'Semantic parsing across English, Mandarin, Hindi, Spanish, Japanese, and German.',
        scope: 'Internal chat, client emails, recorded voice logs'
      },
      {
        name: 'Information Barrier (Chinese Wall) Surveillance',
        description: 'Cross-departmental communication tracking between public-side (Research, Sales) and private-side (IBD, M&A).',
        scope: 'Restricted list overlap & deal embargoes'
      },
      {
        name: 'Negative Signal Detection (Gaps & Off-Channel)',
        description: 'Detects anomalous absence of business communications on monitored channels during high trading volume.',
        scope: 'Trader activity vs communication entropy'
      },
      {
        name: 'Legal Privilege & Privacy Redaction Engine',
        description: 'Zero-knowledge identification of attorney-client privilege and GDPR personal data.',
        scope: 'Automated redaction prior to evidence packaging'
      }
    ],
    constraints: [
      'Cannot independently waive legal privilege or inspect attorney work-product.',
      'Must enforce GDPR/CCPA data retention boundaries.',
      'Voice analysis operates strictly on high-fidelity automated speech transcripts.'
    ],
    slaLatencyMs: 380,
    status: 'ACTIVE',
    currentLoadPercent: 58,
    messageQueueDepth: 34,
    processedCountToday: 852410,
    avgConfidence: 0.91
  },
  {
    id: 'RU',
    name: 'Regulatory Update Tracker',
    role: 'Global Horizon Scanning & Policy Adaptation Agent',
    description: 'Autonomous ingestion, parsing, and impact analysis of regulatory changes, enforcement actions, and circulars across 23 global regulators. Manages cross-jurisdictional conflicts and calibrates monitoring rules.',
    primaryJurisdictions: ['SEC', 'FINRA', 'OCC', 'FCA', 'ECB', 'MAS', 'HKMA', 'SEBI', 'RBI', 'OFAC'],
    capabilities: [
      {
        name: 'Multi-Regulator Feed Ingestion',
        description: 'Continuous monitoring of official gazettes, Federal Register, SEC EDGAR, SEBI circulars, and RBI master directions.',
        scope: '23 global regulatory authorities'
      },
      {
        name: 'Automated Impact & Policy Gap Mapping',
        description: 'Semantic mapping of new statutory rules to Meridian internal policies and surveillance rulesets.',
        scope: 'Policy delta & code calibration triggers'
      },
      {
        name: 'Cross-Jurisdictional Conflict Matrix Engine',
        description: 'Detects contradictory regulatory obligations (e.g., EMIR vs Singapore MAS privacy rules).',
        scope: 'Cross-border harmonization'
      },
      {
        name: 'Enforcement Precedent Calibration',
        description: 'Ingests historical penalty precedents to dynamically calibrate agent detection sensitivity thresholds.',
        scope: '10-year global enforcement database'
      }
    ],
    constraints: [
      'Cannot issue binding legal interpretations of ambiguous statutory text.',
      'Rule changes require Compliance Director validation before production deployment.',
      'Limited to official and authenticated regulatory repositories.'
    ],
    slaLatencyMs: 620,
    status: 'ACTIVE',
    currentLoadPercent: 29,
    messageQueueDepth: 5,
    processedCountToday: 1420,
    avgConfidence: 0.96
  },
  {
    id: 'RG',
    name: 'Report Generator',
    role: 'Audit-Grade Evidence Synthesis & Filing Agent',
    description: 'Compiles, verifies, and packages multi-agent compliance intelligence into auditable reports, board presentations, and automated regulatory filing packages (SAR, STR, Form 13F, TRACE, XBRL).',
    primaryJurisdictions: ['FinCEN (US)', 'FIU-IND (India)', 'FCA (UK)', 'MAS (Singapore)', 'SEC'],
    capabilities: [
      {
        name: 'Event-Triggered Immediate Filing Packs (<15 min SLA)',
        description: 'Rapid synthesis of trade and chat evidence into FinCEN SAR and FIU-IND STR electronic formats.',
        scope: 'High-severity regulatory incident filing'
      },
      {
        name: 'Multi-Audience Contextual Adaptation',
        description: 'Adapts technical depth for Board Risk Committees, Senior Management, Operations, or Regulatory Examiners.',
        scope: 'Executive vs Operational vs Regulatory profiles'
      },
      {
        name: 'Cross-Agent Evidence Cryptographic Dossier',
        description: 'Compiles cryptographic SHA-256 hash chains linking trades, chats, and policy updates.',
        scope: 'Tamper-evident legal discovery packages'
      },
      {
        name: 'Scheduled Regulatory Obligation Engine',
        description: 'Automated daily, weekly, monthly, and quarterly compliance attestation reports.',
        scope: 'MRA/MRIA tracking & audit dashboards'
      }
    ],
    constraints: [
      'Cannot execute direct regulatory electronic submissions without Dual Sign-Off (HITL L3/L4).',
      'Report templates strictly governed by versioned schemas.',
      'Cannot disclose privileged communications in external filing packages.'
    ],
    slaLatencyMs: 450,
    status: 'ACTIVE',
    currentLoadPercent: 36,
    messageQueueDepth: 8,
    processedCountToday: 12400,
    avgConfidence: 0.98
  }
];
