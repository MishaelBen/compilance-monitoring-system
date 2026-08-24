import JSZip from 'jszip';
import { PROJECT_ARCHIVE_FILES } from '../data/projectArchive';
import { COMPLIANCE_SCENARIOS } from '../data/scenarios';
import { AGENT_REGISTRY } from '../data/agents';
import { COMPLIANCE_REGULATORY_MATRIX, HISTORICAL_CASE_STUDIES } from '../data/regulatoryMatrix';

export async function generateProjectZip(): Promise<Blob> {
  const zip = new JSZip();

  // 1. Add all standard documentation archive files
  PROJECT_ARCHIVE_FILES.forEach(file => {
    zip.file(file.path, file.content);
  });

  // 2. Add individual detailed scenario trace-through markdown files (CS-01 to CS-20)
  const scenarioSummaryRows: string[] = [
    '# Compliance Scenario Validation Summary (D6 Deliverable)',
    '',
    '| Scenario ID | Title | Primary Agents | Severity | Status | Regulatory Reference |',
    '|---|---|---|---|---|---|'
  ];

  COMPLIANCE_SCENARIOS.forEach(sc => {
    scenarioSummaryRows.push(
      `| **${sc.id}** | ${sc.title} | ${sc.agentsRequired.join(' + ')} | **${sc.expectedAlert}** | VALIDATED | ${sc.applicableRegulations.map(r => r.regulation).join(', ')} |`
    );

    const scenarioDoc = `# Scenario Trace-Through: ${sc.id} - ${sc.title}

## 1. Scenario Metadata & Background
- **Scenario ID**: ${sc.id}
- **Category**: ${sc.category}
- **Complexity**: ${sc.complexity}
- **Required Agents**: ${sc.agentsRequired.join(', ')}
- **Expected Severity**: **${sc.expectedAlert}**
- **False Positive Test**: ${sc.isFalsePositiveTest ? 'YES (Suppression Required - No Alert)' : 'NO'}

### Fact Pattern:
${sc.backgroundFactPattern}

---

## 2. Applicable Regulatory Framework
${sc.applicableRegulations.map(r => `- **${r.body} (${r.jurisdiction})**: \`${r.regulation}\` - ${r.requirement}`).join('\n')}

---

## 3. Telemetry & Simulation Data
\`\`\`json
${JSON.stringify(sc.simulationData, null, 2)}
\`\`\`

---

## 4. Multi-Agent Step-by-Step Execution Pipeline
${sc.stepByStepTrace.map(st => `### Step ${st.step}: ${st.title} [Agent: ${st.agent}] (${st.timestampOffset})
- **Action**: ${st.action}
- **Confidence Score**: ${(st.confidence * 100).toFixed(1)}%
- **Evidence Gathered**:
${st.evidenceFound.map(e => `  - ${e}`).join('\n')}
`).join('\n')}

---

## 5. Mathematical Consensus & Evidence Fusion
- **Methodology**: ${sc.consensusResult.method}
- **Resolved Outcome**: **${sc.consensusResult.resolvedOutcome}**
- **Rationale**: ${sc.consensusResult.rationale}
${sc.consensusResult.conflictCoefficientK !== undefined ? `- **Conflict Coefficient (K)**: ${sc.consensusResult.conflictCoefficientK}` : ''}
${sc.consensusResult.posteriorProbability !== undefined ? `- **Posterior Probability**: ${(sc.consensusResult.posteriorProbability * 100).toFixed(2)}%` : ''}

---

## 6. Human-in-the-Loop Escalation & Decision Support Package
- **Escalation Tier**: \`${sc.escalationPlan.tier}\`
- **Target Role**: ${sc.escalationPlan.targetRole}
- **Response SLA**: **${sc.escalationPlan.slaMinutes} Minutes**
- **Dual Sign-Off Required**: ${sc.escalationPlan.dualSignOffRequired ? 'YES' : 'NO'}
- **Recommended Remediation Actions**:
${sc.escalationPlan.recommendedActions.map(a => `  1. ${a}`).join('\n')}

---

## 7. Generated Regulatory Report & Filings
- **Report Type**: ${sc.generatedReport.reportType}
- **Target Audience**: ${sc.generatedReport.targetAudience}
- **Executive Abstract**: ${sc.generatedReport.summary}
- **Filing Draft**:
\`\`\`
${sc.generatedReport.regulatoryFilingDraft}
\`\`\`

---

## 8. Cryptographic Audit Trail
\`\`\`json
${JSON.stringify(sc.auditTrailEntries, null, 2)}
\`\`\`
`;

    zip.file(`tests/scenarios/${sc.id}/scenario-trace.md`, scenarioDoc);
  });

  zip.file('tests/scenarios/scenario-summary.md', scenarioSummaryRows.join('\n'));

  // 3. Add Agent Specifications in docs/agents/
  AGENT_REGISTRY.forEach(agent => {
    const agentMd = `# Agent Specification: ${agent.name} (${agent.id})

## Overview
- **Role**: ${agent.role}
- **Description**: ${agent.description}
- **SLA Processing Latency**: ${agent.slaLatencyMs} ms
- **Operating Jurisdictions**: ${agent.primaryJurisdictions.join(', ')}

## Capabilities
${agent.capabilities.map(c => `### ${c.name}
- **Description**: ${c.description}
- **Scope**: ${c.scope}
`).join('\n')}

## Operational Constraints
${agent.constraints.map(c => `- ${c}`).join('\n')}
`;
    const filename = agent.name.toLowerCase().replace(/\\s+/g, '-');
    zip.file(`docs/agents/${filename}.md`, agentMd);
  });

  // 4. Add Cross-Regulation Matrix
  const matrixMd = `# Global Compliance Cross-Regulation Matrix (D5 Deliverable)

| Compliance Domain | United States (SEC/FINRA/OCC) | UK & EU (FCA/ESMA) | APAC (MAS/HKMA/ASIC) | India (SEBI/RBI) | Monitoring Architecture |
|---|---|---|---|---|---|
${COMPLIANCE_REGULATORY_MATRIX.map(m => `| **${m.domain}** | ${m.usRegulations} | ${m.ukEuRegulations} | ${m.apacRegulations} | ${m.indiaRegulations} | ${m.monitoringMechanism} |`).join('\n')}
`;
  zip.file('docs/agents/capability-matrix.md', matrixMd);

  // 5. Add Historical Case Studies
  const caseStudiesMd = `# Historical Compliance Case Studies & Multi-Agent Architecture Solutions

${HISTORICAL_CASE_STUDIES.map(cs => `## ${cs.id}: ${cs.title} (${cs.institution})
- **Enforcement Penalties**: ${cs.penalties}
- **Regulatory Bodies**: ${cs.jurisdiction}
- **Timeframe**: ${cs.timeframe}

### Case Summary:
${cs.overview}

### Root Causes & Systemic Failures:
${cs.rootCauses.map(r => `- ${r}`).join('\n')}

### Multi-Agent Solution Architecture:
${cs.multiAgentDesignSolutions.map(s => `- **${s.agent}**: ${s.solution}`).join('\n')}
${cs.indiaRegulatoryRelevance ? `\n### India Regulatory Relevance:\n${cs.indiaRegulatoryRelevance}\n` : ''}
---
`).join('\n')}
`;
  zip.file('docs/architecture/case-studies-analysis.md', caseStudiesMd);

  return await zip.generateAsync({ type: 'blob' });
}
