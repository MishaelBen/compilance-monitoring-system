export interface RegulatoryMapping {
  domain: string;
  usRegulations: string;
  ukEuRegulations: string;
  apacRegulations: string;
  indiaRegulations: string;
  monitoringMechanism: string;
}

export const COMPLIANCE_REGULATORY_MATRIX: RegulatoryMapping[] = [
  {
    domain: 'Insider Trading & Market Abuse',
    usRegulations: 'SEC Rule 10b-5, ITSA (1984), ITSFEA (1988), Section 16(b)',
    ukEuRegulations: 'EU MAR (Market Abuse Regulation) Art. 8 & 14, FCA MAR 1',
    apacRegulations: 'MAS SFA Part XII, HKMA SFO Part XIII-XIV, ASIC Corps Act',
    indiaRegulations: 'SEBI (Prohibition of Insider Trading) Reg 2015, SEBI LODR',
    monitoringMechanism: 'TM statistical anomaly detection + CS communication/calendar graph fusion'
  },
  {
    domain: 'Market Manipulation (Spoofing/Wash Trading)',
    usRegulations: 'Dodd-Frank Act Sec 747, CEA Sec 4c(a)(5), CME Rule 575',
    ukEuRegulations: 'EU MAR Art. 15, FCA MAR 1.6, MiFID II RTS 24',
    apacRegulations: 'MAS SFA Sec 197, HKMA SFO Sec 274, ASIC Sec 1041A',
    indiaRegulations: 'SEBI (Prohibition of Fraudulent & Unfair Trade Practices) PFUTP',
    monitoringMechanism: 'High-frequency order-to-cancellation tick flow analysis + cross-account matching'
  },
  {
    domain: 'AML / Counter-Terrorist Financing (CTF)',
    usRegulations: 'Bank Secrecy Act (BSA), USA PATRIOT Act, FinCEN CDD Rule',
    ukEuRegulations: '4th/5th/6th EU AML Directives, FCA SYSC 6, UK MLR 2017',
    apacRegulations: 'MAS Notice 626, HKMA AML Guidelines, AUSTRAC Rules',
    indiaRegulations: 'Prevention of Money Laundering Act (PMLA), RBI KYC Master Direction 2016',
    monitoringMechanism: 'Multi-branch deposit velocity, circuitous wire hops, trade finance price verification'
  },
  {
    domain: 'Investor Suitability & Best Interest',
    usRegulations: 'FINRA Rule 2111, SEC Regulation Best Interest (Reg BI)',
    ukEuRegulations: 'MiFID II Suitability Directive, FCA COBS 9 & Consumer Duty',
    apacRegulations: 'MAS Financial Advisers Act (FAA) Guidelines, JFSA FIEA',
    indiaRegulations: 'SEBI (Investment Advisers) Regulations 2013, SEBI Code of Conduct',
    monitoringMechanism: 'IPS risk mandate cross-matching with complex/leveraged product sales'
  },
  {
    domain: 'Recordkeeping & Electronic Communications',
    usRegulations: 'SEC Rule 17a-4, FINRA Rules 2210 & 3110, FINRA RN 23-06',
    ukEuRegulations: 'MiFID II Record-keeping (Art 16(6)), FCA SYSC 9',
    apacRegulations: 'MAS Guidelines on Fair Dealing & Record Retention',
    indiaRegulations: 'SEBI LODR Reg 9, RBI Master Direction on IT Governance',
    monitoringMechanism: 'Omni-channel ingestion + negative signal detection (absence of official communications)'
  },
  {
    domain: 'Sanctions & Export Controls',
    usRegulations: 'OFAC Regulations (31 CFR Part 501), EAR, Countering America’s Adversaries',
    ukEuRegulations: 'EU Sanctions Regulations, UK OFSI Financial Sanctions Notice',
    apacRegulations: 'MAS Sanctions Regulations, HKMA Sanctions Notice',
    indiaRegulations: 'UN Sanctions Committee Orders via MEA & RBI FEMA Directives',
    monitoringMechanism: 'Real-time wire screening against SDN graph + 50-Percent Rule parent/subsidiary lookup'
  },
  {
    domain: 'Best Execution & Order Routing',
    usRegulations: 'SEC Rule 606, Regulation NMS Rule 611, FINRA Rule 5310',
    ukEuRegulations: 'MiFID II Best Execution (RTS 27/28), FCA COBS 11.2',
    apacRegulations: 'MAS SFA Execution Guidelines, ASIC Best Execution Rule',
    indiaRegulations: 'SEBI Secondary Market Best Execution & Broker Regulations',
    monitoringMechanism: 'PFOF execution quality benchmarking, NBBO price improvement variance calculation'
  },
  {
    domain: 'Cross-Border Data Privacy & Sovereignty',
    usRegulations: 'GLBA Safeguards Rule, California CCPA / CPRA',
    ukEuRegulations: 'EU GDPR (Articles 44-49 Chapter V), UK GDPR, Schrems II',
    apacRegulations: 'Singapore PDPA, Japan APPI, Australia Privacy Act',
    indiaRegulations: 'Digital Personal Data Protection Act (DPDPA 2023), RBI Data Localisation Directives',
    monitoringMechanism: 'Data egress flow monitoring, automated SCC verification, geographic boundary enforcement'
  }
];

