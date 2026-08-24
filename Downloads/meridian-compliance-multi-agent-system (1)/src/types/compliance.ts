export type AgentId = 'TM' | 'CS' | 'RU' | 'RG' | 'SA' | 'RP';

export type MessageType = 'ALERT' | 'QUERY' | 'RESPONSE' | 'UPDATE' | 'HEARTBEAT' | 'ESCALATION';

export type PriorityLevel = 1 | 2 | 3 | 4 | 5; // 1=CRITICAL, 2=HIGH, 3=MEDIUM, 4=LOW, 5=INFORMATIONAL

export type AuditClassification = 'REGULATORY' | 'OPERATIONAL' | 'DIAGNOSTIC';

export type AlertSeverity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFORMATIONAL' | 'NO_ALERT';

export type EscalationTier = 'TIER_1_ANALYST' | 'TIER_2_SENIOR' | 'TIER_3_MANAGER' | 'TIER_4_CCO_BOARD';

export interface InterAgentMessage {
  message_id: string;
  protocol_version: string;
  timestamp: string;
  sender_agent_id: AgentId;
  recipient_agent_id: AgentId | AgentId[];
  message_type: MessageType;
  priority: PriorityLevel;
  correlation_id?: string;
  trace_id: string;
  payload_schema: string;
  payload: Record<string, any>;
  confidence_score?: number;
  ttl_seconds: number;
  retry_count: number;
  audit_classification: AuditClassification;
  sender_signature: string;
  nonce: string;
}

export interface AgentDefinition {
  id: AgentId;
  name: string;
  role: string;
  description: string;
  primaryJurisdictions: string[];
  capabilities: {
    name: string;
    description: string;
    scope: string;
  }[];
  constraints: string[];
  slaLatencyMs: number;
  status: 'ACTIVE' | 'DEGRADED' | 'STANDBY';
  currentLoadPercent: number;
  messageQueueDepth: number;
  processedCountToday: number;
  avgConfidence: number;
}

export interface ComplianceScenario {
  id: string; // CS-01 .. CS-20
  title: string;
  category: 'Trading Operations' | 'Communication Surveillance' | 'Regulatory Change' | 'Lending & Conduct' | 'Complex Multi-Agent';
  complexity: 'Low' | 'Medium' | 'High' | 'Very High';
  agentsRequired: AgentId[];
  expectedAlert: AlertSeverity;
  description: string;
  backgroundFactPattern: string;
  applicableRegulations: {
    body: string;
    regulation: string;
    jurisdiction: string;
    requirement: string;
  }[];
  simulationData: {
    transactionData?: Array<{
      id: string;
      timestamp: string;
      instrument: string;
      type: string;
      quantity: number;
      price: number;
      venue: string;
      account: string;
      flags?: string[];
    }>;
    communicationData?: Array<{
      id: string;
      timestamp: string;
      sender: string;
      recipient: string;
      channel: string;
      content: string;
      sentiment: string;
      flags?: string[];
    }>;
    regulatoryFeed?: {
      source: string;
      effectiveDate: string;
      title: string;
      impactSummary: string;
    };
  };
  stepByStepTrace: {
    step: number;
    title: string;
    agent: AgentId;
    action: string;
    messageGenerated?: Partial<InterAgentMessage>;
    confidence: number;
    evidenceFound: string[];
    timestampOffset: string;
  }[];
  consensusResult: {
    method: 'Dempster-Shafer' | 'Bayesian Updating' | 'Weighted Authority';
    massBeliefs?: Record<string, number>;
    conflictCoefficientK?: number;
    posteriorProbability?: number;
    resolvedOutcome: AlertSeverity;
    rationale: string;
  };
  escalationPlan: {
    tier: EscalationTier;
    targetRole: string;
    slaMinutes: number;
    dualSignOffRequired: boolean;
    recommendedActions: string[];
    filingRequired?: 'SAR' | 'STR' | 'CTR' | 'Form N-PORT' | 'Form 13F' | 'None';
  };
  generatedReport: {
    reportType: string;
    targetAudience: 'Board Risk Committee' | 'Senior Management' | 'Operations' | 'Regulator (SEC/FCA/SEBI/FinCEN)';
    summary: string;
    evidenceDossierCount: number;
    regulatoryFilingDraft: string;
  };
  auditTrailEntries: Array<{
    logId: string;
    category: string;
    severity: string;
    event: string;
    actor: string;
    tamperHash: string;
    prevHash: string;
  }>;
  isFalsePositiveTest?: boolean;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  sequenceNumber: number;
  category: 'Agent Lifecycle' | 'Detection Events' | 'Communication Events' | 'Escalation Events' | 'Human Decision Events' | 'Report Generation' | 'System Performance' | 'Security Events';
  severity: 'DEBUG' | 'INFO' | 'WARN' | 'ALERT' | 'CRITICAL';
  actor: string;
  action: string;
  traceId: string;
  payloadSummary: string;
  retentionYears: number;
  prevHash: string;
  currentHash: string;
  signature: string;
}

export interface ReviewBoardScore {
  stakeholder: 'Regulatory Affairs Director' | 'Chief Technology Officer' | 'Head of Trading' | 'General Counsel' | 'External Auditor';
  background: string;
  focus: string;
  score: number; // Max 200
  maxScore: number;
  status: 'APPROVED' | 'CONDITIONAL' | 'FLAGGED';
  comments: string[];
  keyFeedback: string;
}

export interface AchievementBadge {
  id: string;
  name: string;
  icon: string;
  requirement: string;
  significance: string;
  unlocked: boolean;
  progressText: string;
}

export interface DeliberateErrorFinding {
  id: string;
  location: string;
  plantedError: string;
  correction: string;
  authoritativeCitation: string;
  discovered: boolean;
}
