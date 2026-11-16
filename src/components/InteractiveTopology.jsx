import { useState, useEffect } from 'react';

const TOPOLOGY_PRESETS = {
  apex: {
    id: 'apex',
    title: 'APEX: 60Hz Kafka Streaming & 5-Agent Pit Wall',
    badge: 'Distributed AI Streaming',
    nodes: [
      { id: 'n1', label: 'FastF1 / Jolpica', sub: '60Hz Telemetry Stream', type: 'ingress', icon: '🏎️', latency: '0.1ms' },
      { id: 'n2', label: 'Apache Kafka', sub: 'session_id:car_id Partitions', type: 'broker', icon: '⚡', latency: '0.02ms' },
      { id: 'n3', label: 'Ring Buffer Store', sub: '0.0245ms p99 Feature Cache', type: 'feature', icon: '🧠', latency: '0.0245ms' },
      { id: 'n4', label: '5-Agent Consensus', sub: 'TreeSHAP & Safe RL Masking', type: 'ai', icon: '👥', latency: '0.45ms' },
      { id: 'n5', label: 'BullMQ & Redis', sub: '10k Async Monte Carlo Jobs', type: 'queue', icon: '📊', latency: '1.2ms' },
      { id: 'n6', label: 'Three.js Digital Twin', sub: 'WebGL 60FPS HUD & WebXR', type: 'egress', icon: '🌐', latency: '16.6ms' },
    ],
    liveMetrics: {
      throughput: '66,800 ops/sec',
      p99Latency: '0.0245 ms',
      errorRate: '0.000%',
      activeStreams: '20 Cars @ 60Hz',
    },
    recoveryNote: 'Safe RL ActionMaskGuardrail automatically vetoes invalid compound actions during sudden monsoon weather shifts.',
  },
  veritas: {
    id: 'veritas',
    title: 'Veritas: LangGraph Socratic AI & BKT Knowledge Engine',
    badge: 'Cognitive AI & Multi-Agent',
    nodes: [
      { id: 'n1', label: 'Audio / Scratchpad', sub: 'Web Speech & Camera Canvas', type: 'ingress', icon: '🎓', latency: '0.2ms' },
      { id: 'n2', label: 'FastAPI Gateway', sub: 'Rate Limiter & HMAC Token Auth', type: 'broker', icon: '⚡', latency: '0.8ms' },
      { id: 'n3', label: 'LangGraph Engine', sub: 'State Machine & Gemini Vision', type: 'ai', icon: '🤖', latency: '120ms' },
      { id: 'n4', label: 'Socratic Shield', sub: 'Symbolic Math & Anti-Leak Verifier', type: 'feature', icon: '🛡️', latency: '0.4ms' },
      { id: 'n5', label: 'BKT Engine', sub: 'Bayesian Knowledge Tracing (HMM)', type: 'queue', icon: '📈', latency: '1.1ms' },
      { id: 'n6', label: 'Supabase pgvector', sub: 'Adaptive RAG & Realtime Radar', type: 'egress', icon: '🌐', latency: '4.2ms' },
    ],
    liveMetrics: {
      throughput: '100% Zero Leakage',
      p99Latency: '< 150 ms API',
      errorRate: '0.000%',
      activeStreams: '10 CCSS Skills Tracked',
    },
    recoveryNote: 'Secondary anti-leak verifier intercepts direct answer drafts and automatically substitutes scaffolded Socratic hints.',
  },
  pms: {
    id: 'pms',
    title: 'Predictive Maintenance: Calibrated ML & Telemetry Drift',
    badge: 'Industrial ML & Telemetry',
    nodes: [
      { id: 'n1', label: 'Sensor Streams', sub: 'Temp, RPM, Pressure, Vibration', type: 'ingress', icon: '⚙️', latency: '0.1ms' },
      { id: 'n2', label: 'FastAPI Ingestion', sub: 'slowapi 60 req/min Rate Limiter', type: 'broker', icon: '⚡', latency: '0.4ms' },
      { id: 'n3', label: 'Calibrated XGBoost', sub: 'Platt Sigmoid Scaling (cv=3)', type: 'ai', icon: '🧠', latency: '1.2ms' },
      { id: 'n4', label: 'SHAP TreeExplainer', sub: 'Per-Prediction Feature Impact', type: 'feature', icon: '📊', latency: '4.8ms' },
      { id: 'n5', label: 'PSI Drift Engine', sub: 'Population Stability Index Check', type: 'queue', icon: '📈', latency: '0.9ms' },
      { id: 'n6', label: 'Dashboard & Metrics', sub: 'Prometheus, Grafana & React UI', type: 'egress', icon: '🖥️', latency: '16ms' },
    ],
    liveMetrics: {
      throughput: '0.9489 ROC-AUC',
      p99Latency: '< 15 ms inference',
      errorRate: '0.0237 Brier Score',
      activeStreams: '60 req/min Ingestion',
    },
    recoveryNote: 'Population Stability Index (PSI >= 0.25) alerts trigger administrative notifications and hot-reload model retraining.',
  },
};

