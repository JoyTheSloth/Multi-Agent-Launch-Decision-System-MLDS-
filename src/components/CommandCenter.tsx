import React from 'react';
import { 
  Activity, 
  CheckCircle2, 
  Network,
  PauseCircle
} from 'lucide-react';
import { mockMetrics, mockFeedback, mockReleaseNotes, mockStructuredOutput } from '../lib/mockData';


export default function CommandCenter() {
  const latestDau = mockMetrics.series.dau[mockMetrics.series.dau.length - 1];
  const prevDau = mockMetrics.series.dau[mockMetrics.series.dau.length - 2];
  const dauChange = ((latestDau - prevDau) / prevDau * 100).toFixed(1);

  const latestRetention = mockMetrics.series.retentionD7[mockMetrics.series.retentionD7.length - 1];
  const prevRetention = mockMetrics.series.retentionD7[mockMetrics.series.retentionD7.length - 2];
  const retentionChange = (latestRetention - prevRetention).toFixed(1);

  const latestLatency = mockMetrics.series.apiLatencyP95[mockMetrics.series.apiLatencyP95.length - 1];
  const latestCrash = mockMetrics.series.crashRate[mockMetrics.series.crashRate.length - 1];

  return (
    <div className="p-8 grid grid-cols-12 gap-6">
      {/* Left Column: Inputs & Telemetry */}
      <section className="col-span-3 flex flex-col gap-6">
        {/* Metrics Card */}
        <div className="bg-surface-container-low rounded-xl p-5 border border-outline-variant/10">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant">Live Metrics (14d)</h3>
            <Activity className="w-4 h-4 text-tertiary" />
          </div>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-on-surface-variant">DAU</span>
                <span className="text-primary font-mono">{latestDau.toLocaleString()} <span className={Number(dauChange) >= 0 ? "text-success text-[10px] ml-1" : "text-error text-[10px] ml-1"}>{Number(dauChange) >= 0 ? '↑' : '↓'} {Math.abs(Number(dauChange))}%</span></span>
              </div>
              <div className="h-1.5 bg-surface-container-highest rounded-full overflow-hidden flex items-end gap-[1px]">
                {mockMetrics.series.dau.map((val, i) => (
                  <div key={i} className="flex-1 bg-primary rounded-t-sm" style={{ height: `${(val / 13000) * 100}%` }}></div>
                ))}
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-on-surface-variant">Retention (D7)</span>
                <span className="text-primary font-mono">{latestRetention}% <span className={Number(retentionChange) >= 0 ? "text-success text-[10px] ml-1" : "text-error text-[10px] ml-1"}>{Number(retentionChange) >= 0 ? '↑' : '↓'} {Math.abs(Number(retentionChange))}%</span></span>
              </div>
              <div className="h-1.5 bg-surface-container-highest rounded-full overflow-hidden flex items-end gap-[1px]">
                {mockMetrics.series.retentionD7.map((val, i) => (
                  <div key={i} className="flex-1 bg-tertiary rounded-t-sm" style={{ height: `${(val / 50) * 100}%` }}></div>
                ))}
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-on-surface-variant">API Latency p95</span>
                <span className="text-error font-mono font-bold">{latestLatency}ms <span className="text-error text-[10px] ml-1">SPIKE</span></span>
              </div>
              <div className="h-1.5 bg-surface-container-highest rounded-full overflow-hidden flex items-end gap-[1px]">
                {mockMetrics.series.apiLatencyP95.map((val, i) => (
                  <div key={i} className={`flex-1 rounded-t-sm ${val > 300 ? 'bg-error' : 'bg-success'}`} style={{ height: `${(val / 1000) * 100}%` }}></div>
                ))}
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-on-surface-variant">Crash Rate</span>
                <span className="text-error font-mono font-bold">{latestCrash}% <span className="text-error text-[10px] ml-1">SPIKE</span></span>
              </div>
              <div className="h-1.5 bg-surface-container-highest rounded-full overflow-hidden flex items-end gap-[1px]">
                {mockMetrics.series.crashRate.map((val, i) => (
                  <div key={i} className={`flex-1 rounded-t-sm ${val > 0.5 ? 'bg-error' : 'bg-success'}`} style={{ height: `${(val / 2) * 100}%` }}></div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* User Feedback Card */}
        <div className="bg-surface-container-low rounded-xl p-5 border border-outline-variant/10 flex-1 overflow-hidden flex flex-col">
          <h3 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mb-4">Signal Stream</h3>
          <div className="space-y-4 overflow-y-auto custom-scrollbar pr-2">
            {mockFeedback.slice(0, 5).map((fb) => (
              <div key={fb.id} className={`p-3 bg-surface-container-highest/40 rounded-lg border-l-2 ${fb.sentiment === 'positive' ? 'border-success' : fb.sentiment === 'negative' ? 'border-error' : 'border-tertiary'}`}>
                <div className="flex gap-2 mb-1">
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${fb.sentiment === 'positive' ? 'bg-success/20 text-success' : fb.sentiment === 'negative' ? 'bg-error/20 text-error' : 'bg-tertiary/20 text-tertiary'}`}>
                    {fb.sentiment}
                  </span>
                  <span className="text-[10px] text-on-surface-variant font-mono">{fb.id}</span>
                </div>
                <p className="text-xs text-on-surface leading-relaxed">"{fb.text}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* Release Notes */}
        <div className="bg-surface-container-low rounded-xl p-5 border border-outline-variant/10">
          <h3 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mb-3">{mockReleaseNotes.version}</h3>
          <ul className="text-xs space-y-2 text-on-surface-variant">
            {mockReleaseNotes.changes.slice(0, 3).map((change, i) => (
              <li key={i} className="flex items-start gap-2"><span className="text-primary mt-1">●</span> {change}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Center Column: Agent Pipeline Flow */}
      <section className="col-span-6 flex flex-col bg-surface-container-low rounded-2xl border border-outline-variant/15 overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-high/50">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-warning animate-pulse"></div>
            <h2 className="text-sm font-bold tracking-tight">Multi-Agent Pipeline — Feature Rollout</h2>
            <span className="text-[10px] text-on-surface-variant font-mono bg-surface-container-highest px-2 py-0.5 rounded">Sequential Orchestration</span>
          </div>
          <span className={`text-xs font-black px-3 py-1 rounded-full uppercase tracking-widest ${String(mockStructuredOutput.decision).toUpperCase() === 'PAUSE' ? 'bg-warning/20 text-warning' : 'bg-success/20 text-success'}`}>
            {mockStructuredOutput.decision}
          </span>
        </div>

        {/* Pipeline Steps */}
        <div className="flex-1 p-6 overflow-y-auto custom-scrollbar space-y-3">
          {[
            { id: 'PM',  label: 'Product Manager Agent', role: 'Orchestrator', color: 'primary',   tool: null,                         desc: 'Defines success criteria and triggers the war room pipeline.' },
            { id: 'DA',  label: 'Data Analyst Agent',    role: 'Processor',   color: 'tertiary',  tool: 'analyze_metrics(metrics)',    desc: 'Aggregates 7-day time series. Flags critical threshold breaches.' },
            { id: 'DA',  label: 'Data Analyst Agent',    role: 'Processor',   color: 'tertiary',  tool: 'detect_anomalies(metrics)',   desc: 'Detected 4 anomalies: crash >5%, latency >350ms, tickets >150, DAU <80%.' },
            { id: 'MC',  label: 'Marketing/Comms Agent', role: 'Perception',  color: 'secondary', tool: 'summarize_feedback(feedback)', desc: '13/20 feedbacks negative (65%). Crashes, payment failures, lag.' },
            { id: 'ENG', label: 'Engineering Agent',     role: 'Systems',     color: 'success',   tool: null,                         desc: 'Critical instability confirmed. Recommends hotfix + infra scale.' },
            { id: 'RC',  label: 'Risk/Critic Agent',     role: 'Red Team',    color: 'error',     tool: null,                         desc: 'Risk classification: HIGH. 4 active anomalies breach SLA.' },
            { id: 'CO',  label: 'Coordinator Agent',     role: 'Final Vote',  color: 'warning',   tool: null,                         desc: `Decision: ${mockStructuredOutput.decision} | Confidence: ${mockStructuredOutput.confidenceScore}%` },
          ].map((step, i, arr) => (
            <div key={i} className="flex gap-3">
              {/* Spine */}
              <div className="flex flex-col items-center">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 text-[10px] font-black bg-${step.color}/20 border border-${step.color}/40 text-${step.color}`}>{step.id}</div>
                {i < arr.length - 1 && <div className="w-px flex-1 bg-outline-variant/20 mt-1 mb-0"></div>}
              </div>
              {/* Card */}
              <div className={`flex-1 mb-1 p-3 rounded-xl border ${step.color === 'error' ? 'border-error/20 bg-error/5' : 'border-outline-variant/10 bg-surface-container-high'}`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-on-surface">{step.label}</span>
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase bg-${step.color}/20 text-${step.color}`}>{step.role}</span>
                </div>
                {step.tool && (
                  <div className={`flex items-center gap-1.5 text-[10px] font-mono text-${step.color} mb-1.5 bg-surface-container-highest/60 px-2 py-1 rounded w-fit`}>
                    <Network className="w-3 h-3" />
                    Tool: {step.tool}
                  </div>
                )}
                <p className="text-xs text-on-surface-variant leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer: tool call count */}
        <div className="p-3 bg-surface-container-highest/20 border-t border-outline-variant/10 flex gap-6 text-[10px] font-mono text-on-surface-variant">
          <span><span className="text-tertiary font-bold">3</span> tool calls executed</span>
          <span><span className="text-primary font-bold">6</span> agents activated</span>
          <span><span className="text-warning font-bold">{mockStructuredOutput.riskRegister?.length || 4}</span> risks flagged</span>
          <span className="ml-auto text-on-surface-variant/60">Source: war_room_output.json</span>
        </div>
      </section>


      {/* Right Column: Decision & Traceability */}
      <section className="col-span-3 flex flex-col gap-6">
        {/* Final Decision Card */}
        <div className={`bg-surface-container-high rounded-xl p-6 border relative overflow-hidden ${String(mockStructuredOutput.decision).toUpperCase() === 'PAUSE' ? 'border-warning/50' : 'border-success/30'}`}>
          <div className={`absolute top-0 right-0 w-24 h-24 blur-3xl -mr-12 -mt-12 ${String(mockStructuredOutput.decision).toUpperCase() === 'PAUSE' ? 'bg-warning/20' : 'bg-success/10'}`}></div>
          <h3 className={`text-xs font-bold uppercase tracking-widest mb-4 ${String(mockStructuredOutput.decision).toUpperCase() === 'PAUSE' ? 'text-warning' : 'text-success'}`}>War Room Decision</h3>
          <div className="flex items-center justify-between">
            <span className="text-3xl font-black text-on-surface tracking-tighter uppercase">{mockStructuredOutput.decision}</span>
            {String(mockStructuredOutput.decision).toUpperCase() === 'PAUSE' ? <PauseCircle className="text-warning w-10 h-10" /> : <CheckCircle2 className="text-success w-10 h-10" />}
          </div>
          <p className="text-[10px] text-on-surface-variant mt-3 font-mono">Confidence: {mockStructuredOutput.confidenceScore}% · {mockStructuredOutput.riskRegister?.length || 4} anomalies flagged</p>
        </div>

        {/* Structured Output (JSON/YAML Representation) */}
        <div className="bg-surface-container-low rounded-xl p-5 border border-outline-variant/10 space-y-6 flex-1 overflow-y-auto custom-scrollbar">
          <div>
            <h4 className="text-[10px] font-bold uppercase text-on-surface-variant mb-3 flex justify-between">
              Confidence Score 
              <span className="text-tertiary font-mono">{mockStructuredOutput.confidenceScore}%</span>
            </h4>
            <div className="flex gap-1">
              <div className="h-2 flex-1 bg-tertiary rounded-l-sm"></div>
              <div className="h-2 flex-1 bg-tertiary"></div>
              <div className="h-2 flex-1 bg-tertiary"></div>
              <div className="h-2 flex-1 bg-tertiary"></div>
              <div className="h-2 flex-1 bg-tertiary/20 rounded-r-sm"></div>
            </div>
            <p className="text-[10px] text-on-surface-variant mt-2 italic">{mockStructuredOutput.confidenceNotes}</p>
          </div>

          <div className="space-y-4">
            <div>
              <span className="text-[10px] font-bold text-tertiary uppercase tracking-wider block mb-2">Rationale</span>
              <ul className="text-xs text-on-surface-variant leading-relaxed space-y-1.5">
                {(mockStructuredOutput.rationale as string[]).map((r, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-tertiary mt-0.5 shrink-0">›</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <span className="text-[10px] font-bold text-error uppercase tracking-wider block mb-1">Risk Register</span>
              <ul className="text-[11px] space-y-2 text-on-surface-variant">
                {mockStructuredOutput.riskRegister.map((risk, i) => (
                  <li key={i} className="bg-surface-container-highest p-2 rounded border border-outline-variant/5">
                    <span className="font-bold text-on-surface block">{risk.risk}</span>
                    <span className="text-[10px] text-on-surface-variant">Mitigation: {risk.mitigation}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="text-[10px] font-bold text-primary uppercase tracking-wider block mb-1">Action Plan (24-48h)</span>
              <ul className="text-[11px] space-y-1.5 text-on-surface-variant">
                {(mockStructuredOutput.actionPlan as {action: string; owner: string; priority: string}[]).map((item, i) => (
                  <li key={i} className="flex gap-2 items-start">
                    <span className={`text-[9px] font-bold px-1 py-0.5 rounded shrink-0 mt-0.5 ${
                      item.priority === 'High' ? 'bg-error/20 text-error' :
                      item.priority === 'Medium' ? 'bg-warning/20 text-warning' :
                      'bg-surface-container-highest text-on-surface-variant'
                    }`}>{item.priority}</span>
                    <span><span className="text-primary font-bold">[{item.owner}]</span> {item.action}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="text-[10px] font-bold text-secondary uppercase tracking-wider block mb-1">Communication Plan</span>
              <div className="space-y-2 text-[11px]">
                <div className="bg-surface-container-highest p-2 rounded border border-outline-variant/5">
                  <span className="font-bold text-on-surface block text-[10px] uppercase">Internal</span>
                  <span className="text-on-surface-variant">{mockStructuredOutput.communicationPlan.internal}</span>
                </div>
                <div className="bg-surface-container-highest p-2 rounded border border-outline-variant/5">
                  <span className="font-bold text-on-surface block text-[10px] uppercase">External</span>
                  <span className="text-on-surface-variant">{mockStructuredOutput.communicationPlan.external}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