export interface CaseStudy {
  id: string;
  title: string;
  institution: string;
  penalties: string;
  jurisdiction: string;
  timeframe: string;
  overview: string;
  rootCauses: string[];
  systemicDefects: string[];
  multiAgentDesignSolutions: {
    agent: string;
    solution: string;
  }[];
  indiaRegulatoryRelevance?: string;
}

export const HISTORICAL_CASE_STUDIES: CaseStudy[] = [
  {
    id: 'CASE-01',
    title: 'Off-Channel Communications Recordkeeping Enforcement',
    institution: 'JPMorgan Chase & Co.',
    penalties: '$200 Million ($125M SEC + $75M CFTC)',
    jurisdiction: 'SEC / CFTC (United States)',
    timeframe: '2018 – 2021 (Settled Dec 2021)',
    overview: 'Widespread failure to maintain and preserve electronic communications. Employees across all levels, including Managing Directors and supervisors, routinely used personal WhatsApp, text messages, and personal emails to discuss trading strategies, client orders, and market views without firm archiving.',
    rootCauses: [
      'Surveillance only monitored known official channels (Bloomberg, firm email), creating a false sense of compliance security.',
      'Absence of negative signal detection: active traders with zero official communication were never flagged.',
      'Pervasive supervisory breakdown: managers actively participated in off-channel communication groups.'
    ],
    systemicDefects: [
      'Paper-only policies without technical telemetry or automated behavioral correlation.',
      'Siloed communications archive detached from real-time trading flow logs.'
    ],
    multiAgentDesignSolutions: [
      {
        agent: 'CS (Communication Scanner)',
        solution: 'Implements Negative Signal Detection: correlates trading volume against communication entropy to flag active desks with abnormally low official chatter.'
      },
      {
        agent: 'TM (Transaction Monitor)',
        solution: 'Maps high-velocity trade executions to timestamps of client correspondence, detecting missing trade rationale records.'
      },
      {
        agent: 'RU (Regulatory Tracker)',
        solution: 'Continuously calibrates surveillance lexicons based on FINRA Regulatory Notice 23-06 and industry sweep guidance.'
      }
    ],
    indiaRegulatoryRelevance: 'SEBI and RBI require mandatory retention of dealing room and relationship manager communications for 5-8 years under SEBI Intermediaries Regulations.'
  },
  {
    id: 'CASE-02',
    title: 'Accounting Fraud, Missing €1.9B Cash & Whistleblower Suppression',
    institution: 'Wirecard AG',
    penalties: '€1.9B Balance Sheet Invalidation & Corporate Insolvency',
    jurisdiction: 'BaFin (Germany), MAS (Singapore), RBI/ED (India)',
    timeframe: '2016 – 2020 (Collapsed June 2020)',
    overview: 'German payment processor collapsed after admitting that €1.9 billion in cash likely did not exist. Fraudulent revenue was attributed to third-party acquiring partners in Asia, with Indian subsidiary Hermes I-Tickets playing a central money routing role. Internal compliance repeatedly suppressed whistleblower reports.',
    rootCauses: [
      'Transaction monitoring blindly trusted internal balance sheet reconciliations without independent external verification.',
      'Communication surveillance failed to escalate whistleblower memos directly to the Supervisory Board.',
      'Cross-jurisdictional fragmentation between BaFin, MAS, and Indian regulators.'
    ],
    systemicDefects: [
      'Report Generator produced clean audit sign-offs based on fabricated internal ledger entries.',
      'Absence of immutable, tamper-evident cryptographic logging for compliance approvals.'
    ],
    multiAgentDesignSolutions: [
      {
        agent: 'TM (Transaction Monitor)',
        solution: 'Mandates independent confirmation matching: internal ledger entries must reconcile against SWIFT MT940 statements and external escrow accounts.'
      },
      {
        agent: 'CS (Communication Scanner)',
        solution: 'Automated Whistleblower Protection Channel: routes flagged misconduct complaints straight to the Audit Committee, bypassing management review.'
      },
      {
        agent: 'RG (Report Generator)',
        solution: 'Enforces Cryptographic Hash Chaining (WORM logging): prevents retrospective tampering of compliance audit certificates.'
      }
    ],
    indiaRegulatoryRelevance: 'Indian Enforcement Directorate investigated Wirecard India operations under PMLA and FEMA for irregular overseas remittances.'
  },
  {
    id: 'CASE-03',
    title: '$10 Billion Synthetic Prime Brokerage Concentration Collapse',
    institution: 'Archegos Capital Management',
    penalties: '$10B+ Losses Across Prime Brokers (Credit Suisse $5.5B, Nomura $2.9B)',
    jurisdiction: 'SEC / FINRA / Fed / FINMA',
    timeframe: 'March 2021',
    overview: 'Family office accumulated massive leveraged synthetic exposure to a handful of equities (ViacomCBS, Discovery) via Total Return Swaps (TRS) across multiple prime brokers. When share prices fell, margin calls triggered a cascade of forced liquidations causing catastrophic bank losses.',
    rootCauses: [
      'Each prime broker only monitored direct bilateral swap exposure, completely blind to the client’s aggregate multi-broker positions.',
      'Total Return Swaps lacked transparent public 13F position reporting thresholds.',
      'Risk and credit limit overrides were repeatedly authorized by business managers seeking fee retention.'
    ],
    systemicDefects: [
      'Derivatives surveillance failed to aggregate synthetic economic exposure with underlying stock float.',
      'Static risk limits overridden without multi-factor consensus or automated escalation.'
    ],
    multiAgentDesignSolutions: [
      {
        agent: 'TM (Transaction Monitor)',
        solution: 'Decomposes all synthetic derivatives (TRS, CFDs) into underlying delta-adjusted gross notional exposure.'
      },
      {
        agent: 'RU (Regulatory Tracker)',
        solution: 'Tracked SEC proposed Rule 10B-1 (large security-based swap position reporting) and calibrated large-trader aggregation rules.'
      },
      {
        agent: 'Conflict Resolution Engine',
        solution: 'Employs Dempster-Shafer consensus to prevent relationship manager override when multi-agent risk threshold exceeds critical bounds.'
      }
    ]
  },
  {
    id: 'CASE-04',
    title: 'Related-Party Lending & Quid Pro Quo Conflict of Interest',
    institution: 'ICICI Bank (Chanda Kochhar / Videocon Case)',
    penalties: '₹3,250 Crore Loan Default, CEO Termination & Criminal Indictment',
    jurisdiction: 'SEBI, RBI, CBI, ED (India)',
    timeframe: '2012 – 2018 (Sanctioned 2019)',
    overview: 'ICICI Bank sanctioned ₹3,250 crore loans to Videocon Group, whose promoter simultaneously invested in NuPower Renewables, a company controlled by the bank CEO’s husband. The undisclosed conflict of interest violated RBI lending guidelines and SEBI LODR related-party governance.',
    rootCauses: [
      'Related-party surveillance systems failed to identify multi-hop indirect familial connections.',
      'Conflict of interest declarations were manual, paper-based, and disconnected from Credit Sanctioning Committee approvals.',
      'Board-level oversight lacked automated relationship-graph intelligence.'
    ],
    systemicDefects: [
      'Credit workflow systems did not cross-reference borrower entity shareholding with executive family disclosures.'
    ],
    multiAgentDesignSolutions: [
      {
        agent: 'TM (Transaction Monitor)',
        solution: 'Executes Multi-Hop Knowledge Graph Traversal: maps borrower corporate registries, beneficial ownership, and family entities up to 6 degrees.'
      },
      {
        agent: 'CS (Communication Scanner)',
        solution: 'Parses executive executive calendar, email correspondence, and personal declarations to flag undeclared meetings with loan applicants.'
      },
      {
        agent: 'RU (Regulatory Tracker)',
        solution: 'Enforces Section 188 of Indian Companies Act 2013 and RBI Master Direction on Loans and Advances to Directors and Related Parties.'
      }
    ],
    indiaRegulatoryRelevance: 'Direct benchmark for Indian banking governance, SEBI Listing Obligations and Disclosure Requirements (LODR), and RBI Prudential Norms.'
  },
  {
    id: 'CASE-05',
    title: '2022–2024 Industry-Wide Off-Channel Communications Sweep',
    institution: '30+ Global Financial Institutions (Goldman, MS, BofA, Citi, Barclays, etc.)',
    penalties: '$2.0+ Billion in Combined Penalties',
    jurisdiction: 'SEC / CFTC / FINRA',
    timeframe: '2022 – 2024',
    overview: 'SEC and CFTC conducted a systemic sweep revealing pervasive use of unauthorized personal messaging apps (WhatsApp, Signal, iMessage) across virtually every tier-1 and tier-2 broker-dealer. Firms that cooperated and improved surveillance received penalty mitigation.',
    rootCauses: [
      'Cultural normalization of unauthorized messaging for convenience and client responsiveness.',
      'Surveillance tooling lagged modern hybrid work and mobile messaging paradigms.',
      'Lack of proactive supervisory spot-checks and automated anomaly triggers.'
    ],
    systemicDefects: [
      'Firms treated compliance as a passive archival task rather than an active multi-agent intelligence ecosystem.'
    ],
    multiAgentDesignSolutions: [
      {
        agent: 'All Four Agents (TM + CS + RU + RG)',
        solution: 'Holistic Multi-Agent Governance: real-time telemetry, automated trade-chat correlation, continuous regulatory horizon scanning, and proactive self-reporting.'
      }
    ]
  }
];