export default function InteractiveTopology() {
  const [activePresetKey, setActivePresetKey] = useState('apex');
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);
  const [packetTick, setPacketTick] = useState(0);

  const preset = TOPOLOGY_PRESETS[activePresetKey];

  // Packet animation loop
  useEffect(() => {
    const timer = setInterval(() => {
      setPacketTick((prev) => (prev + 1) % 6);
    }, 1400);
    return () => clearInterval(timer);
  }, [activePresetKey]);

  return (
    <div className="space-y-6">
      {/* Preset Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest">
            Live Interactive Topology Visualizer
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10">
          {Object.values(TOPOLOGY_PRESETS).map((p) => {
            const isSelected = activePresetKey === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setActivePresetKey(p.id);
                  setActiveNodeIndex(0);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-[#040506] shadow-md font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 dark:text-[#9c9c9d] dark:hover:text-white dark:hover:bg-white/[0.06]'
                }`}
              >
                <span>{p.title.split(':')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Metrics Ticker */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 rounded-xl border border-slate-200 dark:border-[#1b1c1e] bg-slate-50/80 dark:bg-[#111214]/60">
          <span className="text-[10px] uppercase font-mono text-slate-500 dark:text-[#6a6b6c] block">Throughput</span>
          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 font-mono block mt-0.5">{preset.liveMetrics.throughput}</span>
        </div>
        <div className="p-3 rounded-xl border border-slate-200 dark:border-[#1b1c1e] bg-slate-50/80 dark:bg-[#111214]/60">
          <span className="text-[10px] uppercase font-mono text-slate-500 dark:text-[#6a6b6c] block">p99 Latency SLA</span>
          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 font-mono block mt-0.5">{preset.liveMetrics.p99Latency}</span>
        </div>
        <div className="p-3 rounded-xl border border-slate-200 dark:border-[#1b1c1e] bg-slate-50/80 dark:bg-[#111214]/60">
          <span className="text-[10px] uppercase font-mono text-slate-500 dark:text-[#6a6b6c] block">Error Rate</span>
          <span className="text-xs font-bold text-slate-900 dark:text-white font-mono block mt-0.5">{preset.liveMetrics.errorRate}</span>
        </div>
        <div className="p-3 rounded-xl border border-emerald-500/25 bg-emerald-500/10">
          <span className="text-[10px] uppercase font-mono text-emerald-700 dark:text-emerald-400 block">Stream Guarantees</span>
          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 font-mono block mt-0.5">{preset.liveMetrics.activeStreams}</span>
        </div>
      </div>

      {/* Visual Topology Pipeline */}
      <div className="relative p-6 rounded-2xl border border-slate-200 dark:border-[#1b1c1e] bg-slate-50/80 dark:bg-[#111214]/60 overflow-x-auto">
        <div className="min-w-[640px] flex items-center justify-between relative">
          {/* Animated Connecting Line */}
          <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-0.5 bg-slate-200 dark:bg-white/15 z-0" />
          <div
            className="absolute h-0.5 bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 transition-all duration-700 z-0"
            style={{
              left: '24px',
              width: `${(packetTick / (preset.nodes.length - 1)) * 92}%`,
            }}
          />

          {/* Node Elements */}
          {preset.nodes.map((node, idx) => {
            const isActive = packetTick === idx;
            const isSelected = activeNodeIndex === idx;

            return (
              <div
                key={node.id}
                onClick={() => setActiveNodeIndex(idx)}
                className={`relative z-10 flex flex-col items-center group cursor-pointer transition-all duration-300 ${
                  isSelected ? 'scale-105' : 'hover:scale-102'
                }`}
              >
                {/* Node Orb */}
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center text-lg transition-all duration-300 border backdrop-blur-md ${
                    isActive
                      ? 'bg-emerald-500 text-white dark:bg-emerald-400 dark:text-[#040506] border-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.6)]'
                      : isSelected
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-[#040506] border-slate-900 dark:border-white shadow-lg'
                      : 'bg-white text-slate-800 dark:bg-[#111214] dark:text-white border-slate-200 dark:border-[#2f3031] hover:border-slate-300 dark:hover:border-white/30'
                  }`}
                >
                  <span>{node.icon}</span>
                </div>

                {/* Node Label */}
                <div className="mt-2.5 text-center max-w-[100px]">
                  <span className="text-[11px] font-bold text-slate-900 dark:text-white block leading-tight truncate">
                    {node.label}
                  </span>
                  <span className="text-[9px] font-mono text-slate-500 dark:text-[#6a6b6c] block mt-0.5 truncate">
                    {node.latency}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Node Deep Dive Inspector */}
      {preset.nodes[activeNodeIndex] && (
        <div className="p-4 rounded-2xl border border-slate-200 dark:border-[#1b1c1e] bg-white dark:bg-[#07080a] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/15 flex items-center justify-center text-xl shrink-0">
              {preset.nodes[activeNodeIndex].icon}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  {preset.nodes[activeNodeIndex].label}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                  {preset.nodes[activeNodeIndex].latency} SLA
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-[#9c9c9d] mt-0.5">{preset.nodes[activeNodeIndex].sub}</p>
            </div>
          </div>

          <div className="text-xs text-slate-500 dark:text-[#6a6b6c] font-mono bg-slate-100 dark:bg-white/[0.04] px-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/10 shrink-0">
            Node {activeNodeIndex + 1} of {preset.nodes.length}
          </div>
        </div>
      )}

      {/* Resilience Highlight */}
      <div className="p-3.5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-xs text-slate-700 dark:text-white flex items-center gap-2">
        <span className="text-emerald-600 dark:text-emerald-400">🛡️</span>
        <span className="text-slate-900 dark:text-white font-medium">{preset.recoveryNote}</span>
      </div>
    </div>
  );
}
