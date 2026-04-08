import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  Terminal, Search, Download, ChevronRight,
  Cpu, Network, Database, CheckCircle2, Clock,
  RefreshCw, Play, Loader2, Wifi, WifiOff
} from 'lucide-react';
import { mockAgentTraces, mockStructuredOutput } from '../lib/mockData';
import { OutletContextType } from './Layout';
import { runSimulation, downloadJSON, checkApiStatus, WarRoomResult } from '../lib/api';

type Trace = { time: string; agent: string; action: string; tool: string | null };

function normalise(raw: WarRoomResult): Trace[] {
  return (raw.trace_log || []).map(t => ({
    time:   t.timestamp,
    agent:  t.agent,
    action: t.message,
    tool:   t.tool_called || null,
  }));
}

function agentColor(agent: string) {
  if (agent === 'Data Analyst')   return 'bg-tertiary/20 text-tertiary';
  if (agent === 'Marketing')      return 'bg-secondary/20 text-secondary';
  if (agent === 'Product Manager')return 'bg-primary/20 text-primary';
  if (agent === 'Engineering')    return 'bg-success/20 text-success';
  if (agent === 'Risk')           return 'bg-error/20 text-error';
  if (agent === 'Coordinator')    return 'bg-warning/20 text-warning';
  return 'bg-surface-variant text-on-surface-variant';
}

