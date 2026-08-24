import React, { useState } from 'react';
import { 
  Cpu, 
  Send, 
  RefreshCw, 
  CheckCircle2, 
  AlertOctagon, 
  Clock, 
  ShieldAlert, 
  ArrowRight, 
  Layers, 
  Database, 
  Terminal, 
  Lock, 
  Key, 
  Zap
} from 'lucide-react';
import { AGENT_REGISTRY } from '../data/agents';
import { AgentDefinition, AgentId, InterAgentMessage } from '../types/compliance';

export const AgentNetworkView: React.FC = () => {
  const [selectedAgent, setSelectedAgent] = useState<AgentDefinition>(AGENT_REGISTRY[0]);
  const [activeSimulationPacket, setActiveSimulationPacket] = useState<string | null>(null);
  const [liveMessages, setLiveMessages] = useState<InterAgentMessage[]>([
    {
      message_id: '8f92a10b-3312-4c22-91f1-c4e98f712a01',
      protocol_version: '1.2.0',
      timestamp: new Date().toISOString(),
      sender_agent_id: 'TM',
      recipient_agent_id: 'CS',
      message_type: 'QUERY',
      priority: 1,
      correlation_id: 'corr-9921-bgnx',
      trace_id: 'trace-8812-alpha',
      payload_schema: 'urn:meridian:schema:query:chat-correlation.v1',
      payload: {
        subject_id: 'TRADER_MVANCE_88',
        instrument: 'BGNX',
        time_window_start: '2026-08-01T00:00:00Z',
        time_window_end: '2026-08-20T23:59:59Z',
        reason: '340% volume accumulation anomaly detected prior to M&A'
      },
      confidence_score: 0.94,
      ttl_seconds: 300,
      retry_count: 0,
      audit_classification: 'REGULATORY',
      sender_signature: 'MEQCID6k81jH2m0P4eQ5vB8sX1L...ECDSA_P256',
      nonce: 'nonce_9812903810293'
    },
    {
      message_id: 'b149f032-aa71-47c1-8452-9df7283c1102',
      protocol_version: '1.2.0',
      timestamp: new Date(Date.now() - 45000).toISOString(),
      sender_agent_id: 'RU',
      recipient_agent_id: ['TM', 'CS', 'RG'],
      message_type: 'UPDATE',
      priority: 2,
      trace_id: 'trace-7719-ofac',
      payload_schema: 'urn:meridian:schema:update:sanctions-delta.v2',
      payload: {
        authority: 'OFAC_TREASURY',
        list_type: 'SDN_DELTA',
        added_entities_count: 14,
        key_entities: ['Volga Petrochem Trading Ltd', 'Sever Group Holding AG'],
        effective_timestamp: '2026-08-16T00:00:00Z'
      },
      confidence_score: 0.99,
      ttl_seconds: 3600,
      retry_count: 0,
      audit_classification: 'REGULATORY',
      sender_signature: 'MEQCIA4k99jH1m0P9eQ8vB2sX4L...ECDSA_P256',
      nonce: 'nonce_1192830192831'
    }
  ]);

  const triggerPacketPulse = (from: AgentId, to: AgentId, type: string) => {
    setActiveSimulationPacket(`${from}->${to}`);
    const newMsg: InterAgentMessage = {
      message_id: `msg-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      protocol_version: '1.2.0',
      timestamp: new Date().toISOString(),
      sender_agent_id: from,
      recipient_agent_id: to,
      message_type: type as any,
      priority: 1,
      correlation_id: `corr-${Date.now()}`,
      trace_id: `trace-${Date.now()}`,
      payload_schema: `urn:meridian:schema:${type.toLowerCase()}:telemetry.v1`,
      payload: {
        simulation_trigger: `Manual test dispatch from ${from} to ${to}`,
        sample_metric: Math.random().toFixed(4),
        timestamp_epoch: Date.now()
      },
      confidence_score: Number((0.85 + Math.random() * 0.14).toFixed(3)),
      ttl_seconds: 600,
      retry_count: 0,
      audit_classification: 'REGULATORY',
      sender_signature: `ECDSA_P256_SIG_${Math.random().toString(36).substring(2)}`,
      nonce: `nonce_${Date.now()}`
    };

    setLiveMessages(prev => [newMsg, ...prev.slice(0, 19)]);

    setTimeout(() => {
      setActiveSimulationPacket(null);
    }, 1800);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <Layers className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold text-slate-100">Multi-Agent System Architecture & Inter-Agent Bus</h2>
            </div>
            <p className="text-sm text-slate-400 mt-1">
              Hierarchical orchestration with partitioned Apache Kafka topics, sub-second gRPC channels, and SHA-256 cryptographic audit logs.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="pulse-test-btn"
              onClick={() => triggerPacketPulse('TM', 'CS', 'QUERY')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs shadow-sm transition-all cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Simulate TM → CS Query</span>
            </button>
            <button
              id="pulse-test-ru-btn"
              onClick={() => triggerPacketPulse('RU', 'RG', 'ALERT')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs border border-slate-700 transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Simulate RU → RG Alert</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid: Interactive Agent Map & Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left 7 Columns: Topology Canvas & Agent Cards */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Source Data Inputs Bar */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-blue-400" />
              <span>Real-Time Ingestion Channels (23 Regulators / 12 Jurisdictions)</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="p-2 rounded-lg bg-slate-950 border border-slate-800/80">
                <span className="font-semibold text-slate-300 block">Market Data Stream</span>
                <span className="text-slate-500 text-[11px]">2.4M Daily Equities, FX, Swaps</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-950 border border-slate-800/80">
                <span className="font-semibold text-slate-300 block">Omni-Channel NLP</span>
                <span className="text-slate-500 text-[11px]">850k Emails, Chats, Transcripts</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-950 border border-slate-800/80">
                <span className="font-semibold text-slate-300 block">Regulatory Gazettes</span>
                <span className="text-slate-500 text-[11px]">SEC, FCA, SEBI, RBI Feeds</span>
              </div>
            </div>
          </div>

          {/* Core 4 Agents Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {AGENT_REGISTRY.map((agent) => {
              const isSelected = selectedAgent.id === agent.id;
              return (
                <div
                  key={agent.id}
                  id={`agent-card-${agent.id}`}
                  onClick={() => setSelectedAgent(agent)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${
                    isSelected
                      ? 'bg-slate-800/90 border-blue-500 ring-1 ring-blue-500/50 shadow-lg shadow-blue-500/10'
                      : 'bg-slate-900 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50'
                  }`}
                >
                  {/* Active Packet Indicator */}
                  {activeSimulationPacket && activeSimulationPacket.includes(agent.id) && (
                    <span className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-400 to-emerald-400 animate-pulse"></span>
                  )}

                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold font-mono text-sm">
                        {agent.id}
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-100 text-sm leading-none">{agent.name}</h3>
                        <span className="text-[11px] text-slate-400">{agent.role.split('&')[0]}</span>
                      </div>
                    </div>

                    <span className="flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{agent.status}</span>
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] pt-3 border-t border-slate-800/80">
                    <div>
                      <span className="text-slate-500 block">SLA Latency</span>
                      <span className="font-mono font-semibold text-slate-300">{agent.slaLatencyMs} ms</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Today's Ingestion</span>
                      <span className="font-mono font-semibold text-slate-300">{agent.processedCountToday.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Micro Progress Bar */}
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                      <span>Compute Load</span>
                      <span className="font-mono">{agent.currentLoadPercent}%</span>
                    </div>
                    <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-blue-500 h-1.5 rounded-full transition-all duration-500"
                        style={{ width: `${agent.currentLoadPercent}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Central Message Bus Banner */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center">
                <Terminal className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-200 block">Apache Kafka Enterprise Event Bus</span>
                <span className="text-[11px] text-slate-400">mTLS Encrypted • ECDSA P-256 Authenticated • Replay-Proof Nonces</span>
              </div>
            </div>
            <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700">
              Queue: 0 Drops / 100% WORM
            </span>
          </div>

          {/* Output Sinks */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>Regulatory Sinks & Audit Retention</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="p-2 rounded-lg bg-slate-950 border border-slate-800/80">
                <span className="font-semibold text-slate-300 block">FinCEN SAR / STR</span>
                <span className="text-slate-500 text-[11px]">Sub-15m Emergency SLA</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-950 border border-slate-800/80">
                <span className="font-semibold text-slate-300 block">HITL Escalation UI</span>
                <span className="text-slate-500 text-[11px]">4-Tier Human Decision</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-950 border border-slate-800/80">
                <span className="font-semibold text-slate-300 block">SHA-256 Hash Chain</span>
                <span className="text-slate-500 text-[11px]">SEC 17a-4(f) Immutable</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 Columns: Agent Deep Inspection Drawer */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold font-mono">
                  {selectedAgent.id}
                </span>
                <div>
                  <h3 className="font-bold text-slate-100 text-sm">{selectedAgent.name}</h3>
                  <p className="text-xs text-slate-400">{selectedAgent.role}</p>
                </div>
              </div>
              <span className="text-xs font-mono text-slate-400">SLA: {selectedAgent.slaLatencyMs}ms</span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {selectedAgent.description}
            </p>

            {/* Core Capabilities */}
            <div>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Core Capabilities</h4>
              <div className="space-y-2">
                {selectedAgent.capabilities.map((cap, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800/80 text-xs">
                    <div className="font-semibold text-blue-300 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                      <span>{cap.name}</span>
                    </div>
                    <p className="text-slate-400 text-[11px] mt-0.5">{cap.description}</p>
                    <span className="inline-block mt-1 text-[10px] text-slate-500 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                      Scope: {cap.scope}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Operational Constraints */}
            <div>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                <span>Operational Constraints & Boundaries</span>
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-400">
                {selectedAgent.constraints.map((con, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Primary Operating Jurisdictions */}
            <div>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Active Regulatory Mandates</h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedAgent.primaryJurisdictions.map((jur, idx) => (
                  <span key={idx} className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                    {jur}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Inter-Agent Message Stream Inspector */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-blue-400" />
            <h3 className="font-bold text-slate-100 text-sm">Live Inter-Agent Message Bus Inspector (D2 Schema)</h3>
          </div>
          <span className="text-xs font-mono text-slate-400">
            {liveMessages.length} Messages Captured
          </span>
        </div>

        <div className="space-y-3 max-h-80 overflow-y-auto no-scrollbar pr-1">
          {liveMessages.map((msg) => (
            <div key={msg.message_id} className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-bold border border-blue-500/30">
                    {msg.sender_agent_id} → {Array.isArray(msg.recipient_agent_id) ? msg.recipient_agent_id.join(', ') : msg.recipient_agent_id}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-semibold">
                    {msg.message_type}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300">
                    P{msg.priority} (CRITICAL)
                  </span>
                </div>
                <span className="text-slate-500 text-[10px]">
                  {msg.timestamp}
                </span>
              </div>

              <div className="text-slate-400 text-[11px]">
                <span className="text-slate-500">Trace ID:</span> {msg.trace_id} | <span className="text-slate-500">Schema:</span> {msg.payload_schema}
              </div>

              <pre className="p-2.5 rounded bg-slate-900/90 text-slate-300 text-[11px] overflow-x-auto border border-slate-800/80">
                {JSON.stringify(msg.payload, null, 2)}
              </pre>

              <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-900">
                <span className="truncate max-w-[300px]">Sig: {msg.sender_signature}</span>
                <span>Nonce: {msg.nonce}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
