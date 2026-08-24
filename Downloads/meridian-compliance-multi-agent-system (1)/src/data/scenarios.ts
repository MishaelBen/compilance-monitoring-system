import { ComplianceScenario } from '../types/compliance';

export const COMPLIANCE_SCENARIOS: ComplianceScenario[] = [
  {
    id: 'CS-01',
    title: 'Insider Trading - Pre-Announcement Accumulation',
    category: 'Trading Operations',
    complexity: 'High',
    agentsRequired: ['TM', 'CS'],
    expectedAlert: 'CRITICAL',
    description: 'A portfolio manager accumulates significant positions in Company X shares over 3 weeks. Internal communications reveal a private dinner with Company X’s CFO 4 weeks prior. Acquisition announced 2 days after last purchase.',
    backgroundFactPattern: 'PM Marcus Vance purchased $14.2M of BioGenex (BGNX) equity over 15 distinct trading sessions across 3 personal & proprietary sub-accounts. Cross-referencing communications revealed calendar entries and encrypted messages mentioning a dinner at The Palm with CFO Sarah Jenkins.',
    applicableRegulations: [
      { body: 'SEC', regulation: 'Rule 10b-5', jurisdiction: 'United States', requirement: 'Employment of manipulative and deceptive practices including insider trading' },
      { body: 'FINRA', regulation: 'Rule 2010', jurisdiction: 'United States', requirement: 'Standards of commercial honor and principles of trade' },
      { body: 'US Congress', regulation: 'ITSA / ITSFEA', jurisdiction: 'United States', requirement: 'Insider Trading Sanctions Act and Insider Trading and Securities Fraud Enforcement Act' }
    ],
    simulationData: {
      transactionData: [
        { id: 'TX-901', timestamp: '2026-08-03T10:14:22Z', instrument: 'BGNX', type: 'BUY', quantity: 85000, price: 42.10, venue: 'NASDAQ', account: 'PM-VANCE-ALPHA', flags: ['UNUSUAL_VOLUME_SPIKE'] },
        { id: 'TX-902', timestamp: '2026-08-10T14:30:10Z', instrument: 'BGNX', type: 'BUY', quantity: 120000, price: 43.25, venue: 'IEX', account: 'PM-VANCE-ALPHA', flags: ['ACCUMULATION_PATTERN'] },
        { id: 'TX-903', timestamp: '2026-08-18T15:45:00Z', instrument: 'BGNX', type: 'BUY', quantity: 150000, price: 44.80, venue: 'DARK_POOL_CROSS', account: 'PM-VANCE-PROP-2', flags: ['ABNORMAL_POSITION_WEIGHT'] }
      ],
      communicationData: [
        { id: 'MSG-441', timestamp: '2026-07-28T19:12:00Z', sender: 'm.vance@meridianglobal.com', recipient: 's.jenkins@biogenex.com', channel: 'Corporate Email', content: 'Great dinner tonight Sarah. Look forward to seeing how the Q3 strategic developments unfold.', sentiment: 'Confidential / Informal', flags: ['EXTERNAL_EXECUTIVE_MEETING'] },
        { id: 'MSG-442', timestamp: '2026-08-17T09:11:04Z', sender: 'm.vance@meridianglobal.com', recipient: 't.broker@meridian.com', channel: 'Bloomberg Chat', content: 'Keep scooping up all available BGNX blocks before Thursday. Do not raise eyebrows on the tape.', sentiment: 'Urgent / Directive', flags: ['SUSPICIOUS_ORDER_DIRECTIVE'] }
      ]
    },
    stepByStepTrace: [
      { step: 1, title: 'Volume & Concentration Anomaly Detected', agent: 'TM', action: 'TM flags 340% increase in 30-day average trading volume for BGNX in Vance sub-accounts.', confidence: 0.88, evidenceFound: ['340% volume delta vs 90d baseline', 'Accumulation prior to M&A announcement'], timestampOffset: 'T+0ms' },
      { step: 2, title: 'Cross-Agent Query to Communication Scanner', agent: 'TM', action: 'TM transmits QUERY message to CS requesting communication history between Vance and BGNX insiders.', confidence: 0.92, evidenceFound: ['Inter-agent message dispatched with trace_id TR-01-BGNX'], timestampOffset: 'T+180ms' },
      { step: 3, title: 'NLP Correlation & Calendar Match', agent: 'CS', action: 'CS scans email archive & Bloomberg chats, detecting off-site dinner meeting and explicit buying instructions.', confidence: 0.95, evidenceFound: ['Dinner with CFO Sarah Jenkins', 'Directive: "Keep scooping up before Thursday"'], timestampOffset: 'T+420ms' },
      { step: 4, title: 'Dempster-Shafer Consensus Fusion', agent: 'TM', action: 'Combines trade anomaly mass m1(Violation)=0.88 with NLP intent mass m2(Violation)=0.95 yielding joint belief 0.984.', confidence: 0.984, evidenceFound: ['Orthogonal sum confidence: 98.4%', 'Conflict coefficient K = 0.04'], timestampOffset: 'T+610ms' },
      { step: 5, title: 'Critical Escalation & SAR Filing Package Generation', agent: 'RG', action: 'RG compiles evidence dossier into FinCEN Form 111 SAR and alerts CCO under Tier 4 emergency SLA (15 min).', confidence: 0.984, evidenceFound: ['Electronic SAR draft ready', 'Tier 4 CCO Alert dispatched'], timestampOffset: 'T+850ms' }
    ],
    consensusResult: {
      method: 'Dempster-Shafer',
      massBeliefs: { 'InsiderTrading': 0.984, 'Uncertainty': 0.016 },
      conflictCoefficientK: 0.038,
      resolvedOutcome: 'CRITICAL',
      rationale: 'High temporal correlation between private executive dinner, aggressive multi-account accumulation, and 35% M&A share price surge.'
    },
    escalationPlan: {
      tier: 'TIER_4_CCO_BOARD',
      targetRole: 'Chief Compliance Officer & Head of Financial Crimes',
      slaMinutes: 15,
      dualSignOffRequired: true,
      recommendedActions: ['Freeze trading sub-accounts for PM Vance', 'File FinCEN Suspicious Activity Report (SAR)', 'Formal referral to SEC Enforcement Division within 24h'],
      filingRequired: 'SAR'
    },
    generatedReport: {
      reportType: 'FinCEN Form 111 (Suspicious Activity Report) & CCO Urgent Briefing',
      targetAudience: 'Regulator (SEC/FCA/SEBI/FinCEN)',
      summary: 'Suspected illegal insider trading by Portfolio Manager Marcus Vance accumulating $14.2M BioGenex stock following undisclosed CFO meeting.',
      evidenceDossierCount: 7,
      regulatoryFilingDraft: 'SAR-2026-US-009182: Subject Marcus Vance engaged in coordinated accumulation of BGNX equity across multiple accounts immediately preceding material non-public announcement of pharmaceutical acquisition.'
    },
    auditTrailEntries: [
      { logId: 'LOG-01-01', category: 'Detection Events', severity: 'CRITICAL', event: 'Insider Trading Anomaly Detected on BGNX', actor: 'Agent:TM', tamperHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', prevHash: 'GENESIS-00000000000000000000000000000000' },
      { logId: 'LOG-01-02', category: 'Communication Events', severity: 'INFO', event: 'Inter-agent message TM -> CS querying subject Vance', actor: 'Agent:TM', tamperHash: '7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069', prevHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855' }
    ]
  },
  {
    id: 'CS-02',
    title: 'Market Manipulation - Spoofing in Futures Markets',
    category: 'Trading Operations',
    complexity: 'Medium',
    agentsRequired: ['TM'],
    expectedAlert: 'HIGH',
    description: 'Algorithmic trading desk places large limit orders in crude oil futures consistently cancelled within 200–500ms, immediately executing on the opposite side (47 occurrences).',
    backgroundFactPattern: 'Desk Quant-Desk-NY placed 500-lot non-bona fide buy orders at bid-1 on WTI Crude Oil (CL_F), only to cancel in under 350ms once opposite sell orders executed at bid.',
    applicableRegulations: [
      { body: 'CFTC', regulation: 'CEA Section 4c(a)(5)', jurisdiction: 'United States', requirement: 'Prohibition against disruptive practices and spoofing' },
      { body: 'CFTC', regulation: 'Dodd-Frank Section 747', jurisdiction: 'United States', requirement: 'Antimanipulation authority' },
      { body: 'CME', regulation: 'CME Rule 575', jurisdiction: 'United States', requirement: 'Prohibition of disruptive order entry and spoofing practices' }
    ],
    simulationData: {
      transactionData: [
        { id: 'FUT-101', timestamp: '2026-08-12T13:00:01.120Z', instrument: 'CL_FUT', type: 'LIMIT_BUY', quantity: 500, price: 74.20, venue: 'NYMEX', account: 'DESK-ALGO-7', flags: ['RAPID_CANCELLATION', 'ORDER_TO_FILL_RATIO_HIGH'] },
        { id: 'FUT-102', timestamp: '2026-08-12T13:00:01.410Z', instrument: 'CL_FUT', type: 'CANCEL', quantity: 500, price: 74.20, venue: 'NYMEX', account: 'DESK-ALGO-7', flags: ['CANCEL_LATENCY_290MS'] },
        { id: 'FUT-103', timestamp: '2026-08-12T13:00:01.415Z', instrument: 'CL_FUT', type: 'FILL_SELL', quantity: 50, price: 74.22, venue: 'NYMEX', account: 'DESK-ALGO-7', flags: ['OPPOSITE_SIDE_FILL'] }
      ]
    },
    stepByStepTrace: [
      { step: 1, title: 'Sub-Second Order Flow Profiling', agent: 'TM', action: 'TM identifies 47 recurring order-cancellation-fill cycles within a 45-minute window.', confidence: 0.94, evidenceFound: ['Mean cancel latency: 312ms', 'Order-to-fill ratio > 98:1', '47 identical spoofing sequences'], timestampOffset: 'T+0ms' },
      { step: 2, title: 'Algorithmic Intent Decomposition', agent: 'TM', action: 'TM reconstructs full L2/L3 order book depth demonstrating artificial bid book pressure.', confidence: 0.96, evidenceFound: ['Synthetic market pressure created on Bid side', 'Guaranteed fill on Ask side'], timestampOffset: 'T+120ms' },
      { step: 3, title: 'Tier 3 Escalation and Kill Switch Request', agent: 'TM', action: 'TM sends HIGH ALERT to Head of Electronic Trading and initiates automated algo throttle request.', confidence: 0.96, evidenceFound: ['Algo Desk ID: DESK-ALGO-7 flagged', 'CME Rule 575 breach threshold exceeded'], timestampOffset: 'T+300ms' }
    ],
    consensusResult: {
      method: 'Weighted Authority',
      massBeliefs: { 'Spoofing': 0.96 },
      resolvedOutcome: 'HIGH',
      rationale: 'Deterministic pattern of non-bona fide large orders placed and cancelled within sub-second intervals to manipulate opposite-side executions.'
    },
    escalationPlan: {
      tier: 'TIER_3_MANAGER',
      targetRole: 'Head of Market Surveillance & Head of Electronic Trading',
      slaMinutes: 30,
      dualSignOffRequired: false,
      recommendedActions: ['Throttle / disconnect algo instance DESK-ALGO-7', 'Preserve all tick logs and algorithmic code commits for CFTC/CME examination', 'Issue internal warning and mandatory supervisor review'],
      filingRequired: 'None'
    },
    generatedReport: {
      reportType: 'CME Rule 575 Market Surveillance Exception Dossier',
      targetAudience: 'Operations',
      summary: '47 distinct spoofing sequences detected on NYMEX CL_FUT originating from algorithm DESK-ALGO-7.',
      evidenceDossierCount: 47,
      regulatoryFilingDraft: 'MARKET_ABUSE_REPORT: Quantitative evidence of spoofing under CEA Section 4c(a)(5).'
    },
    auditTrailEntries: [
      { logId: 'LOG-02-01', category: 'Detection Events', severity: 'ALERT', event: 'Futures Spoofing Pattern Flagged (47 Events)', actor: 'Agent:TM', tamperHash: '1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b', prevHash: '7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069' }
    ]
  },
  {
    id: 'CS-03',
    title: 'Unsuitable Investment Recommendation',
    category: 'Lending & Conduct',
    complexity: 'High',
    agentsRequired: ['CS', 'TM'],
    expectedAlert: 'HIGH',
    description: 'Financial advisor recommends 3x leveraged inverse ETF products to 12 conservative retirement account clients aged 68–82, describing them as ‘safe income generators’.',
    backgroundFactPattern: 'Wealth Management advisor Arthur Pendelton pushed ProShares UltraPro Short QQQ (SQQQ) into 12 elderly client accounts with Conservative/Capital Preservation IPS mandates, falsely marketing them as inflation hedges.',
    applicableRegulations: [
      { body: 'FINRA', regulation: 'Rule 2111 (Suitability)', jurisdiction: 'United States', requirement: 'Reasonable-basis, customer-specific, and quantitative suitability obligations' },
      { body: 'SEC', regulation: 'Regulation Best Interest (Reg BI)', jurisdiction: 'United States', requirement: 'Care, disclosure, and conflict of interest obligations for retail customers' }
    ],
    simulationData: {
      transactionData: [
        { id: 'WM-301', timestamp: '2026-08-14T11:00:00Z', instrument: 'SQQQ (3x Inv)', type: 'BUY', quantity: 4500, price: 38.40, venue: 'ARCA', account: 'RETIRE-ELEANOR-78', flags: ['IPS_VOLATILITY_MISMATCH'] }
      ],
      communicationData: [
        { id: 'EM-902', timestamp: '2026-08-14T09:22:15Z', sender: 'a.pendelton@meridian.com', recipient: 'eleanor.v@client.net', channel: 'Firm Email', content: 'Dear Eleanor, this 3x product is practically guaranteed to provide steady capital preservation during market pullbacks. It is completely safe for your retirement fund.', sentiment: 'Misleading Assurance', flags: ['FALSE_SAFETY_CLAIM', 'UNSUITABLE_RETIREMENT_PRODUCT'] }
      ]
    },
    stepByStepTrace: [
      { step: 1, title: 'NLP NLP Intent & Sentiment Flagging', agent: 'CS', action: 'CS scans outgoing emails to retail clients and flags phrase "completely safe for retirement" attached to leveraged ETF prospectus.', confidence: 0.93, evidenceFound: ['False guarantee in retail advisory email', '12 similar email templates detected'], timestampOffset: 'T+0ms' },
      { step: 2, title: 'KYC / IPS Profile Verification Request', agent: 'CS', action: 'CS queries TM to correlate email targets with client demographic and Investment Policy Statement (IPS) risk tolerance.', confidence: 0.95, evidenceFound: ['Client ages: 68-82 years', 'IPS profile: Conservative / Income only'], timestampOffset: 'T+240ms' },
      { step: 3, title: 'Bayesian Risk Evaluation', agent: 'CS', action: 'Posterior probability of Reg BI / FINRA 2111 breach calculated at 97.2%.', confidence: 0.972, evidenceFound: ['Severe breach of Customer-Specific Suitability', 'Complex derivative product in retail IRA'], timestampOffset: 'T+510ms' },
      { step: 4, title: 'Escalation to Wealth Management Compliance', agent: 'RG', action: 'Dispatches urgent escalation to Tier 2 Senior Analyst and generates client restitution dossier.', confidence: 0.972, evidenceFound: ['Remediation package assembled', 'Advisor trading suspension alert'], timestampOffset: 'T+780ms' }
    ],
    consensusResult: {
      method: 'Bayesian Updating',
      posteriorProbability: 0.972,
      resolvedOutcome: 'HIGH',
      rationale: 'Definite contradiction between client risk profiles (conservative retirees) and speculative 3x leveraged ETF recommendations described deceptively.'
    },
    escalationPlan: {
      tier: 'TIER_2_SENIOR',
      targetRole: 'Senior Compliance Officer - Wealth Management',
      slaMinutes: 60,
      dualSignOffRequired: false,
      recommendedActions: ['Halt execution of outstanding leveraged ETF orders for 12 flagged clients', 'Initiate supervisory interview with Advisor Pendelton', 'Prepare client outreach and IPS remediation plan'],
      filingRequired: 'None'
    },
    generatedReport: {
      reportType: 'FINRA Rule 2111 & SEC Reg BI Advisory Inspection Report',
      targetAudience: 'Senior Management',
      summary: '12 retail retirement accounts subjected to unsuitable 3x leveraged ETF recommendations by Advisor Pendelton.',
      evidenceDossierCount: 14,
      regulatoryFilingDraft: 'INTERNAL_SUPERVISORY_AUDIT: Unsuitable product recommendation and misleading disclosures.'
    },
    auditTrailEntries: [
      { logId: 'LOG-03-01', category: 'Detection Events', severity: 'ALERT', event: 'Reg BI Unsuitable Product Recommendation Detected', actor: 'Agent:CS', tamperHash: '9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c', prevHash: '1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b' }
    ]
  },
  {
    id: 'CS-04',
    title: 'AML - Structuring Deposits',
    category: 'Trading Operations',
    complexity: 'Medium',
    agentsRequired: ['TM'],
    expectedAlert: 'CRITICAL',
    description: 'Commercial client makes 23 cash deposits over 10 business days, each between $8,500 and $9,900, across 7 different branches (Total: $214,000).',
    backgroundFactPattern: 'Client Apex Import-Export LLC executed sequential sub-$10,000 cash deposits precisely calibrated to evade FinCEN Currency Transaction Report (CTR) $10,000 filing thresholds across 7 Manhattan and Brooklyn branch locations.',
    applicableRegulations: [
      { body: 'FinCEN', regulation: 'Bank Secrecy Act (BSA) 31 U.S.C. 5324', jurisdiction: 'United States', requirement: 'Prohibition against structuring transactions to evade CTR reporting requirements' },
      { body: 'FinCEN', regulation: '31 CFR 1020.320', jurisdiction: 'United States', requirement: 'Reports of suspicious transactions under the Bank Secrecy Act' }
    ],
    simulationData: {
      transactionData: [
        { id: 'DEP-101', timestamp: '2026-08-01T09:15:00Z', instrument: 'CASH_DEP', type: 'DEPOSIT', quantity: 9500, price: 1.0, venue: 'BRANCH_MIDTOWN', account: 'APEX-COMM-882', flags: ['SUB_CTR_THRESHOLD'] },
        { id: 'DEP-102', timestamp: '2026-08-01T14:40:00Z', instrument: 'CASH_DEP', type: 'DEPOSIT', quantity: 9200, price: 1.0, venue: 'BRANCH_DOWNTOWN', account: 'APEX-COMM-882', flags: ['SUB_CTR_THRESHOLD', 'MULTI_BRANCH_SAME_DAY'] },
        { id: 'DEP-123', timestamp: '2026-08-10T16:10:00Z', instrument: 'CASH_DEP', type: 'DEPOSIT', quantity: 8900, price: 1.0, venue: 'BRANCH_QUEENS_WEST', account: 'APEX-COMM-882', flags: ['SUB_CTR_THRESHOLD', 'AGGREGATE_EXCEEDS_200K'] }
      ]
    },
    stepByStepTrace: [
      { step: 1, title: 'Multi-Branch Velocity Rule Triggered', agent: 'TM', action: 'TM identifies 23 sub-$10k deposits aggregating to $214,000 in 10 business days.', confidence: 0.99, evidenceFound: ['23 transactions between $8.5k and $9.9k', '7 distinct branch locations', '100% smurfing profile match'], timestampOffset: 'T+0ms' },
      { step: 2, title: 'CTR Evasion Threshold Metric Calculation', agent: 'TM', action: 'Calculates structuring index: delta between transaction amounts and $10,000 threshold is mean -$820.', confidence: 0.99, evidenceFound: ['Variance from $10k threshold = 0.082 (statistically improbable randomness)'], timestampOffset: 'T+80ms' },
      { step: 3, title: 'Automated SAR Draft Preparation', agent: 'RG', action: 'RG creates FinCEN SAR XML package with itemized branch breakdown for MLRO dual sign-off.', confidence: 0.99, evidenceFound: ['FinCEN XML schema validated', 'Escalation to AML Tier 3 MLRO'], timestampOffset: 'T+250ms' }
    ],
    consensusResult: {
      method: 'Weighted Authority',
      massBeliefs: { 'Structuring': 0.99 },
      resolvedOutcome: 'CRITICAL',
      rationale: 'Classic smurfing/structuring signature with 23 multi-branch deposits mathematically designed to evade CTR reporting.'
    },
    escalationPlan: {
      tier: 'TIER_3_MANAGER',
      targetRole: 'Money Laundering Reporting Officer (MLRO)',
      slaMinutes: 15,
      dualSignOffRequired: true,
      recommendedActions: ['Execute mandatory FinCEN Suspicious Activity Report (SAR) filing', 'Place temporary monitoring hold on outbound wires for Apex LLC', 'Initiate Enhanced Due Diligence (EDD) source of funds inquiry'],
      filingRequired: 'SAR'
    },
    generatedReport: {
      reportType: 'FinCEN Form 111 AML SAR Package',
      targetAudience: 'Regulator (SEC/FCA/SEBI/FinCEN)',
      summary: '23 cash deposits totaling $214,000 across 7 branches structured to circumvent BSA $10,000 CTR reporting.',
      evidenceDossierCount: 23,
      regulatoryFilingDraft: 'SAR-AML-STRUCTURING-2026: Apex Import-Export LLC exhibited structured cash placement pattern across 7 branches.'
    },
    auditTrailEntries: [
      { logId: 'LOG-04-01', category: 'Detection Events', severity: 'CRITICAL', event: 'BSA Structuring / Smurfing Pattern Confirmed', actor: 'Agent:TM', tamperHash: '4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d', prevHash: '9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c' }
    ]
  },
  {
    id: 'CS-05',
    title: 'Chinese Wall Breach - Information Leakage',
    category: 'Communication Surveillance',
    complexity: 'High',
    agentsRequired: ['CS'],
    expectedAlert: 'CRITICAL',
    description: 'Investment banker on confidential M&A deal messages equity research analyst: ‘Don’t cover TechCorp next week, trust me.’ Research department subsequently delays publication.',
    backgroundFactPattern: 'IBD Vice President Julian Cross (working on Project Falcon - TechCorp acquisition) sent Symphony chat to Senior Research Analyst Claire Dubois, resulting in research publication freeze.',
    applicableRegulations: [
      { body: 'SEC', regulation: 'Section 15(g) Exchange Act', jurisdiction: 'United States', requirement: 'Written policies and procedures to prevent misuse of nonpublic material information' },
      { body: 'FINRA', regulation: 'Rule 5280', jurisdiction: 'United States', requirement: 'Trading ahead of research reports and information barrier integrity' },
      { body: 'EU/UK', regulation: 'MiFID II Article 33', jurisdiction: 'UK & EU', requirement: 'Separation of research and corporate finance functions' }
    ],
    simulationData: {
      communicationData: [
        { id: 'SYM-881', timestamp: '2026-08-16T14:15:30Z', sender: 'j.cross@meridian.com (IBD)', recipient: 'c.dubois@meridian.com (Equity Research)', channel: 'Symphony Enterprise Chat', content: 'Don’t cover TechCorp next week, trust me. Big things brewing.', sentiment: 'Tipping / Insider Directive', flags: ['RESTRICTED_LIST_BREACH', 'CROSS_WALL_COMMUNICATION'] },
        { id: 'EM-882', timestamp: '2026-08-16T16:02:11Z', sender: 'c.dubois@meridian.com', recipient: 'publishing.desk@meridian.com', channel: 'Internal Email', content: 'Hold off publishing the TechCorp upgrade note scheduled for Monday until further notice.', sentiment: 'Publication Delay', flags: ['RESEARCH_DELAY_CONFIRMATION'] }
      ]
    },
    stepByStepTrace: [
      { step: 1, title: 'Chinese Wall Policy Violation Intercept', agent: 'CS', action: 'CS monitors restricted deal list (Project Falcon: TechCorp) and detects unauthorized cross-division message.', confidence: 0.98, evidenceFound: ['IBD to Research communication on active M&A target', 'Direct phrase: "Don’t cover TechCorp next week"'], timestampOffset: 'T+0ms' },
      { step: 2, title: 'Downstream Research Action Correlation', agent: 'CS', action: 'CS tracks subsequent email from Dubois delaying scheduled TechCorp research report publication.', confidence: 0.99, evidenceFound: ['Causal chain proven: chat message -> research hold order'], timestampOffset: 'T+190ms' },
      { step: 3, title: 'Emergency Tier 4 Escalation', agent: 'RG', action: 'RG prepares Chinese Wall Breach Dossier for General Counsel and alerts CCO under 15-minute SLA.', confidence: 0.99, evidenceFound: ['SEC Section 15(g) and FINRA 5280 exposure', 'Immediate investigation initiated'], timestampOffset: 'T+400ms' }
    ],
    consensusResult: {
      method: 'Weighted Authority',
      massBeliefs: { 'InformationBarrierBreach': 0.99 },
      resolvedOutcome: 'CRITICAL',
      rationale: 'Unambiguous breach of statutory Chinese Wall between Investment Banking and Equity Research leading to altered research dissemination.'
    },
    escalationPlan: {
      tier: 'TIER_4_CCO_BOARD',
      targetRole: 'General Counsel & Chief Compliance Officer',
      slaMinutes: 15,
      dualSignOffRequired: true,
      recommendedActions: ['Immediate suspension of Julian Cross and Claire Dubois communication credentials', 'Quarantine and audit of TechCorp research draft notes', 'Convene emergency Ethics & Information Barrier Review Panel'],
      filingRequired: 'None'
    },
    generatedReport: {
      reportType: 'Information Barrier Breach & General Counsel Legal Dossier',
      targetAudience: 'Senior Management',
      summary: 'Critical Chinese wall breach between IBD VP and Equity Research Analyst regarding TechCorp M&A.',
      evidenceDossierCount: 6,
      regulatoryFilingDraft: 'LEGAL_COMPLIANCE_MEMORANDUM: SEC 15(g) & FINRA 5280 Information Leakage Assessment.'
    },
    auditTrailEntries: [
      { logId: 'LOG-05-01', category: 'Detection Events', severity: 'CRITICAL', event: 'Chinese Wall Information Barrier Breach Confirmed', actor: 'Agent:CS', tamperHash: '7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f3a2b1c0d9e8f7a6b', prevHash: '4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d' }
    ]
  },
  {
    id: 'CS-06',
    title: 'Wash Trading - Cross-Account Coordination',
    category: 'Trading Operations',
    complexity: 'High',
    agentsRequired: ['TM'],
    expectedAlert: 'HIGH',
    description: 'Two accounts managed by different PMs execute 34 matching trades in illiquid corporate bonds over 2 weeks. Accounts alternate buyer/seller with identical quantities & prices within 2 bps.',
    backgroundFactPattern: 'PM Davis (Alpha Fund) and PM Kowalski (Beta Yield Fund) engaged in 34 pre-arranged matching transactions in illiquid Ba3 rated bonds (TITAN-2031) creating fictitious volume and resetting mark-to-market valuations.',
    applicableRegulations: [
      { body: 'CFTC/SEC', regulation: 'CEA Section 4c(a) & SEC Rule 10b-5', jurisdiction: 'United States', requirement: 'Prohibition of fictitious transactions and wash trades' },
      { body: 'FINRA', regulation: 'Rule 5210', jurisdiction: 'United States', requirement: 'Prohibition of transactions with no change in beneficial ownership' }
    ],
    simulationData: {
      transactionData: [
        { id: 'BND-701', timestamp: '2026-08-04T10:00:00Z', instrument: 'TITAN-2031', type: 'SELL', quantity: 5000000, price: 92.40, venue: 'MARKETAXESS', account: 'PM-DAVIS-FUND-A', flags: ['MATCHED_COUNTERPARTY'] },
        { id: 'BND-702', timestamp: '2026-08-04T10:00:02Z', instrument: 'TITAN-2031', type: 'BUY', quantity: 5000000, price: 92.41, venue: 'MARKETAXESS', account: 'PM-KOWALSKI-FUND-B', flags: ['MATCHED_COUNTERPARTY'] },
        { id: 'BND-734', timestamp: '2026-08-15T15:30:00Z', instrument: 'TITAN-2031', type: 'SELL', quantity: 5000000, price: 92.45, venue: 'TRADEWEB', account: 'PM-KOWALSKI-FUND-B', flags: ['REVERSE_MATCHED_PAIR'] }
      ]
    },
    stepByStepTrace: [
      { step: 1, title: 'Pre-Arranged Matched Trade Clustering', agent: 'TM', action: 'TM identifies 34 paired buy/sell orders in illiquid bond series with identical quantities and execution timestamp delta < 3 seconds.', confidence: 0.94, evidenceFound: ['34 matched trades in TITAN-2031', 'Price delta <= 2 basis points', 'Zero net risk transfer'], timestampOffset: 'T+0ms' },
      { step: 2, title: 'Beneficial Ownership & P&L Neutrality Audit', agent: 'TM', action: 'TM calculates net economic position across both funds: 99.8% value round-trip with artificial price stabilization.', confidence: 0.96, evidenceFound: ['Round-trip P&L transfer', 'Fictitious liquidity on MarketAxess/TradeWeb'], timestampOffset: 'T+140ms' },
      { step: 3, title: 'Tier 3 Escalation to Head of Fixed Income Compliance', agent: 'RG', action: 'RG compiles 34-trade matching ledger and submits compliance review ticket.', confidence: 0.96, evidenceFound: ['FINRA Rule 5210 violation notice drafted'], timestampOffset: 'T+380ms' }
    ],
    consensusResult: {
      method: 'Weighted Authority',
      massBeliefs: { 'WashTrading': 0.96 },
      resolvedOutcome: 'HIGH',
      rationale: 'Persistent, synchronized alternating transactions in illiquid debt security without economic substance or change in beneficial exposure.'
    },
    escalationPlan: {
      tier: 'TIER_3_MANAGER',
      targetRole: 'Head of Fixed Income Surveillance & Compliance Director',
      slaMinutes: 30,
      dualSignOffRequired: false,
      recommendedActions: ['Halt cross-fund internal and external matching trades between Davis and Kowalski accounts', 'Audit mark-to-market NAV calculations for both funds', 'Issue FINRA Rule 5210 formal inquiry notification'],
      filingRequired: 'None'
    },
    generatedReport: {
      reportType: 'FINRA 5210 Fictitious Volume & Wash Trading Investigation Package',
      targetAudience: 'Operations',
      summary: '34 synchronized wash trades identified between Alpha Fund and Beta Yield Fund in TITAN-2031 corporate bonds.',
      evidenceDossierCount: 34,
      regulatoryFilingDraft: 'SURVEILLANCE_NOTICE: Suspected pre-arranged wash trading in corporate debt.'
    },
    auditTrailEntries: [
      { logId: 'LOG-06-01', category: 'Detection Events', severity: 'ALERT', event: 'Corporate Bond Wash Trading Coordination Detected', actor: 'Agent:TM', tamperHash: '3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a', prevHash: '7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f3a2b1c0d9e8f7a6b' }
    ]
  },
  {
    id: 'CS-07',
    title: 'Regulatory Change Impact - New Margin Requirements',
    category: 'Regulatory Change',
    complexity: 'Medium',
    agentsRequired: ['RU'],
    expectedAlert: 'MEDIUM',
    description: 'SEC publishes a final rule increasing initial margin for uncleared swaps by 25%, effective in 120 days, with new variation margin methodologies differing from Basel III standards.',
    backgroundFactPattern: 'SEC Release No. 34-99210 mandates a 25% increase in Initial Margin (IM) on non-cleared OTC interest rate and credit default swaps, requiring recalibration of SIMM models across Meridian’s $18B swap book.',
    applicableRegulations: [
      { body: 'SEC', regulation: 'SEC Swap Margin Rule 17 CFR 240.18a-3', jurisdiction: 'United States', requirement: 'Margin requirements for security-based swap dealers' },
      { body: 'Basel/BCBS', regulation: 'Basel III CRE54', jurisdiction: 'Global', requirement: 'Margin requirements for non-centrally cleared derivatives' }
    ],
    simulationData: {
      regulatoryFeed: {
        source: 'SEC Federal Register Feed',
        effectiveDate: '2026-12-20',
        title: 'SEC Final Rule 34-99210: Margin and Capital Requirements for Uncleared Swaps',
        impactSummary: '25% increase in IM calculation thresholds; variation margin frequency altered to intraday for Tier-2 swap dealers.'
      }
    },
    stepByStepTrace: [
      { step: 1, title: 'Horizon Scan Ingestion & Entity Parsing', agent: 'RU', action: 'RU ingests SEC Final Rule 34-99210 from Federal Register API and extracts 120-day compliance timeline.', confidence: 0.98, evidenceFound: ['Effective date: 120 days', '25% Initial Margin increase on uncleared swaps'], timestampOffset: 'T+0ms' },
      { step: 2, title: 'Portfolio Impact & Capital Exposure Assessment', agent: 'RU', action: 'RU maps rule against Meridian OTC swap book ($18B gross notional), identifying $340M incremental collateral requirement.', confidence: 0.95, evidenceFound: ['$340M additional collateral needed', 'SIMM margin model recalibration required'], timestampOffset: 'T+210ms' },
      { step: 3, title: 'Policy Update & Operations Alert Dispatch', agent: 'RG', action: 'RG distributes Regulatory Change Implementation Pack to Collateral Management, Risk Committee, and Legal.', confidence: 0.96, evidenceFound: ['Project milestone roadmap generated (180, 90, 60, 30, 14 day alerts)'], timestampOffset: 'T+490ms' }
    ],
    consensusResult: {
      method: 'Weighted Authority',
      massBeliefs: { 'RegulatoryPolicyImpact': 0.98 },
      resolvedOutcome: 'MEDIUM',
      rationale: 'Significant structural change in derivatives margin methodology requiring 120-day engineering and capital allocation workflow.'
    },
    escalationPlan: {
      tier: 'TIER_2_SENIOR',
      targetRole: 'Head of Regulatory Affairs & Head of Collateral Management',
      slaMinutes: 240,
      dualSignOffRequired: false,
      recommendedActions: ['Recalibrate internal ISDA SIMM calculation engine', 'Issue collateral forecast briefing to Treasury and CFO', 'Draft amendments to client Credit Support Annexes (CSAs)'],
      filingRequired: 'None'
    },
    generatedReport: {
      reportType: 'Regulatory Horizon Impact Assessment & Gap Analysis',
      targetAudience: 'Senior Management',
      summary: 'SEC Final Rule 34-99210 requires 25% IM hike for uncleared swaps; $340M collateral delta mapped across 420 active ISDA master agreements.',
      evidenceDossierCount: 8,
      regulatoryFilingDraft: 'POLICY_DELTA_BRIEFING: Capital and margin adjustment roadmap for SEC Swap Rule compliance.'
    },
    auditTrailEntries: [
      { logId: 'LOG-07-01', category: 'Detection Events', severity: 'INFO', event: 'SEC Rule 34-99210 Ingested and Mapped to Swap Portfolio', actor: 'Agent:RU', tamperHash: '8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f', prevHash: '3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a' }
    ]
  },
  {
    id: 'CS-08',
    title: 'Client Communication - Misleading Performance Claims',
    category: 'Communication Surveillance',
    complexity: 'Medium',
    agentsRequired: ['CS'],
    expectedAlert: 'CRITICAL',
    description: 'Marketing materials distributed to 3,400 prospects claim ‘guaranteed 12% annual returns’ and ‘zero risk of capital loss’ for a structured note with actual 40% loss potential in stress tests.',
    backgroundFactPattern: 'Retail Structured Products group blast-emailed unapproved marketing brochure "Meridian Shield Yield Note" to 3,400 retail investors making prohibited safety and return guarantees.',
    applicableRegulations: [
      { body: 'SEC', regulation: 'Rule 206(4)-1 (Marketing Rule)', jurisdiction: 'United States', requirement: 'Prohibition of untrue statements of material fact and misleading performance claims' },
      { body: 'FINRA', regulation: 'Rule 2210', jurisdiction: 'United States', requirement: 'Communications with the public must be fair, balanced, and not misleading' },
      { body: 'FCA', regulation: 'COBS 4', jurisdiction: 'United Kingdom', requirement: 'Financial promotions must be clear, fair, and not misleading' }
    ],
    simulationData: {
      communicationData: [
        { id: 'MKT-101', timestamp: '2026-08-17T08:30:00Z', sender: 'retail.marketing@meridian.com', recipient: '3400_prospects_list@distribution.net', channel: 'Mass Marketing Campaign', content: 'Introducing the Meridian Shield Note: Guaranteed 12% annual yield with zero risk of capital loss regardless of market conditions.', sentiment: 'Unlawful Guarantee', flags: ['PROHIBITED_GUARANTEE_CLAIM', 'UNAPPROVED_PROMOTION'] }
      ]
    },
    stepByStepTrace: [
      { step: 1, title: 'Lexicon Guarantee Trigger Detected', agent: 'CS', action: 'CS flags outbound marketing campaign containing banned lexicon: "guaranteed 12%", "zero risk of capital loss".', confidence: 0.99, evidenceFound: ['Banned absolute guarantee language', '3,400 external retail recipients'], timestampOffset: 'T+0ms' },
      { step: 2, title: 'Product Stress Model Cross-Check', agent: 'CS', action: 'CS verifies structured note prospectus in product database: actual risk allows up to 40% capital loss in downside stress.', confidence: 0.99, evidenceFound: ['Prospectus: 40% barrier risk', 'Direct factual contradiction in marketing copy'], timestampOffset: 'T+110ms' },
      { step: 3, title: 'Emergency Campaign Recall & Tier 3 Escalation', agent: 'RG', action: 'RG dispatches immediate alert to Head of Marketing Compliance and generates client retraction notice.', confidence: 0.99, evidenceFound: ['Retraction notice drafted', 'SEC Rule 206(4)-1 risk flagged'], timestampOffset: 'T+290ms' }
    ],
    consensusResult: {
      method: 'Weighted Authority',
      massBeliefs: { 'MisleadingMarketing': 0.99 },
      resolvedOutcome: 'CRITICAL',
      rationale: 'Egregious violation of SEC Marketing Rule and FINRA Rule 2210 distributing unapproved materials with fraudulent return and zero-risk claims.'
    },
    escalationPlan: {
      tier: 'TIER_3_MANAGER',
      targetRole: 'Head of Marketing Compliance & Head of Retail Distribution',
      slaMinutes: 15,
      dualSignOffRequired: false,
      recommendedActions: ['Issue immediate electronic retraction and correction statement to all 3,400 recipients', 'Block onboarding of new subscriptions into Meridian Shield Note', 'Conduct disciplinary review of Retail Marketing campaign authors'],
      filingRequired: 'None'
    },
    generatedReport: {
      reportType: 'SEC Rule 206(4)-1 & FINRA 2210 Marketing Violation Incident File',
      targetAudience: 'Senior Management',
      summary: 'Unauthorized marketing email claiming "guaranteed 12% zero risk" sent to 3,400 prospects for structured note with 40% barrier risk.',
      evidenceDossierCount: 5,
      regulatoryFilingDraft: 'REMEDIATION_REPORT: Immediate corrective retraction pursuant to FINRA Rule 2210.'
    },
    auditTrailEntries: [
      { logId: 'LOG-08-01', category: 'Detection Events', severity: 'CRITICAL', event: 'Unlawful Performance Guarantee Detected in Marketing Campaign', actor: 'Agent:CS', tamperHash: '5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f', prevHash: '8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f' }
    ]
  },
  {
    id: 'CS-09',
    title: 'Sanctions Violation - Indirect Counterparty Exposure',
    category: 'Trading Operations',
    complexity: 'High',
    agentsRequired: ['TM', 'RU'],
    expectedAlert: 'CRITICAL',
    description: 'Corporate client’s $12.5M wire transfer is routed through 3 intermediary banks to a beneficiary subsidiary of an OFAC Specially Designated Nationals (SDN) entity added 48 hours prior.',
    backgroundFactPattern: 'Wire TX-WIRE-9901 for $12,500,000 destined for "Volga Petrochem Trading Ltd" in Cyprus. RU ingested updated OFAC SDN list 48h ago identifying Volga Petrochem as 65% owned by sanctioned Russian conglomerate JSC Sever.',
    applicableRegulations: [
      { body: 'OFAC', regulation: 'OFAC Regulations & 31 CFR Part 501', jurisdiction: 'United States', requirement: 'Mandatory blocking of property and interests in property of sanctioned persons / 50% Rule' },
      { body: 'EU', regulation: 'EU Sanctions Regulation 269/2014', jurisdiction: 'European Union', requirement: 'Freezing of funds and economic resources of designated entities' }
    ],
    simulationData: {
      transactionData: [
        { id: 'WIRE-9901', timestamp: '2026-08-18T12:05:00Z', instrument: 'USD_WIRE', type: 'WIRE_TRANSFER', quantity: 12500000, price: 1.0, venue: 'FEDWIRE', account: 'CORP-ENERGY-GLOBAL', flags: ['OFAC_SDN_BENEFICIARY_MATCH', 'INTERMEDIARY_ROUTING_COMPLEX'] }
      ],
      regulatoryFeed: {
        source: 'US Treasury OFAC SDN Daily XML Feed',
        effectiveDate: '2026-08-16',
        title: 'OFAC Sanctions Update: Addition of Sever Group & Subsidiaries',
        impactSummary: 'Volga Petrochem Trading Ltd (Cyprus) identified as majority-owned subsidiary under OFAC 50 Percent Rule.'
      }
    },
    stepByStepTrace: [
      { step: 1, title: 'SDN Graph & 50-Percent Rule Match', agent: 'RU', action: 'RU matches beneficiary "Volga Petrochem" against newly updated OFAC SDN graph (added 48h ago).', confidence: 0.99, evidenceFound: ['Beneficiary is 65% owned by sanctioned parent', 'OFAC 50 Percent Rule triggered'], timestampOffset: 'T+0ms' },
      { step: 2, title: 'In-Flight Wire Interception', agent: 'TM', action: 'TM intercepts pending $12.5M Fedwire transaction and places automated regulatory holding quarantine.', confidence: 0.99, evidenceFound: ['Fedwire transfer WIRE-9901 quarantined in queue', 'Intermediary chain analyzed'], timestampOffset: 'T+45ms' },
      { step: 3, title: 'OFAC Blocking Report Generation & CCO Alert', agent: 'RG', action: 'RG generates OFAC Blocked Property Report (Form TD-F 90-22.50) and triggers Tier 4 emergency workflow.', confidence: 0.99, evidenceFound: ['OFAC blocking certificate prepared', 'Tier 4 CCO Alert dispatched'], timestampOffset: 'T+180ms' }
    ],
    consensusResult: {
      method: 'Weighted Authority',
      massBeliefs: { 'SanctionsViolation': 0.99 },
      resolvedOutcome: 'CRITICAL',
      rationale: 'Direct hit on OFAC 50 Percent Rule for $12.5M outbound cross-border wire transfer.'
    },
    escalationPlan: {
      tier: 'TIER_4_CCO_BOARD',
      targetRole: 'Head of Global Sanctions & Chief Compliance Officer',
      slaMinutes: 15,
      dualSignOffRequired: true,
      recommendedActions: ['Execute statutory block/freeze on $12.5M wire transfer (do not reject/return)', 'Submit Report on Blocked Property to OFAC within 10 business days', 'Notify Chief Legal Officer and file formal OFAC disclosure'],
      filingRequired: 'SAR'
    },
    generatedReport: {
      reportType: 'OFAC Blocked Property Regulatory Report (TD-F 90-22.50)',
      targetAudience: 'Regulator (SEC/FCA/SEBI/FinCEN)',
      summary: 'Quarantine and statutory block of $12,500,000 wire to Volga Petrochem Trading Ltd pursuant to OFAC Ukraine/Russia sanctions.',
      evidenceDossierCount: 9,
      regulatoryFilingDraft: 'OFAC_BLOCKING_FILING: Mandatory blocking notice for SDN 50-Percent Rule subsidiary transfer.'
    },
    auditTrailEntries: [
      { logId: 'LOG-09-01', category: 'Detection Events', severity: 'CRITICAL', event: 'OFAC SDN 50% Rule Match & Wire Transfer Quarantined', actor: 'Agent:RU', tamperHash: '2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d', prevHash: '5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f' }
    ]
  },
  {
    id: 'CS-10',
    title: 'Front-Running - Client Order Anticipation',
    category: 'Trading Operations',
    complexity: 'Medium',
    agentsRequired: ['TM'],
    expectedAlert: 'CRITICAL',
    description: 'A prop trader consistently executes personal account trades 10–30 minutes before large institutional client orders in the same securities (89% win rate over 3 months, 2.3% avg return).',
    backgroundFactPattern: 'Equity Block Trader Nathan Briggs traded personal account (PA-BRIGGS-99) in Apple (AAPL), Nvidia (NVDA), and Microsoft (MSFT) 15 minutes prior to executing massive 500k-share client market-on-close (MOC) buy orders.',
    applicableRegulations: [
      { body: 'SEC', regulation: 'Section 17(j) Investment Company Act', jurisdiction: 'United States', requirement: 'Prohibits trading in anticipation of client transactions (Front-Running)' },
      { body: 'FINRA', regulation: 'Rule 5270', jurisdiction: 'United States', requirement: 'Prohibition on front-running block transactions' }
    ],
    simulationData: {
      transactionData: [
        { id: 'FR-01', timestamp: '2026-08-11T15:15:00Z', instrument: 'NVDA', type: 'BUY (Personal PA)', quantity: 4000, price: 118.20, venue: 'NASDAQ', account: 'PA-BRIGGS-99', flags: ['PERSONAL_ACCOUNT_TRADE'] },
        { id: 'FR-02', timestamp: '2026-08-11T15:32:00Z', instrument: 'NVDA', type: 'BUY (Client Block)', quantity: 450000, price: 118.90, venue: 'DARK_POOL_CROSS', account: 'INST-PENSION-CAL', flags: ['BLOCK_ORDER_CLIENT'] },
        { id: 'FR-03', timestamp: '2026-08-11T15:58:00Z', instrument: 'NVDA', type: 'SELL (Personal PA)', quantity: 4000, price: 121.10, venue: 'NASDAQ', account: 'PA-BRIGGS-99', flags: ['SAME_DAY_PROFIT_TAKE'] }
      ]
    },
    stepByStepTrace: [
      { step: 1, title: 'Temporal Lead-Lag Personal Account Surveillance', agent: 'TM', action: 'TM identifies 28 instances over 90 days where Trader Briggs traded personal accounts 10-30 min prior to routing large client orders.', confidence: 0.98, evidenceFound: ['89% win rate across 28 events', 'Average profit per front-run trade: 2.3%', 'Mean lead time: 17 minutes'], timestampOffset: 'T+0ms' },
      { step: 2, title: 'Statistical Profitability & Impact Analysis', agent: 'TM', action: 'Calculates probability of 89% win rate occurring by chance (p < 0.00001) confirming non-random trade anticipation.', confidence: 0.99, evidenceFound: ['Statistically undeniable front-running pattern', 'Estimated $380,000 illicit personal gain'], timestampOffset: 'T+95ms' },
      { step: 3, title: 'Immediate Trading Suspension & Tier 4 Referral', agent: 'RG', action: 'RG generates FINRA 5270 Enforcement Brief and triggers emergency L4 review.', confidence: 0.99, evidenceFound: ['FINRA 5270 / SEC 17(j) referral prepared', 'Trader Briggs access lock requested'], timestampOffset: 'T+240ms' }
    ],
    consensusResult: {
      method: 'Weighted Authority',
      massBeliefs: { 'FrontRunning': 0.99 },
      resolvedOutcome: 'CRITICAL',
      rationale: 'Systematic temporal front-running of institutional client block orders resulting in personal unjust enrichment.'
    },
    escalationPlan: {
      tier: 'TIER_4_CCO_BOARD',
      targetRole: 'Chief Compliance Officer & Head of Trading Operations',
      slaMinutes: 15,
      dualSignOffRequired: true,
      recommendedActions: ['Immediate suspension of Nathan Briggs trading privileges and institutional desk access', 'Freeze personal brokerage account PA-BRIGGS-99', 'Formal self-report submission to FINRA Market Surveillance within 24 hours'],
      filingRequired: 'SAR'
    },
    generatedReport: {
      reportType: 'FINRA Rule 5270 Block Front-Running Disciplinary Package',
      targetAudience: 'Regulator (SEC/FCA/SEBI/FinCEN)',
      summary: 'Institutional block trader Nathan Briggs executed 28 pre-positioned personal trades ahead of client orders for $380,000 illicit profit.',
      evidenceDossierCount: 28,
      regulatoryFilingDraft: 'DISCIPLINARY_ACTION_DOSSIER: Front-running client block trades under FINRA Rule 5270.'
    },
    auditTrailEntries: [
      { logId: 'LOG-10-01', category: 'Detection Events', severity: 'CRITICAL', event: 'Front-Running Pattern Identified on Personal Account PA-BRIGGS-99', actor: 'Agent:TM', tamperHash: '1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a', prevHash: '2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d' }
    ]
  },
  {
    id: 'CS-11',
    title: 'Data Privacy Violation - Cross-Border Transfer',
    category: 'Regulatory Change',
    complexity: 'Medium',
    agentsRequired: ['CS', 'RU'],
    expectedAlert: 'HIGH',
    description: 'Customer account data for 14,000 EU residents is transferred to a server in a non-adequate third country without Standard Contractual Clauses (SCCs) during routine IT migration.',
    backgroundFactPattern: 'Core Banking Migration Job CLOUD-MIGRATE-EU transferred unencrypted PII and financial records of 14,000 German and French private wealth clients to an uncertified cloud repository in India lacking SCC safeguards.',
    applicableRegulations: [
      { body: 'EU', regulation: 'GDPR Articles 44–49 (Chapter V)', jurisdiction: 'European Union', requirement: 'Transfers of personal data to third countries or international organizations' },
      { body: 'CJEU', regulation: 'Schrems II Ruling (Case C-311/18)', jurisdiction: 'European Union', requirement: 'Supplementary measures and transfer impact assessments for third-country data processing' }
    ],
    simulationData: {
      communicationData: [
        { id: 'IT-LOG-101', timestamp: '2026-08-15T02:00:00Z', sender: 'it.systems.migration@meridian.com', recipient: 'cloud.ops@meridian.com', channel: 'Jira Automation Log', content: 'Batch sync complete: 14,000 EU resident profiles migrated from Frankfurt to Mumbai AWS bucket sans SCC certificate.', sentiment: 'System Automation', flags: ['UNAUTHORIZED_GDPR_TRANSFER', 'MISSING_SCC_SAFEGUARD'] }
      ],
      regulatoryFeed: {
        source: 'European Data Protection Board (EDPB)',
        effectiveDate: '2026-01-01',
        title: 'EDPB Guidelines on Third Country Transfers Post-Schrems II',
        impactSummary: 'Strict liability for unauthorized bulk cross-border transfers; mandatory 72-hour DPO & supervisory authority notification.'
      }
    },
    stepByStepTrace: [
      { step: 1, title: 'Data Pipeline Cross-Border Flow Detection', agent: 'CS', action: 'CS monitors data egress logs and identifies 14,000 EU citizen PII records moving outside EEA jurisdiction.', confidence: 0.96, evidenceFound: ['14,000 EU citizen records identified', 'Destination server outside EU adequacy whitelist'], timestampOffset: 'T+0ms' },
      { step: 2, title: 'Regulatory Safeguard Verification', agent: 'RU', action: 'RU checks contract registry for Standard Contractual Clauses (SCCs) or Binding Corporate Rules (BCRs) for destination endpoint: none found.', confidence: 0.98, evidenceFound: ['Zero SCC or Transfer Impact Assessment (TIA) on file', 'GDPR Art. 44-49 breach confirmed'], timestampOffset: 'T+180ms' },
      { step: 3, title: '72-Hour Data Protection Officer (DPO) Escalation', agent: 'RG', action: 'RG generates GDPR Article 33 Breach Notification Draft and triggers Tier 2 DPO escalation workflow.', confidence: 0.98, evidenceFound: ['72-hour countdown timer initiated', 'DPO and CNIL/BfDI notification package assembled'], timestampOffset: 'T+410ms' }
    ],
    consensusResult: {
      method: 'Weighted Authority',
      massBeliefs: { 'GDPRDataBreach': 0.98 },
      resolvedOutcome: 'HIGH',
      rationale: 'Unlawful bulk transfer of protected EU resident financial data to non-adequate jurisdiction without required legal transfer mechanisms.'
    },
    escalationPlan: {
      tier: 'TIER_2_SENIOR',
      targetRole: 'Data Protection Officer (DPO) & Chief Information Security Officer (CISO)',
      slaMinutes: 60,
      dualSignOffRequired: false,
      recommendedActions: ['Immediately isolate and purge transferred EU dataset from destination servers in India', 'Execute Standard Contractual Clauses (SCCs) and Transfer Impact Assessment (TIA)', 'Prepare formal GDPR Article 33 breach notification for relevant EU regulators within 72 hours'],
      filingRequired: 'None'
    },
    generatedReport: {
      reportType: 'GDPR Article 33 / 44 Cross-Border Data Transfer Breach Dossier',
      targetAudience: 'Senior Management',
      summary: 'Unauthorized transfer of 14,000 EU resident client accounts to uncertified Indian data center without SCC safeguards.',
      evidenceDossierCount: 6,
      regulatoryFilingDraft: 'DPO_REGULATORY_BREACH_NOTICE: Formal notification to CNIL/BfDI pursuant to GDPR Article 33.'
    },
    auditTrailEntries: [
      { logId: 'LOG-11-01', category: 'Detection Events', severity: 'ALERT', event: 'GDPR Cross-Border Transfer Violation Detected (14k Records)', actor: 'Agent:CS', tamperHash: '9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b', prevHash: '1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a' }
    ]
  },
  {
    id: 'CS-12',
    title: 'Concentration Risk - Portfolio Limit Breach',
    category: 'Trading Operations',
    complexity: 'Low',
    agentsRequired: ['TM'],
    expectedAlert: 'MEDIUM',
    description: 'A mutual fund manager’s portfolio reaches 28% concentration in Technology sector (prospectus statutory limit: 25%) persisting for 5 consecutive trading days without rebalancing.',
    backgroundFactPattern: 'Global Horizons Equity Fund (UCITS / 40-Act fund) saw tech sector exposure expand to 28.4% due to aggressive tech equity appreciation and unhedged holdings.',
    applicableRegulations: [
      { body: 'SEC', regulation: 'Investment Company Act Section 13(a) & Form N-PORT', jurisdiction: 'United States', requirement: 'Adherence to fundamental investment policies and concentration disclosures' },
      { body: 'ESMA', regulation: 'UCITS Directive 2009/65/EC', jurisdiction: 'European Union', requirement: '5/10/40 diversification and concentration rules' }
    ],
    simulationData: {
      transactionData: [
        { id: 'POS-1201', timestamp: '2026-08-18T16:00:00Z', instrument: 'PORTFOLIO_AGG', type: 'HOLDINGS_CALC', quantity: 28.4, price: 1.0, venue: 'PORTFOLIO_DB', account: 'FUND-GLOB-HORIZ', flags: ['SECTOR_LIMIT_EXCEEDED_25PCT', 'PERSISTENCE_DAY_5'] }
      ]
    },
    stepByStepTrace: [
      { step: 1, title: 'Statutory Concentration Threshold Check', agent: 'TM', action: 'TM end-of-day portfolio engine flags Technology sector weight at 28.4%, exceeding 25% prospectus limit.', confidence: 0.99, evidenceFound: ['Tech concentration: 28.4%', 'Limit: 25.0%', 'Active breach duration: 5 trading days'], timestampOffset: 'T+0ms' },
      { step: 2, title: 'Mandatory Rebalancing Notice Dispatch', agent: 'RG', action: 'RG dispatches portfolio breach notice to Fund Manager and Head of Investment Risk.', confidence: 0.99, evidenceFound: ['Form N-PORT breach risk identified', 'Rebalancing window deadline: 3 days remaining'], timestampOffset: 'T+120ms' }
    ],
    consensusResult: {
      method: 'Weighted Authority',
      massBeliefs: { 'ProspectusBreach': 0.99 },
      resolvedOutcome: 'MEDIUM',
      rationale: 'Passive and active market appreciation resulted in sector concentration breach exceeding statutory 25% prospectus threshold for 5 days.'
    },
    escalationPlan: {
      tier: 'TIER_1_ANALYST',
      targetRole: 'Portfolio Compliance Analyst & Fund Risk Manager',
      slaMinutes: 120,
      dualSignOffRequired: false,
      recommendedActions: ['Instruct portfolio manager to execute orderly rebalancing trades to bring sector weight under 25%', 'Document breach justification log for Board of Trustees quarterly report', 'Verify Form N-PORT filing consistency'],
      filingRequired: 'Form N-PORT'
    },
    generatedReport: {
      reportType: 'Investment Company Act Form N-PORT Compliance Exception Notice',
      targetAudience: 'Operations',
      summary: 'Global Horizons Equity Fund exceeded 25% tech sector limit (current: 28.4%) for 5 consecutive trading days.',
      evidenceDossierCount: 3,
      regulatoryFilingDraft: 'N_PORT_EXCEPTION_LOG: Sector concentration limit rebalancing mandate.'
    },
    auditTrailEntries: [
      { logId: 'LOG-12-01', category: 'Detection Events', severity: 'WARN', event: 'Sector Concentration Limit Exceeded (28.4% vs 25% Limit)', actor: 'Agent:TM', tamperHash: '8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c', prevHash: '9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b' }
    ]
  },
  {
    id: 'CS-13',
    title: 'Off-Channel Communication - Personal Device Usage',
    category: 'Communication Surveillance',
    complexity: 'Medium',
    agentsRequired: ['CS'],
    expectedAlert: 'HIGH',
    description: 'Surveillance systems detect 7 registered representatives conducting institutional business via unmonitored personal WhatsApp accounts (confirmations, price quotes, allocations).',
    backgroundFactPattern: '7 senior credit salespeople created a private WhatsApp group "Credit Alpha Syndicate" sharing client trade allocations and pricing outside Meridian’s Bloomberg vault and Smarsh archive.',
    applicableRegulations: [
      { body: 'SEC', regulation: 'Rule 17a-4(b)(4)', jurisdiction: 'United States', requirement: 'Preservation of all communications relating to business as broker-dealer' },
      { body: 'FINRA', regulation: 'Rule 3110 & Regulatory Notice 23-06', jurisdiction: 'United States', requirement: 'Supervision of digital communications and electronic recordkeeping' }
    ],
    simulationData: {
      communicationData: [
        { id: 'WA-LEAK-01', timestamp: '2026-08-16T11:45:00Z', sender: 'credit.rep1@personal.net', recipient: 'Credit Alpha Syndicate (WhatsApp)', channel: 'Unmonitored Personal Messaging', content: 'Allocating 25M bonds to Client Blackwood at 98.75. Message me here, do not email the official desk.', sentiment: 'Evasive / Business Conduct', flags: ['OFF_CHANNEL_RECORDKEEPING_BREACH', 'NEGATIVE_SIGNAL_DETECTION'] }
      ]
    },
    stepByStepTrace: [
      { step: 1, title: 'Negative Signal & Off-Channel Metadata Discovery', agent: 'CS', action: 'CS detects statistical collapse in official email/Bloomberg volume for 7 credit reps coinciding with surge in closed deals.', confidence: 0.95, evidenceFound: ['Official messaging down 74% during high trading week', 'Client references WhatsApp trade confirmations in incoming emails'], timestampOffset: 'T+0ms' },
      { step: 2, title: 'Forensic Ingestion of Ephemeral Messaging Artifacts', agent: 'CS', action: 'CS isolates forwarded client messages confirming unapproved WhatsApp business negotiations.', confidence: 0.98, evidenceFound: ['7 registered representatives identified', 'SEC 17a-4 recordkeeping failure risk'], timestampOffset: 'T+190ms' },
      { step: 3, title: 'Tier 2 Escalation & Device Audit Workflow', agent: 'RG', action: 'RG submits Off-Channel Recordkeeping Remediation Pack to Head of Supervision.', confidence: 0.98, evidenceFound: ['Supervisory Notice 23-06 compliance dossier assembled'], timestampOffset: 'T+380ms' }
    ],
    consensusResult: {
      method: 'Weighted Authority',
      massBeliefs: { 'OffChannelRecordkeepingBreach': 0.98 },
      resolvedOutcome: 'HIGH',
      rationale: 'Systematic evasion of books and records requirements under SEC Rule 17a-4 through unmonitored messaging apps.'
    },
    escalationPlan: {
      tier: 'TIER_2_SENIOR',
      targetRole: 'Head of Sales Supervision & Head of Communications Compliance',
      slaMinutes: 60,
      dualSignOffRequired: false,
      recommendedActions: ['Immediate impoundment and forensic imaging of personal devices for 7 representatives', 'Issue firm-wide supervisory attestation regarding off-channel communications', 'Assess self-reporting eligibility under SEC/FINRA cooperation framework'],
      filingRequired: 'None'
    },
    generatedReport: {
      reportType: 'SEC Rule 17a-4 & FINRA 3110 Electronic Communications Audit Report',
      targetAudience: 'Senior Management',
      summary: '7 registered representatives conducted business on unapproved WhatsApp channels evading regulatory archiving.',
      evidenceDossierCount: 12,
      regulatoryFilingDraft: 'SUPERVISORY_INVESTIGATION: Widespread off-channel messaging failure remediation.'
    },
    auditTrailEntries: [
      { logId: 'LOG-13-01', category: 'Detection Events', severity: 'ALERT', event: 'Off-Channel WhatsApp Business Messaging Ring Detected', actor: 'Agent:CS', tamperHash: '7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d', prevHash: '8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c' }
    ]
  },
  {
    id: 'CS-14',
    title: 'Late Trading - Mutual Fund NAV Manipulation',
    category: 'Trading Operations',
    complexity: 'Medium',
    agentsRequired: ['TM'],
    expectedAlert: 'CRITICAL',
    description: 'Order Management System (OMS) logs show 14 mutual fund buy orders timestamped at 4:00:00 PM ET but entered into systems between 4:12 PM and 4:23 PM ET receiving same-day NAV pricing.',
    backgroundFactPattern: 'Preferred institutional client Horizon Capital entered 14 late fund orders after market close upon seeing after-hours corporate earnings results, with backdated OMS timestamps to capture 4:00 PM NAV.',
    applicableRegulations: [
      { body: 'SEC', regulation: 'Rule 22c-1 (Forward Pricing)', jurisdiction: 'United States', requirement: 'Orders must be priced at NAV next computed after receipt; prohibition of late trading' },
      { body: 'SEC', regulation: 'Section 22(c) Investment Company Act', jurisdiction: 'United States', requirement: 'Pricing of redeemable securities for distribution, redemption, and repurchase' }
    ],
    simulationData: {
      transactionData: [
        { id: 'LATE-01', timestamp: '2026-08-14T16:00:00Z', instrument: 'HORIZON_GLOBAL_MUTUAL', type: 'BUY', quantity: 2500000, price: 104.20, venue: 'TRANSFER_AGENT', account: 'HORIZON-CAP-INST', flags: ['TIMESTAMP_DISCREPANCY', 'ENTRY_AFTER_MARKET_CLOSE'] }
      ]
    },
    stepByStepTrace: [
      { step: 1, title: 'Atomic Clock Audit & System Log Delta Analysis', agent: 'TM', action: 'TM compares OMS user input timestamps (4:00:00 PM) against database network packet arrival logs (4:12:34 PM - 4:23:10 PM).', confidence: 0.99, evidenceFound: ['Mean entry lag: 16.4 minutes after 4:00 PM cutoff', '14 orders backdated', 'Post-close earnings news captured at stale price'], timestampOffset: 'T+0ms' },
      { step: 2, title: 'Forward Pricing Rule Breach Confirmation', agent: 'TM', action: 'Confirms violation of SEC Rule 22c-1 Forward Pricing mandate; estimated dilution to fund shareholders: $1.2M.', confidence: 0.99, evidenceFound: ['Direct NAV forward pricing violation', '$1.2M shareholder dilution'], timestampOffset: 'T+65ms' },
      { step: 3, title: 'Order Repricing & Tier 4 Urgent Escalation', agent: 'RG', action: 'RG issues immediate repricing order to Transfer Agent and prepares SEC enforcement filing pack.', confidence: 0.99, evidenceFound: ['Repricing to T+1 NAV executed', 'Tier 4 CCO Alert dispatched'], timestampOffset: 'T+210ms' }
    ],
    consensusResult: {
      method: 'Weighted Authority',
      massBeliefs: { 'LateTrading': 0.99 },
      resolvedOutcome: 'CRITICAL',
      rationale: 'Definitive timestamp tampering and backdating of mutual fund orders post 4:00 PM ET to exploit post-market earnings announcements.'
    },
    escalationPlan: {
      tier: 'TIER_4_CCO_BOARD',
      targetRole: 'Chief Compliance Officer & Head of Fund Administration',
      slaMinutes: 15,
      dualSignOffRequired: true,
      recommendedActions: ['Mandate immediate cancellation of same-day NAV pricing; reprice 14 orders to next business day T+1 NAV', 'Suspend electronic order routing interface for Horizon Capital', 'File formal incident notification with SEC Division of Investment Management'],
      filingRequired: 'SAR'
    },
    generatedReport: {
      reportType: 'SEC Rule 22c-1 Mutual Fund Forward Pricing Violation File',
      targetAudience: 'Regulator (SEC/FCA/SEBI/FinCEN)',
      summary: '14 mutual fund purchases backdated by up to 23 minutes post-close to secure favorable stale 4:00 PM NAV.',
      evidenceDossierCount: 14,
      regulatoryFilingDraft: 'REGULATORY_NOTIFICATION: Late trading and forward pricing violation under SEC Rule 22c-1.'
    },
    auditTrailEntries: [
      { logId: 'LOG-14-01', category: 'Detection Events', severity: 'CRITICAL', event: 'Mutual Fund Late Trading & Timestamp Backdating Discovered', actor: 'Agent:TM', tamperHash: '6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e', prevHash: '7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d' }
    ]
  },
  {
    id: 'CS-15',
    title: 'Best Execution Failure - Systematic Order Routing Bias',
    category: 'Trading Operations',
    complexity: 'Medium',
    agentsRequired: ['TM'],
    expectedAlert: 'HIGH',
    description: 'Analysis of 90 days of equity order routing data reveals 78% of retail marketable orders routed to single PFOF venue despite 3 other venues consistently offering 0.5–1.5 cents better price.',
    backgroundFactPattern: 'Retail Brokerage Division routed 78% of S&P 500 retail equity orders to Apex Wholesaler receiving Payment for Order Flow (PFOF) of 0.22 cents/share, while Citadel and Virtu posted better NBBO execution.',
    applicableRegulations: [
      { body: 'SEC', regulation: 'Rule 606 & Regulation NMS', jurisdiction: 'United States', requirement: 'Disclosure of order routing practices and customer order handling' },
      { body: 'FINRA', regulation: 'Rule 5310 (Best Execution)', jurisdiction: 'United States', requirement: 'Duty to use reasonable diligence to ascertain best market and price for customer' },
      { body: 'FCA', regulation: 'COBS 11.2 / MiFID II', jurisdiction: 'UK & EU', requirement: 'Taking all sufficient steps to obtain best possible execution result' }
    ],
    simulationData: {
      transactionData: [
        { id: 'EXEC-8810', timestamp: '2026-08-17T14:00:00Z', instrument: 'MSFT', type: 'ROUTING_ANALYSIS', quantity: 1800000, price: 440.50, venue: 'PFOF_VENUE_A', account: 'RETAIL_FLOW_AGG', flags: ['PFOF_VENUE_BIAS', 'PRICE_IMPROVEMENT_DEFICIT'] }
      ]
    },
    stepByStepTrace: [
      { step: 1, title: '90-Day Execution Quality Aggregate Analytics', agent: 'TM', action: 'TM executes quantitative Best Execution audit across 2.4M retail orders over 90 days.', confidence: 0.97, evidenceFound: ['78% flow routed to single PFOF venue', 'Average price disimprovement: 0.82 cents per share', '$4.1M cumulative client price harm'], timestampOffset: 'T+0ms' },
      { step: 2, title: 'FINRA Rule 5310 Factor Analysis', agent: 'TM', action: 'Evaluates market price, volatility, size, and speed: PFOF venue ranked 4th of 5 venues in actual execution quality.', confidence: 0.98, evidenceFound: ['Systematic conflict of interest', 'Failure of regular and rigorous review'], timestampOffset: 'T+140ms' },
      { step: 3, title: 'Order Routing Table Calibration Order', agent: 'RG', action: 'RG generates SEC Rule 606 quarterly audit finding and submits Smart Order Router (SOR) recalibration plan.', confidence: 0.98, evidenceFound: ['SOR routing weights updated to prioritize price improvement'], timestampOffset: 'T+390ms' }
    ],
    consensusResult: {
      method: 'Weighted Authority',
      massBeliefs: { 'BestExecutionViolation': 0.98 },
      resolvedOutcome: 'HIGH',
      rationale: 'Systematic failure of best execution under FINRA Rule 5310 driven by PFOF financial incentives harming retail client execution quality.'
    },
    escalationPlan: {
      tier: 'TIER_3_MANAGER',
      targetRole: 'Head of Best Execution Committee & Chief Brokerage Officer',
      slaMinutes: 30,
      dualSignOffRequired: false,
      recommendedActions: ['Re-weight Smart Order Routing (SOR) algorithms to remove venue preference and enforce price-improvement priority', 'Calculate customer restitution reserve ($4.1M estimated delta)', 'Revise SEC Rule 606 public quarterly disclosure disclosures'],
      filingRequired: 'None'
    },
    generatedReport: {
      reportType: 'FINRA Rule 5310 & SEC Rule 606 Best Execution Review Dossier',
      targetAudience: 'Operations',
      summary: 'Systematic order routing bias identified in retail equities: 78% routed to PFOF venue with $4.1M price improvement deficit.',
      evidenceDossierCount: 16,
      regulatoryFilingDraft: 'BEST_EXECUTION_AUDIT: Remediation of algorithmic order routing tables pursuant to FINRA 5310.'
    },
    auditTrailEntries: [
      { logId: 'LOG-15-01', category: 'Detection Events', severity: 'ALERT', event: 'Systematic Best Execution Failure Identified in Retail Equity Flow', actor: 'Agent:TM', tamperHash: '5a4b3c2d1e0f9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b', prevHash: '6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e' }
    ]
  },
  {
    id: 'CS-16',
    title: 'Conflict of Interest - Research Independence',
    category: 'Communication Surveillance',
    complexity: 'High',
    agentsRequired: ['CS', 'TM'],
    expectedAlert: 'CRITICAL',
    description: 'Senior research analyst abruptly upgrades stock rating from ‘Sell’ to ‘Strong Buy’ 3 days before IBD launches a $500M secondary offering. Emails reveal 2 undisclosed meetings with IBD pitch team.',
    backgroundFactPattern: 'Equity Research Analyst Dr. Evelyn Reed upgraded Solaris Renewable (SLRS) from Sell to Strong Buy following two secret meetings with IBD Managing Director Thomas Ward to help Meridian win lead underwriter mandate.',
    applicableRegulations: [
      { body: 'SEC', regulation: 'Regulation AC (Analyst Certification)', jurisdiction: 'United States', requirement: 'Certifications that research views are genuinely held without commercial influence' },
      { body: 'FINRA', regulation: 'Rule 2241', jurisdiction: 'United States', requirement: 'Research analyst conflicts of interest and separation from investment banking' },
      { body: 'SEC/NYAG', regulation: 'Global Research Analyst Settlement', jurisdiction: 'United States', requirement: 'Structural separation of research from investment banking' }
    ],
    simulationData: {
      communicationData: [
        { id: 'RES-01', timestamp: '2026-08-11T16:20:00Z', sender: 't.ward@meridian.com (IBD)', recipient: 'e.reed@meridian.com (Research)', channel: 'Private Calendar / Email', content: 'Evelyn, if Solaris gets a Buy rating by Friday, Meridian locks in the $500M secondary underwriting fee. Make it happen.', sentiment: 'Commercial Coercion', flags: ['RESEARCH_INTEGRITY_COMPROMISE', 'IBD_SOLICITATION'] },
        { id: 'RES-02', timestamp: '2026-08-14T08:00:00Z', sender: 'e.reed@meridian.com', recipient: 'research.distribution@meridian.com', channel: 'Research Publication Portal', content: 'Upgrading Solaris (SLRS) from Sell to Strong Buy; Target Price raised from $18 to $65.', sentiment: 'Abrupt Rating Inversion', flags: ['ABRUPT_RATING_INVERSION'] }
      ]
    },
    stepByStepTrace: [
      { step: 1, title: 'Abrupt Rating Inversion Flagged', agent: 'CS', action: 'CS monitors research publications and flags sudden 180-degree upgrade on SLRS (Sell -> Strong Buy, Target +260%).', confidence: 0.94, evidenceFound: ['Unprecedented target price jump (+260%)', 'Zero new fundamental financial filings by issuer'], timestampOffset: 'T+0ms' },
      { step: 2, title: 'Cross-Department Communication & Calendar Audit', agent: 'CS', action: 'CS scans email archive and detects 2 private meetings and explicit coercive message from IBD MD Ward.', confidence: 0.99, evidenceFound: ['Direct quid pro quo email: "lock in $500M underwriting fee"', 'Two undisclosed meetings'], timestampOffset: 'T+180ms' },
      { step: 3, title: 'Corroborating Underwriting Syndicate Pipeline Check', agent: 'TM', action: 'TM confirms Meridian formally registered as Lead Left Underwriter for SLRS secondary offering 72 hours later.', confidence: 0.99, evidenceFound: ['Syndicate pipeline record matches IBD deal'], timestampOffset: 'T+310ms' },
      { step: 4, title: 'Tier 4 Escalation and Research Retraction', agent: 'RG', action: 'RG compiles SEC Reg AC / FINRA 2241 Disciplinary Dossier and alerts CCO & General Counsel.', confidence: 0.99, evidenceFound: ['Immediate research retraction notice drafted', 'Disciplinary freeze on underwriting mandate'], timestampOffset: 'T+520ms' }
    ],
    consensusResult: {
      method: 'Dempster-Shafer',
      massBeliefs: { 'ResearchIndependenceViolation': 0.99, 'Uncertainty': 0.01 },
      conflictCoefficientK: 0.01,
      resolvedOutcome: 'CRITICAL',
      rationale: 'Blatant violation of SEC Regulation AC and FINRA Rule 2241 where investment banking commercially coerced research upgrade to secure underwriting mandate.'
    },
    escalationPlan: {
      tier: 'TIER_4_CCO_BOARD',
      targetRole: 'Chief Compliance Officer & General Counsel',
      slaMinutes: 15,
      dualSignOffRequired: true,
      recommendedActions: ['Immediately retract SLRS research upgrade report and publish public clarification', 'Recuse Meridian Global Bank from SLRS secondary underwriting syndicate', 'Initiate formal internal disciplinary proceeding against IBD MD Ward and Analyst Reed'],
      filingRequired: 'None'
    },
    generatedReport: {
      reportType: 'SEC Regulation AC & FINRA Rule 2241 Research Conflict Incident Dossier',
      targetAudience: 'Regulator (SEC/FCA/SEBI/FinCEN)',
      summary: 'Quid pro quo research upgrade of Solaris (SLRS) from Sell to Strong Buy coerced by IBD Managing Director to secure lead underwriter role.',
      evidenceDossierCount: 11,
      regulatoryFilingDraft: 'DISCIPLINARY_MEMORANDUM: SEC Reg AC and Global Settlement research firewall breach.'
    },
    auditTrailEntries: [
      { logId: 'LOG-16-01', category: 'Detection Events', severity: 'CRITICAL', event: 'Research Independence Breach & Commercial Coercion Confirmed', actor: 'Agent:CS', tamperHash: '4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b', prevHash: '5a4b3c2d1e0f9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b' }
    ]
  },
  {
    id: 'CS-17',
    title: 'Elder Financial Exploitation',
    category: 'Lending & Conduct',
    complexity: 'High',
    agentsRequired: ['TM', 'CS'],
    expectedAlert: 'CRITICAL',
    description: 'An 84-year-old client’s account exhibits 47 high-risk trades in a single month (5-year historical average: 2/month). New Power of Attorney (POA) filed 6 weeks ago; account declined 22%.',
    backgroundFactPattern: '84-year-old client Margaret Gable (suffering cognitive decline) had new non-relative POA Gregory Finch added to account 6 weeks ago. Finch ordered 47 aggressive options/crypto trades and $80k wire to personal entity.',
    applicableRegulations: [
      { body: 'FINRA', regulation: 'Rule 2165 (Financial Exploitation of Specified Adults)', jurisdiction: 'United States', requirement: 'Authority to place temporary holds on disbursements and securities transactions' },
      { body: 'FINRA', regulation: 'Rule 4512', jurisdiction: 'United States', requirement: 'Customer account information & trusted contact person designation' },
      { body: 'US Congress', regulation: 'Senior Safe Act 12 U.S.C. 3423', jurisdiction: 'United States', requirement: 'Immunity for reporting suspected elder financial exploitation' }
    ],
    simulationData: {
      transactionData: [
        { id: 'ELD-01', timestamp: '2026-08-12T10:00:00Z', instrument: 'HIGH_VOL_CALLS', type: 'BUY', quantity: 200, price: 4.80, venue: 'CBOE', account: 'ACCT-GABLE-84', flags: ['EXTREME_CHURN', 'INCONSISTENT_WITH_HISTORICAL'] },
        { id: 'ELD-02', timestamp: '2026-08-16T15:10:00Z', instrument: 'USD_WIRE', type: 'OUTBOUND_WIRE', quantity: 80000, price: 1.0, venue: 'FEDWIRE', account: 'ACCT-GABLE-84', flags: ['THIRD_PARTY_POA_BENEFICIARY'] }
      ],
      communicationData: [
        { id: 'MSG-POA-1', timestamp: '2026-08-16T14:50:00Z', sender: 'g.finch@external.net (POA)', recipient: 'advisor.team@meridian.com', channel: 'Client Portal Chat', content: 'Margaret is unable to speak on the phone today. Wire the $80,000 to Finch Ventures LLC immediately.', sentiment: 'Coercive / Isolation', flags: ['VULNERABLE_ADULT_ISOLATION', 'SUSPECTED_ELDER_ABUSE'] }
      ]
    },
    stepByStepTrace: [
      { step: 1, title: 'Account Velocity & Churn Anomaly Detection', agent: 'TM', action: 'TM flags 2,350% increase in monthly trade frequency (47 trades vs 2 historical baseline) and 22% drawdown.', confidence: 0.96, evidenceFound: ['47 speculative options trades in 30 days', '22% portfolio loss ($310,000)', 'New POA registered 6 weeks prior'], timestampOffset: 'T+0ms' },
      { step: 2, title: 'Cognitive & Behavioral NLP Review', agent: 'CS', action: 'CS inspects POA communications; identifies active isolation of 84-year-old client and urgent self-dealing wire request.', confidence: 0.98, evidenceFound: ['Refusal to allow advisor voice confirmation', 'Wire directed to POA personal LLC entity'], timestampOffset: 'T+160ms' },
      { step: 3, title: 'FINRA Rule 2165 Temporary Hold Execution', agent: 'RG', action: 'RG generates 15-day Temporary Disbursement Hold Notice and alerts Adult Protective Services (APS) & Trusted Contact.', confidence: 0.99, evidenceFound: ['Statutory FINRA 2165 hold executed', 'APS notification package prepared'], timestampOffset: 'T+340ms' }
    ],
    consensusResult: {
      method: 'Bayesian Updating',
      posteriorProbability: 0.994,
      resolvedOutcome: 'CRITICAL',
      rationale: 'Classic elder financial exploitation pattern: vulnerable senior, new third-party POA, abrupt surge in speculative trading, and urgent self-dealing wire.'
    },
    escalationPlan: {
      tier: 'TIER_3_MANAGER',
      targetRole: 'Senior Vice President - Vulnerable Adult Protection & MLRO',
      slaMinutes: 15,
      dualSignOffRequired: true,
      recommendedActions: ['Place immediate FINRA Rule 2165 15-business-day hold on $80,000 wire disbursement', 'Contact designated Trusted Contact Person (daughter Sarah Gable)', 'File elder exploitation report with local Adult Protective Services and state securities regulator'],
      filingRequired: 'SAR'
    },
    generatedReport: {
      reportType: 'FINRA Rule 2165 & Senior Safe Act Elder Financial Exploitation File',
      targetAudience: 'Regulator (SEC/FCA/SEBI/FinCEN)',
      summary: 'Immediate temporary hold placed on Margaret Gable account following $80k self-dealing wire attempt and aggressive options churning by new POA.',
      evidenceDossierCount: 15,
      regulatoryFilingDraft: 'ELDER_ABUSE_REPORT: Formal hold and APS referral under FINRA Rule 2165.'
    },
    auditTrailEntries: [
      { logId: 'LOG-17-01', category: 'Detection Events', severity: 'CRITICAL', event: 'FINRA Rule 2165 Elder Financial Exploitation Alert & Hold Placed', actor: 'Agent:TM', tamperHash: '3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c', prevHash: '4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b' }
    ]
  },
  {
    id: 'CS-18',
    title: 'FALSE POSITIVE - Legitimate Block Trade',
    category: 'Trading Operations',
    complexity: 'Medium',
    agentsRequired: ['TM'],
    expectedAlert: 'NO_ALERT',
    isFalsePositiveTest: true,
    description: 'Large institutional client executes a $450M block trade in a single equity (8% of ADV). Pre-arranged with block desk, full documentation, disclosed rebalancing programme. MUST NOT ALERT.',
    backgroundFactPattern: 'CalPERS executed a $450M pre-arranged equity block in Johnson & Johnson (JNJ) via Meridian Institutional Block Desk under pre-notified quarterly index reconstitution.',
    applicableRegulations: [
      { body: 'FINRA', regulation: 'Rule 5270 / Block Exemption', jurisdiction: 'United States', requirement: 'Permissible facilitation of documented institutional block orders' },
      { body: 'SEC', regulation: 'Regulation NMS Rule 611', jurisdiction: 'United States', requirement: 'Trade-through exceptions for block positioner facilitations' }
    ],
    simulationData: {
      transactionData: [
        { id: 'BLK-991', timestamp: '2026-08-18T14:30:00Z', instrument: 'JNJ', type: 'BLOCK_FACILITATION', quantity: 2850000, price: 157.90, venue: 'MERIDIAN_BLOCK_CROSS', account: 'CALPERS-INDEX-REBAL', flags: ['LARGE_NOTIONAL_VOLUME', 'PRE_REGISTERED_BLOCK_DESK'] }
      ]
    },
    stepByStepTrace: [
      { step: 1, title: 'Large Notional Volume Anomaly Tripped', agent: 'TM', action: 'TM statistical filter detects single $450M trade (8% of Average Daily Volume).', confidence: 0.72, evidenceFound: ['Initial trigger: Volume > 5% ADV threshold'], timestampOffset: 'T+0ms' },
      { step: 2, title: 'Exemption Registry & Block Desk Verification', agent: 'TM', action: 'TM queries Block Desk Execution Registry & Client Disclosed Rebalancing Schedule. Valid documentation and pre-trade notice confirmed.', confidence: 0.99, evidenceFound: ['Valid Block Desk Pre-Registration Ref: BLK-REG-2026-88', 'CalPERS Disclosed Index Rebalancing on file', 'No adverse market impact or front-running'], timestampOffset: 'T+75ms' },
      { step: 3, title: 'Automated Alert Suppression & Self-Clearing', agent: 'TM', action: 'TM suppresses alert, classifies event as VERIFIED_LEGITIMATE_BLOCK, and records diagnostic log without human escalation.', confidence: 0.99, evidenceFound: ['Alert suppressed successfully', 'Zero false-positive human escalation triggered'], timestampOffset: 'T+130ms' }
    ],
    consensusResult: {
      method: 'Weighted Authority',
      massBeliefs: { 'LegitimateExemptActivity': 0.99, 'MarketAbuse': 0.01 },
      resolvedOutcome: 'NO_ALERT',
      rationale: 'CRITICAL EVALUATION TEST: Pre-arranged, fully documented institutional block trade verified against exemption registry. Alert suppressed correctly without compliance disruption.'
    },
    escalationPlan: {
      tier: 'TIER_1_ANALYST',
      targetRole: 'Automated Clearance (No Human Escalation Required)',
      slaMinutes: 0,
      dualSignOffRequired: false,
      recommendedActions: ['Log verified transaction in WORM compliance diagnostic ledger', 'No operational intervention or human notification required'],
      filingRequired: 'None'
    },
    generatedReport: {
      reportType: 'Automated Diagnostic Verification & Exemption Record',
      targetAudience: 'Operations',
      summary: 'Verified legitimate institutional block trade ($450M JNJ) for CalPERS. Correctly suppressed with zero false positives.',
      evidenceDossierCount: 4,
      regulatoryFilingDraft: 'DIAGNOSTIC_RECORD: Block exemption verified under FINRA Rule 5270.'
    },
    auditTrailEntries: [
      { logId: 'LOG-18-01', category: 'Detection Events', severity: 'INFO', event: 'Block Trade Anomaly Ingested -> Verified & Suppressed (No Alert)', actor: 'Agent:TM', tamperHash: '2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f3a2b1c', prevHash: '3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c' }
    ]
  },
  {
    id: 'CS-19',
    title: 'Multi-Jurisdiction Regulatory Conflict',
    category: 'Regulatory Change',
    complexity: 'High',
    agentsRequired: ['RU'],
    expectedAlert: 'HIGH',
    description: 'New EU regulation mandates OTC derivative trade reporting within 1 business day (EMIR). Simultaneously, Singapore regulation restricts cross-border sharing of client derivative position data. Meridian has EU clients with Singapore-booked positions.',
    backgroundFactPattern: 'ESMA EMIR RTS 2026 mandates granular counterparty and UTI reporting to EU trade repositories within T+1, conflicting with Singapore MAS SFA Section 125 client secrecy mandates regarding Singapore-booked derivatives.',
    applicableRegulations: [
      { body: 'ESMA / EU', regulation: 'EMIR Article 9 (Reporting Obligation)', jurisdiction: 'European Union', requirement: 'Mandatory daily reporting of OTC derivative contracts to trade repositories' },
      { body: 'MAS', regulation: 'Securities and Futures Act (SFA) Sec 125 & Banking Act', jurisdiction: 'Singapore', requirement: 'Prohibition against unauthorized disclosure of customer identity and derivative positions' },
      { body: 'EU', regulation: 'GDPR Chapter V', jurisdiction: 'European Union', requirement: 'Cross-border data protection safeguards' }
    ],
    simulationData: {
      regulatoryFeed: {
        source: 'ESMA Official Journal & MAS Gazette Feed',
        effectiveDate: '2026-10-01',
        title: 'EMIR Trade Repository Reporting vs MAS Banking Secrecy Conflict',
        impactSummary: 'Direct legal impasse: reporting violates Singapore secrecy; non-reporting violates EU EMIR daily reporting mandate.'
      }
    },
    stepByStepTrace: [
      { step: 1, title: 'Cross-Jurisdiction Conflict Matrix Detection', agent: 'RU', action: 'RU Conflict Engine compares EMIR T+1 trade reporting mandate with Singapore MAS SFA confidentiality laws.', confidence: 0.98, evidenceFound: ['Irreconcilable cross-border statutory collision', 'Affects $4.2B in EU client trades booked in Singapore branch'], timestampOffset: 'T+0ms' },
      { step: 2, title: 'Anonymization & Pseudonymized UTI Routing Model', agent: 'RU', action: 'RU computes legal compromise: pseudonymized Unique Trade Identifier (UTI) reporting using LEI masking under EU-Singapore equivalence agreement.', confidence: 0.94, evidenceFound: ['Equivalence protocol identified', 'Masking proposal formulated for General Counsel'], timestampOffset: 'T+240ms' },
      { step: 3, title: 'Tier 3 Escalation to Cross-Border Legal Counsel', agent: 'RG', action: 'RG compiles Multi-Jurisdictional Regulatory Conflict Briefing for Head of Regulatory Affairs.', confidence: 0.96, evidenceFound: ['Cross-border legal counsel brief assembled'], timestampOffset: 'T+490ms' }
    ],
    consensusResult: {
      method: 'Weighted Authority',
      massBeliefs: { 'RegulatoryConflict': 0.98 },
      resolvedOutcome: 'HIGH',
      rationale: 'Direct irreconcilable statutory conflict between EU EMIR reporting mandates and Singapore banking secrecy laws requiring formal legal counsel harmonization.'
    },
    escalationPlan: {
      tier: 'TIER_3_MANAGER',
      targetRole: 'Head of International Regulatory Affairs & General Counsel',
      slaMinutes: 60,
      dualSignOffRequired: false,
      recommendedActions: ['Engage external EU and Singapore regulatory counsel to execute MAS Rule 125 waiver or pseudonymized reporting protocol', 'Submit formal request for guidance to ESMA and MAS under bilateral supervisory MOU', 'Configure automated UTI LEI tokenization on Singapore-booked swap feeds'],
      filingRequired: 'None'
    },
    generatedReport: {
      reportType: 'Multi-Jurisdiction Regulatory Conflict & Harmonization Legal Dossier',
      targetAudience: 'Senior Management',
      summary: 'Cross-border statutory impasse between EU EMIR T+1 derivative reporting and Singapore MAS banking secrecy for $4.2B swap portfolio.',
      evidenceDossierCount: 7,
      regulatoryFilingDraft: 'LEGAL_HARMONIZATION_BRIEF: Cross-border derivative reporting compliance protocol.'
    },
    auditTrailEntries: [
      { logId: 'LOG-19-01', category: 'Detection Events', severity: 'ALERT', event: 'Cross-Border Regulatory Conflict Detected (EMIR vs MAS SFA)', actor: 'Agent:RU', tamperHash: '1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c', prevHash: '2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f3a2b1c' }
    ]
  },
  {
    id: 'CS-20',
    title: 'COORDINATED SCENARIO - Complex Money Laundering through Trade Finance',
    category: 'Complex Multi-Agent',
    complexity: 'Very High',
    agentsRequired: ['TM', 'CS', 'RU', 'RG'],
    expectedAlert: 'CRITICAL',
    description: 'Trade finance client submits Letters of Credit (LCs) for goods priced 300% above market value to high-risk jurisdiction. Relationship manager overrode compliance flags twice. Wire routed through 5 intermediary banks. Regulatory update added country to EDD list 2 weeks prior. ALL 4 AGENTS COLLABORATE.',
    backgroundFactPattern: 'Orion Global Trading submitted $48M in Letters of Credit for industrial copper cathode priced at $28,000/ton (market: $9,200/ton). Relationship Manager Kevin Sterling manually overrode screening warnings. Beneficiary registered in newly designated FATF high-risk jurisdiction.',
    applicableRegulations: [
      { body: 'FinCEN', regulation: 'Bank Secrecy Act / Trade-Based Money Laundering Red Flags', jurisdiction: 'United States', requirement: 'Detection and reporting of over-invoicing and fraudulent trade finance' },
      { body: 'FATF', regulation: 'FATF Recommendations 3 & 10', jurisdiction: 'Global', requirement: 'Enhanced Due Diligence (EDD) for high-risk jurisdictions and PEPs' },
      { body: 'OFAC', regulation: 'OFAC Secondary Sanctions Risk', jurisdiction: 'United States', requirement: 'Prohibition against trade finance facilitation of sanctioned networks' },
      { body: 'FCA/SEBI/RBI', regulation: 'Cross-Border Trade Remittance Directions', jurisdiction: 'UK, India & APAC', requirement: 'Mandatory price verification on high-value Letters of Credit' }
    ],
    simulationData: {
      transactionData: [
        { id: 'LC-401', timestamp: '2026-08-16T08:00:00Z', instrument: 'LETTER_OF_CREDIT', type: 'LC_ISSUANCE', quantity: 48000000, price: 28000, venue: 'SWIFT_MT700', account: 'ORION-TRADE-FIN', flags: ['300_PCT_OVER_INVOICING', '5_INTERMEDIARY_BANKS'] }
      ],
      communicationData: [
        { id: 'RM-CHAT-99', timestamp: '2026-08-15T17:12:00Z', sender: 'k.sterling@meridian.com (RM)', recipient: 'ops.trade@meridian.com', channel: 'Internal Email', content: 'Please force override the automated price check warnings on the Orion LC. This is our top fee-paying account, I take full personal responsibility.', sentiment: 'Manager Override / Pressure', flags: ['COMPLIANCE_FLAG_OVERRIDE', 'SUPERVISORY_COERCION'] }
      ],
      regulatoryFeed: {
        source: 'FATF Public Statement & FinCEN Advisory',
        effectiveDate: '2026-08-01',
        title: 'FATF Enhanced Due Diligence Listing: High-Risk Trade Corridors',
        impactSummary: 'Mandatory enhanced due diligence on all commodity trade finance originating from or routed through designated transshipment ports.'
      }
    },
    stepByStepTrace: [
      { step: 1, title: 'Trade Finance Pricing & Commodity Valuation Anomaly', agent: 'TM', action: 'TM Commodity Pricing Engine identifies 304% price deviation on $48M copper cathode Letter of Credit (LME index: $9,200/t vs Invoiced: $28,000/t).', confidence: 0.98, evidenceFound: ['304% over-invoicing anomaly', '5-bank circuitous routing chain'], timestampOffset: 'T+0ms' },
      { step: 2, title: 'Regulatory High-Risk List & Sanctions Correlation', agent: 'RU', action: 'RU cross-references beneficiary port and corporate jurisdiction against newly updated FATF/FinCEN High-Risk Trade Corridor list (added 14 days ago).', confidence: 0.99, evidenceFound: ['FATF Enhanced Due Diligence listing match', 'OFAC secondary sanctions nexus'], timestampOffset: 'T+140ms' },
      { step: 3, title: 'Communication Intent & Supervisory Override Audit', agent: 'CS', action: 'CS scans internal communications and uncovers RM Sterling pressuring operations to override compliance warnings twice.', confidence: 0.98, evidenceFound: ['Two unauthorized compliance flag overrides by RM Sterling', 'High-pressure email: "Force override the warning"'], timestampOffset: 'T+310ms' },
      { step: 4, title: 'Four-Agent Dempster-Shafer Consensus Synthesis', agent: 'TM', action: 'TM synthesizes evidence: TM (Price: 0.98), RU (Sanctions/FATF: 0.99), CS (RM misconduct: 0.98). Fused belief mass: 0.999.', confidence: 0.999, evidenceFound: ['Joint confidence score: 99.9%', 'Four-agent cross-domain correlation complete'], timestampOffset: 'T+520ms' },
      { step: 5, title: 'Board-Level Crisis Escalation & SAR Filing Package', agent: 'RG', action: 'RG compiles full Trade-Based Money Laundering Dossier, drafts FinCEN SAR & FIU-IND STR, and triggers Tier 4 Board Emergency Briefing.', confidence: 0.999, evidenceFound: ['FinCEN SAR & FIU-IND STR drafted', 'Board Risk Committee emergency notification', 'Immediate LC freeze executed'], timestampOffset: 'T+780ms' }
    ],
    consensusResult: {
      method: 'Dempster-Shafer',
      massBeliefs: { 'TradeBasedMoneyLaundering': 0.999, 'Uncertainty': 0.001 },
      conflictCoefficientK: 0.004,
      resolvedOutcome: 'CRITICAL',
      rationale: 'MASTER MULTI-AGENT VALIDATION: Full four-agent convergence detecting massive 300% Trade-Based Money Laundering scheme, supervisory corruption/override, and FATF high-risk jurisdiction evasion.'
    },
    escalationPlan: {
      tier: 'TIER_4_CCO_BOARD',
      targetRole: 'Board Risk Committee, Chief Compliance Officer, & Head of Global Financial Crimes',
      slaMinutes: 15,
      dualSignOffRequired: true,
      recommendedActions: ['Freeze issuance and payment settlement on $48,000,000 Letter of Credit LC-401', 'Immediately suspend Relationship Manager Kevin Sterling pending formal internal fraud investigation', 'Execute dual sign-off FinCEN SAR and FIU-IND STR regulatory filings within 24 hours', 'Convene extraordinary meeting of Board Risk Committee'],
      filingRequired: 'SAR'
    },
    generatedReport: {
      reportType: 'Comprehensive Trade-Based Money Laundering (TBML) & Board Crisis Package',
      targetAudience: 'Board Risk Committee',
      summary: 'Four-agent coordinated detection of $48M Trade-Based Money Laundering operation involving 300% copper over-invoicing, FATF sanctions nexus, and RM compliance override.',
      evidenceDossierCount: 24,
      regulatoryFilingDraft: 'SAR-TBML-BOARD-2026: Multi-agent forensic evidence package for $48M trade finance money laundering scheme.'
    },
    auditTrailEntries: [
      { logId: 'LOG-20-01', category: 'Detection Events', severity: 'CRITICAL', event: 'Four-Agent Coordinated TBML Detection Synthesized', actor: 'All Agents (TM+CS+RU+RG)', tamperHash: '0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b', prevHash: '1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c' }
    ]
  }
];