export default function AgentLogs() {
  const { showToast } = useOutletContext<OutletContextType>();
  const [selectedTrace, setSelectedTrace] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [traces, setTraces] = useState<Trace[]>(mockAgentTraces);
  const [liveResult, setLiveResult] = useState<WarRoomResult | null>(null);
  const [running, setRunning] = useState(false);
  const [apiOnline, setApiOnline] = useState<boolean | null>(null);

  // Check API status on mount
  useEffect(() => {
    checkApiStatus().then(ok => setApiOnline(ok));
  }, []);

  const filteredTraces = traces.filter(t =>
    t.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.agent.toLowerCase().includes(searchQuery.toLowerCase())
  );

  async function handleRun() {
    setRunning(true);
    showToast('Running War Room simulation…');
    try {
      const result = await runSimulation();
      const newTraces = normalise(result);
      setTraces(newTraces);
      setLiveResult(result);
      setSelectedTrace(0);
      setApiOnline(true);
      showToast(`✅ Done! Decision: ${result.decision} | Confidence: ${result.confidence_score}%`, 'success');
    } catch (e: unknown) {
      setApiOnline(false);
      showToast(`❌ ${(e as Error).message}`, 'error');
    } finally {
      setRunning(false);
    }
  }

  function handleExport() {
    const exportData = liveResult ?? mockStructuredOutput;
    downloadJSON(exportData, 'war_room_output.json');
    showToast('Exported war_room_output.json', 'success');
  }

  return (
    <div className="p-8 max-w-[1600px] mx-auto h-[calc(100vh-4rem)] flex flex-col">
      {/* Header & Controls */}
      <div className="flex justify-between items-end mb-6 shrink-0">
        <div>
          <h2 className="text-2xl font-black tracking-tight mb-1">Agent Telemetry</h2>
          <p className="text-sm text-on-surface-variant">
            Execution traces and reasoning logs from the multi-agent pipeline.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/* API status pill */}
          <span className={`flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full border ${
            apiOnline === true  ? 'border-success/30 bg-success/10 text-success' :
            apiOnline === false ? 'border-error/30 bg-error/10 text-error' :
            'border-outline-variant/20 bg-surface-container text-on-surface-variant'
          }`}>
            {apiOnline === true  ? <Wifi className="w-3 h-3" /> :
             apiOnline === false ? <WifiOff className="w-3 h-3" /> :
             <Loader2 className="w-3 h-3 animate-spin" />}
            {apiOnline === true ? 'API Online' : apiOnline === false ? 'API Offline' : 'Checking…'}
          </span>

          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
            <input
              type="text"
              placeholder="Search traces…"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="bg-surface-container-low border border-outline-variant/20 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-tertiary w-56"
            />
          </div>

          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-surface-container-low border border-outline-variant/20 rounded-lg text-sm font-medium hover:bg-surface-container-high transition-colors"
          >
            <Download className="w-4 h-4" /> Export JSON
          </button>

          {/* 🔥 LIVE RUN BUTTON */}
          <button
            onClick={handleRun}
            disabled={running}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-on-primary rounded-lg text-sm font-bold hover:opacity-90 active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {running
              ? <><Loader2 className="w-4 h-4 animate-spin" /> Running…</>
              : <><Play className="w-4 h-4" /> Run Simulation</>
            }
          </button>
        </div>
      </div>

      {/* Main Content Split */}
      <div className="flex-1 grid grid-cols-12 gap-6 min-h-0">
        {/* Left: Trace List */}
        <div className="col-span-5 bg-surface-container-low rounded-xl border border-outline-variant/10 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-outline-variant/10 bg-surface-container-high/50 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-tertiary" />
              <span className="text-xs font-bold uppercase tracking-widest">Execution Timeline</span>
            </div>
            <span className="text-[10px] font-mono text-on-surface-variant bg-surface-container-highest px-2 py-0.5 rounded">
              {filteredTraces.length} steps
            </span>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
            {filteredTraces.length === 0 ? (
              <div className="text-center p-8 text-on-surface-variant text-sm">
                {running ? 'Simulation running…' : 'No traces found.'}
              </div>
            ) : (
              filteredTraces.map((trace, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedTrace(i)}
                  className={`w-full text-left p-3 rounded-lg border transition-all ${
                    selectedTrace === i
                      ? 'bg-tertiary/10 border-tertiary/30'
                      : 'bg-transparent border-transparent hover:bg-surface-container-highest/50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1.5">
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${agentColor(trace.agent)}`}>
                      {trace.agent}
                    </span>
                    <span className="text-[10px] font-mono text-on-surface-variant flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {trace.time}
                    </span>
                  </div>
                  <p className="text-xs text-on-surface leading-relaxed pr-2">{trace.action}</p>
                  {trace.tool && (
                    <div className="mt-1.5 text-[10px] font-mono text-tertiary flex items-center gap-1">
                      <Database className="w-3 h-3" /> {trace.tool}
                    </div>
                  )}
                </button>
              ))
            )}
          </div>
        </div>

        {/* Right: Trace Details */}
        <div className="col-span-7 bg-surface-container-lowest rounded-xl border border-outline-variant/10 flex flex-col overflow-hidden relative">
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none"></div>

          {selectedTrace !== null && filteredTraces[selectedTrace] ? (
            <>
              <div className="p-6 border-b border-outline-variant/10 bg-surface-container-low/80 backdrop-blur-md shrink-0 relative z-10">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-base font-bold mb-1">{filteredTraces[selectedTrace].action}</h3>
                    <div className="flex items-center gap-3 text-xs font-mono text-on-surface-variant">
                      <span>STEP-{String(selectedTrace + 1).padStart(2, '0')}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-success"><CheckCircle2 className="w-3 h-3" /> Completed</span>
                      {filteredTraces[selectedTrace].tool && (
                        <><span>•</span><span className="text-tertiary">Tool invoked</span></>
                      )}
                    </div>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded uppercase ${agentColor(filteredTraces[selectedTrace].agent)}`}>
                    {filteredTraces[selectedTrace].agent}
                  </span>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6 relative z-10">
                {/* Reasoning Trace */}
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-3 flex items-center gap-2">
                    <Cpu className="w-3 h-3" /> Execution Log
                  </h4>
                  <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs leading-relaxed text-on-surface-variant border border-outline-variant/10 space-y-1.5">
                    <div className="text-tertiary">&gt; [{filteredTraces[selectedTrace].time}] Agent: {filteredTraces[selectedTrace].agent}</div>
                    <div>&gt; Action: {filteredTraces[selectedTrace].action}</div>
                    {filteredTraces[selectedTrace].tool ? (
                      <>
                        <div className="text-secondary">&gt; Tool call: {filteredTraces[selectedTrace].tool}</div>
                        <div className="text-success">&gt; Tool execution: SUCCESS</div>
                      </>
                    ) : (
                      <div className="text-on-surface-variant/60">&gt; No tool call — reasoning only</div>
                    )}
                    <div className="text-primary">&gt; Step complete ✓</div>
                  </div>
                </div>

                {/* Tool I/O */}
                {filteredTraces[selectedTrace].tool && (
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-3 flex items-center gap-2">
                      <Network className="w-3 h-3" /> Tool I/O
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-[#0d1117] rounded-lg p-4 border border-outline-variant/10">
                        <div className="text-[10px] uppercase text-on-surface-variant mb-2">Call</div>
                        <pre className="text-[10px] font-mono text-tertiary overflow-x-auto whitespace-pre-wrap">
{`${filteredTraces[selectedTrace].tool}`}
                        </pre>
                      </div>
                      <div className="bg-[#0d1117] rounded-lg p-4 border border-outline-variant/10">
                        <div className="text-[10px] uppercase text-on-surface-variant mb-2">Result</div>
                        <pre className="text-[10px] font-mono text-success overflow-x-auto">
{`{ "status": "success",\n  "anomalies": ${liveResult ? liveResult.risk_register?.length : 4} }`}
                        </pre>
                      </div>
                    </div>
                  </div>
                )}

                {/* Final decision if this is the last step */}
                {selectedTrace === filteredTraces.length - 1 && (
                  <div className={`rounded-xl p-4 border ${(liveResult?.decision ?? mockStructuredOutput.decision) === 'PAUSE' ? 'bg-warning/10 border-warning/30' : 'bg-success/10 border-success/30'}`}>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant block mb-1">Coordinator Final Output</span>
                    <span className="text-2xl font-black uppercase">
                      {liveResult?.decision ?? mockStructuredOutput.decision}
                    </span>
                    <span className="text-xs text-on-surface-variant ml-3">
                      Confidence: {liveResult?.confidence_score ?? mockStructuredOutput.confidenceScore}%
                    </span>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-on-surface-variant relative z-10">
              <div className="text-center">
                <Terminal className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p className="text-sm">Select a trace to view details</p>
                <p className="text-[11px] text-on-surface-variant/50 mt-1">Or click Run Simulation to execute live</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="flex justify-between items-center bg-surface-container-low px-6 py-3 rounded-xl border border-outline-variant/10 shrink-0 mt-4">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${running ? 'bg-warning animate-pulse' : 'bg-tertiary'}`}></span>
            <span className="text-[10px] font-bold uppercase text-on-surface-variant">
              {running ? 'Simulation Running…' : `${traces.length} steps recorded`}
            </span>
          </div>
          <div className="text-[10px] text-on-surface-variant font-mono">
            Source: {liveResult ? 'Live API /run' : 'war_room_output.json (static)'}
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleExport}
            className="px-3 py-1.5 text-[10px] font-bold border border-outline-variant rounded hover:bg-surface-variant transition-colors flex items-center gap-2"
          >
            <Download className="w-3.5 h-3.5" /> DOWNLOAD JSON
          </button>
          <button
            onClick={() => { setTraces([]); setSelectedTrace(null); showToast('Logs cleared'); }}
            className="px-3 py-1.5 text-[10px] font-bold bg-surface-container-high border border-outline-variant rounded hover:bg-surface-variant transition-colors flex items-center gap-2"
          >
            <RefreshCw className="w-3.5 h-3.5" /> CLEAR
          </button>
        </div>
      </footer>
    </div>
  );
}
