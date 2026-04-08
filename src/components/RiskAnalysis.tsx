import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { 
  Download, 
  RefreshCw, 
  MessageCircle, 
  Zap, 
  Database, 
  Coins, 
  ShoppingCart, 
  Users, 
  Filter, 
  MoreHorizontal, 
  ChevronDown
} from 'lucide-react';
import { OutletContextType } from './Layout';

export default function RiskAnalysis() {
  const { showToast } = useOutletContext<OutletContextType>();

  return (
    <div className="p-8 min-h-screen">
      {/* Header Actions */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tighter text-on-surface">Risk Vector Analysis</h1>
          <p className="text-on-surface-variant mt-2 max-w-xl text-sm">Comprehensive assessment of systemic threats to the 'Alpha' launch window. Automated AI detection active.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => showToast('Exporting Risk Report...', 'success')} className="flex items-center gap-2 px-4 py-2 bg-surface-container-high rounded-lg text-sm font-medium text-on-surface border border-outline-variant/20 hover:bg-surface-bright transition-colors">
            <Download className="w-4 h-4" />
            Export Risk Report
          </button>
          <button onClick={() => showToast('Recalculating Risk Score...', 'info')} className="flex items-center gap-2 px-4 py-2 bg-tertiary text-on-tertiary-container rounded-lg text-sm font-bold shadow-lg shadow-tertiary/10">
            <RefreshCw className="w-4 h-4" />
            Recalculate Score
          </button>
        </div>
      </div>

      {/* High Impact Stats & Bento Grid */}
      <div className="grid grid-cols-12 gap-6 mb-6">
        {/* Risk Score Breakdown */}
        <div className="col-span-12 lg:col-span-4 bg-surface-container-low p-6 rounded-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 risk-gradient-red opacity-10 group-hover:opacity-20 transition-opacity"></div>
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-[11px] uppercase tracking-widest text-on-surface-variant mb-1">Current Risk Score</p>
              <h3 className="text-5xl font-black tracking-tighter text-error">42.8</h3>
            </div>
            <span className="bg-error/10 text-error px-2 py-1 rounded text-xs font-bold">+4.2% ↑</span>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between text-xs">
              <span className="text-on-surface-variant">Infrastructure Resilience</span>
              <span className="text-on-surface">88%</span>
            </div>
            <div className="h-1 bg-surface-container-highest rounded-full overflow-hidden">
              <div className="h-full bg-tertiary w-[88%]"></div>
            </div>
            <div className="flex justify-between text-xs pt-1">
              <span className="text-on-surface-variant">Market Volatility</span>
              <span className="text-on-surface">34%</span>
            </div>
            <div className="h-1 bg-surface-container-highest rounded-full overflow-hidden">
              <div className="h-full bg-error w-[34%]"></div>
            </div>
          </div>
        </div>

        {/* Confidence Meter */}
        <div className="col-span-12 lg:col-span-8 bg-surface-container-low p-6 rounded-xl flex flex-col justify-between border-l-4 border-tertiary">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium">Confidence Meter</h3>
            <div className="flex gap-2 items-center">
              <span className="w-2 h-2 rounded-full bg-success"></span>
              <span className="text-[10px] uppercase text-on-surface-variant tracking-widest">High Precision Analysis</span>
            </div>
          </div>
          <div className="flex items-end gap-1 h-32 overflow-hidden">
            {/* Fake Bars */}
            <div className="flex-1 bg-surface-container-highest rounded-t-sm h-[40%]"></div>
            <div className="flex-1 bg-surface-container-highest rounded-t-sm h-[55%]"></div>
            <div className="flex-1 bg-surface-container-highest rounded-t-sm h-[45%]"></div>
            <div className="flex-1 bg-tertiary/60 rounded-t-sm h-[70%]"></div>
            <div className="flex-1 bg-tertiary/60 rounded-t-sm h-[85%]"></div>
            <div className="flex-1 bg-tertiary rounded-t-sm h-[95%]"></div>
            <div className="flex-1 bg-tertiary rounded-t-sm h-[80%]"></div>
            <div className="flex-1 bg-tertiary/60 rounded-t-sm h-[60%]"></div>
            <div className="flex-1 bg-surface-container-highest rounded-t-sm h-[40%]"></div>
            <div className="flex-1 bg-surface-container-highest rounded-t-sm h-[30%]"></div>
            <div className="flex-1 bg-surface-container-highest rounded-t-sm h-[50%]"></div>
            <div className="flex-1 bg-surface-container-highest rounded-t-sm h-[65%]"></div>
            <div className="flex-1 bg-tertiary/40 rounded-t-sm h-[45%]"></div>
            <div className="flex-1 bg-tertiary/40 rounded-t-sm h-[35%]"></div>
          </div>
          <div className="flex justify-between mt-4">
            <p className="text-sm text-on-surface-variant">The AI engine reports <span className="text-on-surface font-bold">94.2% reliability</span> in current projection models.</p>
            <button onClick={() => showToast('Opening Proof Logic...')} className="text-xs text-tertiary-fixed font-bold hover:underline">View Proof Logic</button>
          </div>
        </div>
      </div>

      {/* Analysis Matrix & Cascade */}
      <div className="grid grid-cols-12 gap-6 mb-6">
        {/* Risk Heatmap Matrix */}
        <div className="col-span-12 lg:col-span-7 bg-surface-container-low p-6 rounded-xl border border-outline-variant/10">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-medium">Risk Probability vs Impact</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-error"></span>
                <span className="text-[10px] uppercase text-on-surface-variant">Critical</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-warning"></span>
                <span className="text-[10px] uppercase text-on-surface-variant">Caution</span>
              </div>
            </div>
          </div>
          <div className="relative grid grid-cols-5 grid-rows-5 gap-1.5 h-[400px] w-full">
            {/* Probability Axis */}
            <div className="absolute -left-10 top-0 h-full flex flex-col justify-between py-2 text-[10px] uppercase tracking-tighter text-on-surface-variant/50 [writing-mode:vertical-lr] rotate-180">
              <span>High Probability</span>
              <span>Low Probability</span>
            </div>
            {/* Impact Axis */}
            <div className="absolute left-0 -bottom-8 w-full flex justify-between px-2 text-[10px] uppercase tracking-tighter text-on-surface-variant/50">
              <span>Low Impact</span>
              <span>High Impact</span>
            </div>

            {/* Cells */}
            {/* Row 1 (High Prob) */}
            <div className="bg-surface-container-high rounded-sm opacity-20"></div>
            <div className="bg-surface-container-high rounded-sm opacity-40"></div>
            <div className="bg-warning/20 rounded-sm flex items-center justify-center group relative cursor-help">
              <MessageCircle className="text-warning w-5 h-5 animate-pulse" />
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-3 bg-surface-container-highest border border-outline-variant/20 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
                <p className="text-xs font-bold text-warning mb-1">Negative PR</p>
                <p className="text-[10px] text-on-surface-variant">High Probability / Mid Impact. Social sentiment is trending negatively.</p>
              </div>
            </div>
            <div className="bg-error/30 rounded-sm"></div>
            <div className="bg-error/50 rounded-sm flex items-center justify-center group relative cursor-help">
              <Zap className="text-white w-5 h-5" />
              <div className="absolute bottom-full right-0 mb-2 w-48 p-3 bg-surface-container-highest border border-outline-variant/20 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
                <p className="text-xs font-bold text-error mb-1">Cascading Outage</p>
                <p className="text-[10px] text-on-surface-variant">High Probability / High Impact. Critical failure across multiple dependent systems.</p>
              </div>
            </div>
            {/* Row 2 */}
            <div className="bg-surface-container-high rounded-sm opacity-20"></div>
            <div className="bg-surface-container-high rounded-sm opacity-40"></div>
            <div className="bg-surface-container-high rounded-sm opacity-60"></div>
            <div className="bg-warning/40 rounded-sm flex items-center justify-center relative group cursor-help">
              <Database className="text-warning w-5 h-5" />
              <div className="absolute inset-0 border-2 border-warning/50 rounded-sm scale-110"></div>
              <div className="absolute bottom-full right-0 mb-2 w-48 p-3 bg-surface-container-highest border border-outline-variant/20 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
                <p className="text-xs font-bold text-warning mb-1">API Latency</p>
                <p className="text-[10px] text-on-surface-variant">Mid-High Probability / High Impact. Database read locks causing severe latency spikes.</p>
              </div>
            </div>
            <div className="bg-error/40 rounded-sm"></div>
            {/* Row 3 (Mid) */}
            <div className="bg-surface-container-high rounded-sm opacity-10"></div>
            <div className="bg-surface-container-high rounded-sm opacity-20"></div>
            <div className="bg-surface-container-high rounded-sm opacity-40"></div>
            <div className="bg-surface-container-high rounded-sm opacity-60"></div>
            <div className="bg-warning/30 rounded-sm"></div>
            {/* Row 4 */}
            <div className="bg-surface-container-high rounded-sm opacity-5"></div>
            <div className="bg-surface-container-high rounded-sm opacity-10"></div>
            <div className="bg-surface-container-high rounded-sm opacity-20"></div>
            <div className="bg-surface-container-high rounded-sm opacity-40"></div>
            <div className="bg-surface-container-high rounded-sm opacity-60"></div>
            {/* Row 5 (Low Prob) */}
            <div className="bg-surface-container-high rounded-sm opacity-5"></div>
            <div className="bg-surface-container-high rounded-sm opacity-5"></div>
            <div className="bg-surface-container-high rounded-sm opacity-10"></div>
            <div className="bg-surface-container-high rounded-sm opacity-20"></div>
            <div className="bg-surface-container-high/40 rounded-sm flex items-center justify-center group relative cursor-help hover:bg-surface-container-high/60 transition-colors">
              <Coins className="text-on-surface-variant w-5 h-5" />
              <div className="absolute bottom-full right-0 mb-2 w-48 p-3 bg-surface-container-highest border border-outline-variant/20 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
                <p className="text-xs font-bold text-on-surface mb-1">Token Burn</p>
                <p className="text-[10px] text-on-surface-variant">Low Probability / High Impact. Unexpected spike in LLM token usage.</p>
              </div>
            </div>
          </div>
          <div className="mt-12 flex flex-wrap gap-4">
            <span className="text-xs bg-surface-container-highest border border-outline-variant/20 px-3 py-1 rounded-full text-on-surface-variant"><b className="text-on-surface">API Latency:</b> Mid Prob / High Impact</span>
            <span className="text-xs bg-surface-container-highest border border-outline-variant/20 px-3 py-1 rounded-full text-on-surface-variant"><b className="text-on-surface">Token Burn:</b> Low Prob / High Impact</span>
            <span className="text-xs bg-surface-container-highest border border-outline-variant/20 px-3 py-1 rounded-full text-on-surface-variant"><b className="text-on-surface">Negative PR:</b> High Prob / Mid Impact</span>
          </div>
        </div>

        {/* Impact Cascades */}
        <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
          <div className="flex-1 bg-surface-container-low p-6 rounded-xl border border-outline-variant/10">
            <h3 className="text-lg font-medium mb-6">Active Failure Cascade</h3>
            <div className="space-y-6 relative">
              {/* Connecting Line */}
              <div className="absolute left-4 top-4 bottom-4 w-px bg-gradient-to-b from-error via-warning to-transparent"></div>
              
              <div className="relative z-10 flex gap-4">
                <div className="w-8 h-8 rounded-full bg-error flex items-center justify-center shadow-lg shadow-error/20 shrink-0">
                  <Database className="text-on-error w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-error">Database Cluster 01: OUTAGE</h4>
                  <p className="text-xs text-on-surface-variant mt-1">Core transaction storage unresponsive. 100% fail rate.</p>
                </div>
              </div>
              
              <div className="relative z-10 flex gap-4 ml-8">
                <div className="w-6 h-6 rounded-full bg-warning flex items-center justify-center shrink-0">
                  <ShoppingCart className="text-on-secondary w-3 h-3" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-warning">Checkout Module</h4>
                  <p className="text-xs text-on-surface-variant mt-1">Stalled at payment gateway hook. Retrying...</p>
                </div>
              </div>
              
              <div className="relative z-10 flex gap-4 ml-16">
                <div className="w-6 h-6 rounded-full bg-surface-container-highest border border-outline-variant flex items-center justify-center shrink-0">
                  <Users className="text-on-surface-variant w-3 h-3" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-on-surface-variant">User Onboarding</h4>
                  <p className="text-xs text-on-surface-variant/60 mt-1">Potential fallout: 1,400+ signups queued.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Mitigation Panel */}
          <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/10">
            <h3 className="text-lg font-medium mb-4">Countermeasures</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-surface-container rounded-lg">
                <div className="flex gap-3 items-center">
                  <div className="w-2 h-2 rounded-full bg-success"></div>
                  <div>
                    <p className="text-sm font-medium">Auto-Scale Nodes</p>
                    <p className="text-[10px] text-on-surface-variant uppercase">Status: Active</p>
                  </div>
                </div>
                <button className="text-xs font-bold text-on-surface-variant opacity-50 cursor-not-allowed">Executed</button>
              </div>
              <div className="flex items-center justify-between p-3 bg-surface-container-high rounded-lg border border-tertiary/20">
                <div className="flex gap-3 items-center">
                  <div className="w-2 h-2 rounded-full bg-warning"></div>
                  <div>
                    <p className="text-sm font-medium">Switch to Backup CDN</p>
                    <p className="text-[10px] text-on-surface-variant uppercase">Status: Triggered</p>
                  </div>
                </div>
                <button onClick={() => showToast('Executing Backup CDN switch...', 'info')} className="text-xs font-bold text-tertiary-fixed hover:bg-tertiary/10 px-2 py-1 rounded">Execute</button>
              </div>
              <div className="flex items-center justify-between p-3 bg-surface-container rounded-lg">
                <div className="flex gap-3 items-center">
                  <div className="w-2 h-2 rounded-full bg-outline"></div>
                  <div>
                    <p className="text-sm font-medium">Public Status Update</p>
                    <p className="text-[10px] text-on-surface-variant uppercase">Status: Pending</p>
                  </div>
                </div>
                <button onClick={() => showToast('Drafting public status update...', 'info')} className="text-xs font-bold text-tertiary-fixed hover:bg-tertiary/10 px-2 py-1 rounded">Execute</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Register Table */}
      <div className="bg-surface-container-low rounded-xl border border-outline-variant/10 overflow-hidden">
        <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
          <h3 className="text-lg font-medium">Full Risk Register</h3>
          <div className="flex gap-2">
            <button onClick={() => showToast('Filter options opened')} className="text-on-surface-variant hover:text-on-surface p-1"><Filter className="w-5 h-5" /></button>
            <button onClick={() => showToast('More options opened')} className="text-on-surface-variant hover:text-on-surface p-1"><MoreHorizontal className="w-5 h-5" /></button>
          </div>
        </div>
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-surface-container-highest/50 text-[11px] uppercase tracking-widest text-on-surface-variant">
                <th className="px-6 py-4 font-medium">Risk Identifier</th>
                <th className="px-6 py-4 font-medium">Severity</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">AI Owner</th>
                <th className="px-6 py-4 font-medium">Trend</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {[
                { id: "CRASH-001", desc: "Crash rate exceeds 5% threshold", severity: "CRITICAL", status: "UNSTABLE", owner: "Vanguard-X", trend: "↑↑" },
                { id: "LAT-002",   desc: "P95 latency exceeds 350ms SLA",   severity: "HIGH",     status: "Monitoring", owner: "Sentinel-9", trend: "↑" },
                { id: "TKT-003",   desc: "Support ticket volume surge (>150)",severity: "HIGH",    status: "Monitoring", owner: "Oracle-A",   trend: "↑" },
                { id: "DAU-004",   desc: "DAU dropped below 80% of baseline", severity: "HIGH",   status: "Monitoring", owner: "Sentinel-9", trend: "↑" },
              ].map((risk, i) => (
                <tr key={i} className="hover:bg-surface-container-high/40 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-medium text-on-surface">{risk.id}</span>
                    <p className="text-[10px] text-on-surface-variant">{risk.desc}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      risk.severity === 'CRITICAL' ? 'bg-error/10 text-error' :
                      risk.severity === 'HIGH' ? 'bg-warning/10 text-warning' :
                      'bg-outline/20 text-on-surface-variant'
                    }`}>{risk.severity}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={risk.status === 'UNSTABLE' ? 'text-error font-medium' : 'text-on-surface-variant'}>{risk.status}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded bg-tertiary/20 flex items-center justify-center text-[8px] font-bold text-tertiary">{risk.owner[0]}</span>
                      <span>{risk.owner}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={risk.trend.includes('↑↑') ? 'text-error font-black' : 'text-error'}>{risk.trend}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => showToast(`Opening details for ${risk.id}`)} className="text-tertiary-fixed font-bold hover:underline">Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 bg-surface-container-highest/20 flex justify-center">
          <button onClick={() => showToast('Loading more entries...')} className="text-xs text-on-surface-variant hover:text-on-surface font-medium flex items-center gap-1">
            Load More Entries
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
