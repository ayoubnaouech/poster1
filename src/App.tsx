/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from "react";
import { motion } from "motion/react";
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { 
  BarChart3, 
  BrainCircuit, 
  Search, 
  ShieldCheck, 
  Layers, 
  Cpu,
  User,
  GraduationCap,
  Calendar,
  Database,
  TrendingUp,
  GitBranch,
  Bot,
  Zap,
  CheckCircle2,
  Table,
  Activity,
  History,
  Info,
  Download
} from "lucide-react";

/**
 * Reusable panel component for the poster grid.
 */
const Panel = ({ title, children, className = "" }: { title: string, children: React.ReactNode, className?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    className={`bg-panel border border-white/5 rounded-xl p-5 shadow-xl shadow-black/20 overflow-hidden ${className}`}
  >
    <div className="flex items-center gap-3 mb-4">
      <div className="w-4 h-0.5 bg-teal rounded-full" />
      <h3 className="text-teal font-bold text-[10px] uppercase tracking-[0.2em] leading-none">
        {title}
      </h3>
    </div>
    <div className="text-text-muted text-[11.5px] leading-relaxed">
      {children}
    </div>
  </motion.div>
);

/**
 * KPI component for the header.
 */
const KPI = ({ label, value, unit = "" }: { label: string, value: string, unit?: string }) => (
  <div className="bg-panel-light border border-white/10 rounded-lg p-3 text-center min-w-[90px] shadow-lg">
    <div className="font-mono text-xl font-medium text-teal leading-none mb-1">
      {value}<span className="text-xs ml-0.5">{unit}</span>
    </div>
    <div className="text-[9px] uppercase tracking-wider text-text-muted font-bold">{label}</div>
  </div>
);

/**
 * Mini bar chart for feature importance or correlation.
 */
const FeatureBar = ({ label, value, colorClass }: { label: string, value: number, colorClass: string }) => (
  <div className="grid grid-cols-[1fr_2fr_35px] items-center gap-3">
    <div className="text-[10px] text-text-muted truncate uppercase tracking-tighter tabular-nums">{label}</div>
    <div className="h-1.5 bg-navy-light rounded-full overflow-hidden">
      <div 
        className={`h-full ${colorClass} rounded-full`}
        style={{ width: `${Math.abs(value) * 100}%` }}
      />
    </div>
    <div className="text-[10px] font-mono text-right text-text-main">
      {value > 0 ? "+" : ""}{value.toFixed(2)}
    </div>
  </div>
);

export default function App() {
  const posterRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = async () => {
    if (!posterRef.current || isGenerating) return;

    try {
      setIsGenerating(true);
      
      // Explicitly calculate the dimensions of the full content
      const width = posterRef.current.scrollWidth;
      const height = posterRef.current.scrollHeight;

      const options = {
        width,
        height,
        filter: (node: HTMLElement) => {
          return !node.classList?.contains('no-print');
        },
        pixelRatio: 2, // High resolution
        backgroundColor: '#07111f',
        style: {
          // Reset positioning/transformations that might interfere with capture
          transform: 'none',
          margin: '0',
          padding: '40px', // Maintain padding in the export
        }
      };

      const dataUrl = await toPng(posterRef.current, options);
      
      // Create PDF with dynamic format matching the captured image height
      const pdf = new jsPDF({
        orientation: width > height ? 'landscape' : 'portrait',
        unit: 'px',
        format: [width, height],
      });

      pdf.addImage(dataUrl, 'PNG', 0, 0, width, height);
      pdf.save('US-Housing-Market-Analysis-Poster.pdf');
    } catch (error) {
      console.error('Failed to generate PDF:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div 
      ref={posterRef}
      id="poster-container" 
      className="min-h-screen bg-navy text-text-main font-sans p-10 selection:bg-teal/20 selection:text-teal overflow-x-hidden relative"
    >
      <div className="max-w-[1200px] mx-auto space-y-5">
        
        {/* BACKGROUND ACCENTS */}
        <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
          <div className="absolute -top-24 -left-20 w-[600px] h-[400px] bg-teal/5 blur-[120px] rounded-full" />
          <div className="absolute -bottom-24 -right-20 w-[500px] h-[300px] bg-amber/5 blur-[100px] rounded-full" />
        </div>

        {/* ── HEADER ── */}
        <header className="grid grid-cols-1 lg:grid-cols-[1fr_auto] items-start gap-10 border-b border-white/10 pb-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-panel border border-white/10 rounded-md px-3 py-1 text-[10px] uppercase font-semibold text-text-muted tracking-wide">IT Business School · Tunisia</span>
              <span className="bg-teal/10 border border-teal/20 rounded-md px-3 py-1 text-[10px] uppercase font-bold text-teal tracking-wide tabular-nums">Academic Year 2025 – 2026</span>
              <span className="bg-panel border border-white/10 rounded-md px-3 py-1 text-[10px] uppercase font-semibold text-text-muted tracking-wide">Data Mining & Machine Learning</span>
              <button 
                onClick={handleDownload}
                disabled={isGenerating}
                className="no-print ml-auto flex items-center gap-2 bg-teal/10 hover:bg-teal/20 disabled:opacity-50 disabled:cursor-not-allowed border border-teal/30 text-teal px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer"
              >
                {isGenerating ? (
                  <div className="w-3 h-3 border-2 border-teal border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Download size={12} />
                )}
                {isGenerating ? "Processing..." : "Download PDF"}
              </button>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-serif font-black leading-[1.1] tracking-tight">
              US Housing Market <span className="text-teal">Analysis and Prediction</span><br/>
              <span className="text-[0.8em]">Using Data Mining and Advanced Machine Learning</span>
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div className="flex items-center gap-2 group cursor-default">
                <div className="w-8 h-8 rounded-full bg-navy-light border border-white/10 flex items-center justify-center text-text-muted transition-colors group-hover:border-teal/50 group-hover:text-teal">
                  <User size={14} />
                </div>
                <div>
                  <div className="text-xs font-bold">Ayoub Naouech & Rayen Belhadj</div>
                  <div className="text-[10px] text-text-muted font-medium">BDS Students</div>
                </div>
              </div>
              <div className="flex items-center gap-2 group cursor-default">
                <div className="w-8 h-8 rounded-full bg-navy-light border border-white/10 flex items-center justify-center text-text-muted transition-colors group-hover:border-teal/50 group-hover:text-teal">
                  <GraduationCap size={14} />
                </div>
                <div>
                  <div className="text-xs font-bold text-text-muted">Supervisor: <span className="text-text-main">Kaouether Ben Ali</span></div>
                  <div className="text-[10px] text-[#475569] font-medium uppercase tracking-widest">Scientific Reviewer</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center lg:items-end gap-5">
            <div className="flex gap-4">
              <KPI label="Observations" value="242" />
              <KPI label="Features" value="27" />
              <KPI label="Timespan" value="20" unit="yr" />
              <KPI label="Best R²" value="0.92" />
            </div>
            <div className="flex flex-wrap justify-center lg:justify-end gap-2 max-w-[400px]">
              {["CRISP-DM", "Ridge Regression", "Random Forest", "KMeans · PCA", "OLAP", "Streamlit", "Reinforcement"].map((m, i) => (
                <span key={i} className="px-2 py-0.5 bg-panel-light border border-white/5 rounded-full text-[9px] text-text-muted font-medium uppercase tracking-widest shadow-inner">
                  {m}
                </span>
              ))}
            </div>
          </div>
        </header>

        {/* ── MAIN CONTENT GRID ── */}
        <main className="grid grid-cols-1 md:grid-cols-[1fr_1.8fr_1fr] gap-5 items-start">
          
          {/* COLUMN 1: BASIS & DATA */}
          <div className="grid grid-cols-1 gap-5">
            <Panel title="Motivation">
              <p className="mb-3">
                The U.S. housing market is a complex ecosystem sensitive to <strong className="text-text-main">macroeconomic shocks</strong>. Traditional models often miss non-linear interactions across cycles.
              </p>
              <p>
                We apply a complete <strong className="text-teal">CRISP-DM workflow</strong> to quantify drivers like mortgage rates and unemployment, transforming raw signals into <strong className="text-text-main">decision-grade intelligence</strong>.
              </p>
            </Panel>

            <Panel title="Dataset & Target">
              <div className="grid grid-cols-2 gap-3 mb-5">
                {[
                  { lbl: "Start Year", val: "2004", c: "text-amber" },
                  { lbl: "End Year", val: "2024", c: "text-sky" },
                  { lbl: "Frequency", val: "Monthly", c: "text-rose" },
                  { lbl: "Target", val: "HPI", c: "text-teal" }
                ].map((item, i) => (
                  <div key={i} className="bg-panel-light border border-white/5 rounded-lg p-2.5 text-center">
                    <div className={`font-mono text-base font-bold ${item.c}`}>{item.val}</div>
                    <div className="text-[9px] uppercase tracking-widest text-text-muted mt-0.5">{item.lbl}</div>
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                <h4 className="text-[9px] uppercase tracking-[0.15em] text-text-muted font-bold mb-3 flex items-center gap-2">
                  <Activity size={10} className="text-teal" /> Top Correlations (HPI)
                </h4>
                <div className="space-y-2.5">
                  <FeatureBar label="Income-to-Mortgage" value={0.93} colorClass="bg-teal" />
                  <FeatureBar label="Median Income" value={0.89} colorClass="bg-teal" />
                  <FeatureBar label="Consumer Sentiment" value={0.74} colorClass="bg-sky" />
                  <FeatureBar label="Unemployment Rate" value={-0.62} colorClass="bg-rose opacity-80" />
                  <FeatureBar label="Mortgage Rate" value={-0.44} colorClass="bg-rose opacity-60" />
                </div>
              </div>
            </Panel>

            <Panel title="Feature Engineering">
              <ul className="space-y-2.5">
                {[
                  { icon: <History />, color: "text-teal", label: "Target Autoregression", detail: "HPI_lag1, HPI_lag3 capture momentum" },
                  { icon: <Zap />, color: "text-amber", label: "Smoothed Trends", detail: "Unemployment_roll3 for volatility filtering" },
                  { icon: <TrendingUp />, color: "text-sky", label: "Affordability Ratios", detail: "Income_to_Mortgage provides context" },
                  { icon: <GitBranch />, color: "text-rose", label: "Macro Pressure Index", detail: "CPI_to_Interest ratio for regime shifts" }
                ].map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <div className={`${item.color} mt-1`}>{React.cloneElement(item.icon as React.ReactElement, { size: 12 })}</div>
                    <div>
                      <div className="font-bold text-text-main tracking-tight leading-tight">{item.label}</div>
                      <div className="text-[10px] text-text-muted mt-0.5">{item.detail}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>

          {/* COLUMN 2: PROCESS & RESULTS */}
          <div className="grid grid-cols-1 gap-5">
            {/* WORKFLOW BAR */}
            <Panel title="CRISP-DM Analytical Pipeline">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                  { step: "01", title: "Biz Goal", icon: <Search/> },
                  { step: "02", title: "Data Prep", icon: <Layers/> },
                  { step: "03", title: "Explore", icon: <Database/> },
                  { step: "04", title: "Models", icon: <Cpu/> },
                  { step: "05", title: "Evaluate", icon: <ShieldCheck/> },
                  { step: "06", title: "Deploy", icon: <CheckCircle2/> }
                ].map((step, i) => (
                  <div key={i} className="bg-panel-light border border-white/5 rounded-lg p-2.5 group hover:border-teal/30 transition-all flex flex-col items-center text-center">
                    <div className="text-teal font-mono text-[9px] mb-1.5">{step.step}</div>
                    <div className="text-text-muted mb-2 group-hover:text-teal group-hover:scale-110 transition-transform">
                      {React.cloneElement(step.icon as React.ReactElement, { size: 14 })}
                    </div>
                    <div className="text-[9px] font-bold uppercase tracking-wider text-text-main leading-none">{step.title}</div>
                  </div>
                ))}
              </div>
            </Panel>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <Panel title="Supervised Machine Learning">
                <div className="space-y-4">
                  <div className="bg-navy-light border border-white/5 rounded-xl p-4 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                      <Zap className="text-teal" size={40} />
                    </div>
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-text-main">Random Forest</h4>
                      <span className="text-[9px] bg-teal/15 text-teal px-2 py-0.5 rounded-full font-bold uppercase tracking-widest border border-teal/20">Alpha Model</span>
                    </div>
                    <p className="text-[10px] text-text-muted mb-3 italic">Ensemble modeling (300 trees) captures non-linear shocks.</p>
                    <div className="grid grid-cols-3 gap-2 text-center border-t border-white/5 pt-3">
                      <div><div className="text-[9px] text-[#475569] uppercase font-bold">R²</div><div className="text-teal font-mono font-bold">0.92</div></div>
                      <div><div className="text-[9px] text-[#475569] uppercase font-bold">MAE</div><div className="text-teal font-mono font-bold">1.80</div></div>
                      <div><div className="text-[9px] text-[#475569] uppercase font-bold">RMSE</div><div className="text-teal font-mono font-bold">2.40</div></div>
                    </div>
                  </div>

                  <div className="bg-navy-light border border-white/5 rounded-xl p-4 opacity-70 hover:opacity-100 transition-opacity">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-text-main">Ridge Regression</h4>
                      <span className="text-[9px] text-text-muted font-bold uppercase tracking-widest">Baseline</span>
                    </div>
                    <p className="text-[10px] text-text-muted mb-3 italic">Stable regularized linear mapping of macro factors.</p>
                    <div className="grid grid-cols-3 gap-2 text-center opacity-70">
                      <div><div className="text-[9px] text-[#475569] uppercase font-bold">R²</div><div className="font-mono font-bold text-text-main">0.85</div></div>
                      <div><div className="text-[9px] text-[#475569] uppercase font-bold">MAE</div><div className="font-mono font-bold text-text-main">2.50</div></div>
                      <div><div className="text-[9px] text-[#475569] uppercase font-bold">RMSE</div><div className="font-mono font-bold text-text-main">3.20</div></div>
                    </div>
                  </div>
                </div>
              </Panel>

              <Panel title="Unsupervised Discovery">
                <div className="space-y-2.5">
                  {[
                    { tag: "KMeans", text: "Identifies 3 market regimes: Expansion, High-Rate Stress, and Crisis-Transition.", c: "bg-teal/15 text-teal" },
                    { tag: "PCA", text: "Compresses 20 indicators into 2 components capturing 70% of macro variance.", c: "bg-sky/15 text-sky" },
                    { tag: "Isolation", text: "Detects structural anomalies in 2008-09 and 2020 as non-random shocks.", c: "bg-rose/15 text-rose" },
                    { tag: "DBSCAN", text: "Separates dense market patterns from noise observations and regime pivots.", c: "bg-amber/15 text-amber" }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-3 bg-panel-light p-2 rounded-lg border border-white/5">
                      <span className={`h-fit font-mono text-[9px] px-1.5 py-0.5 rounded ${item.c}`}>{item.tag}</span>
                      <p className="text-[9.5px] leading-tight text-text-muted">
                        <span className="text-text-main font-medium">{item.text.split(":")[0]}</span>
                        {item.text.includes(":") ? ":" + item.text.split(":")[1] : ""}
                      </p>
                    </div>
                  ))}
                </div>
              </Panel>
            </div>

            <Panel title="Model Selection Benchmarks (Regression vs Classification)">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-5 h-[200px]">
                 <div className="flex flex-col justify-between h-full bg-navy-light/50 p-4 rounded-xl border border-white/5">
                    <div className="flex items-center gap-2 mb-4">
                      <Activity size={14} className="text-teal" />
                      <div className="text-[10px] font-bold text-text-main uppercase tracking-widest">Target Path Analysis</div>
                    </div>
                    {/* Simplified line chart representation with SVG */}
                    <div className="flex-1 w-full relative group">
                      <svg className="w-full h-full" viewBox="0 0 200 80">
                        <polyline
                          fill="none"
                          stroke="#1bbfa9"
                          strokeWidth="2"
                          points="0,60 20,55 40,65 60,40 80,45 100,20 120,30 140,10 160,15 180,5 200,8"
                          className="opacity-30 group-hover:opacity-100 transition-opacity"
                        />
                        <polyline
                          fill="none"
                          stroke="#ffffff"
                          strokeWidth="1.5"
                          strokeDasharray="4 2"
                          points="0,62 20,58 40,67 60,43 80,48 100,23 120,33 140,13 160,18 180,8 200,11"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                         <div className="bg-panel border border-teal/30 px-3 py-1.5 rounded-lg text-[9px] shadow-2xl">
                           <span className="text-teal font-bold uppercase tracking-widest">Trend Logic:</span><br/>
                           Positive momentum persists into 2026 forecast view.
                         </div>
                      </div>
                    </div>
                    <div className="mt-2 text-[9px] text-[#475569] italic text-center">Prediction confidence increases by 12% using lagged exogenous factors.</div>
                 </div>
                 <div className="bg-navy-light/50 p-4 rounded-xl border border-white/5 flex flex-col">
                    <div className="flex items-center gap-2 mb-4">
                      <BarChart3 size={14} className="text-teal" />
                      <div className="text-[10px] font-bold text-text-main uppercase tracking-widest">Model Stability Ranking</div>
                    </div>
                    <div className="flex-1 flex flex-col gap-2.5">
                       {[
                         { m: "Random Forest", v: 0.92, c: "bg-teal" },
                         { m: "Gradient Boost", v: 0.90, c: "bg-teal/80" },
                         { m: "Ridge Linear", v: 0.85, c: "bg-amber" },
                         { m: "Elastic Net", v: 0.82, c: "bg-amber/80" },
                         { m: "Classic OLS", v: 0.78, c: "bg-navy-light" }
                       ].map((r, i) => (
                         <div key={i} className="space-y-1">
                           <div className="flex justify-between text-[8px] uppercase tracking-widest text-[#64748B]"><span>{r.m}</span><span>{r.v}</span></div>
                           <div className="h-1 bg-navy-light rounded-full overflow-hidden w-full"><div className={`h-full ${r.c}`} style={{ width: `${r.v * 100}%` }} /></div>
                         </div>
                       ))}
                    </div>
                 </div>
               </div>
            </Panel>
          </div>

          {/* COLUMN 3: PLATFORM & CONCLUSION */}
          <div className="grid grid-cols-1 gap-5">
            <Panel title="Intelligence Platform">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: <Bot />, label: "AI Chatbot", detail: "Natural Query" },
                  { icon: <BrainCircuit />, label: "Reward Engine", detail: "Q-Learning" },
                  { icon: <TrendingUp />, label: "Forecast", detail: "Iterative" },
                  { icon: <GitBranch />, label: "3D OLAP", detail: "Pivot Cubes" },
                  { icon: <Table />, label: "Registry", detail: "Track Models" },
                  { icon: <ShieldCheck />, label: "Governance", detail: "Drift Monitor" }
                ].map((item, i) => (
                  <div key={i} className="bg-panel-light border border-white/5 p-3 rounded-lg flex flex-col items-center transition-all hover:bg-navy-light cursor-default text-center group">
                    <div className="text-teal group-hover:text-amber transition-colors mb-2">
                       {React.cloneElement(item.icon as React.ReactElement, { size: 16 })}
                    </div>
                    <div className="text-[10px] font-bold uppercase tracking-widest">{item.label}</div>
                    <div className="text-[8px] text-text-muted font-mono leading-none mt-1 opacity-60 group-hover:opacity-100">{item.detail}</div>
                  </div>
                ))}
              </div>
              <div className="mt-3 bg-teal/10 border border-teal/10 p-2 rounded-lg text-center">
                 <p className="text-[9px] text-teal font-bold tracking-widest uppercase">22 Interactive Modules Processed</p>
              </div>
            </Panel>

            <Panel title="Key Impact Findings">
               <ul className="space-y-3">
                 {[
                   { icon: <CheckCircle2 />, text: "Random Forest effectively identifies non-linear interactions across variable horizons." },
                   { icon: <Zap />, text: "Income-to-Mortgage ratio remains the primary alpha driver for national house price elasticity." },
                   { icon: <Info />, text: "Supply constraints explain price resilience observed during the 2022-2024 rate hikers." }
                 ].map((f, i) => (
                   <li key={i} className="flex gap-3 bg-panel-light p-3 rounded-lg border-l-2 border-teal border-r border-y border-white/5">
                      <div className="text-teal mt-0.5">{React.cloneElement(f.icon as React.ReactElement, { size: 14 })}</div>
                      <p className="text-[10px] text-[#cbd5e1] font-medium leading-normal">{f.text}</p>
                   </li>
                 ))}
               </ul>
            </Panel>

            <Panel title="Future Research Vectors">
               <div className="grid grid-cols-2 gap-3">
                 {[
                   { s: "FRED/NAR APIs", d: "Live ingestion for drift recalibration." },
                   { s: "Regional Deep-Dive", d: "State/Zip level heterogeneity analysis." },
                   { s: "LLM Orchestration", d: "Advanced RAG for autonomous market theory reporting." },
                   { s: "Deep Forecasting", d: "Long Short-Term Memory (LSTM) neural networks." }
                 ].map((v, i) => (
                   <div key={i} className="bg-navy-light p-2.5 rounded-lg border border-white/5 flex flex-col gap-1 shadow-inner">
                      <div className="text-[10px] font-black text-amber uppercase tracking-widest italic leading-tight">{v.s}</div>
                      <p className="text-[9px] text-text-muted leading-tight">{v.d}</p>
                   </div>
                 ))}
               </div>
            </Panel>

            <Panel title="Concluding Statement">
              <div className="space-y-4">
                <p className="font-serif italic text-sm text-text-main border-l border-white/20 pl-4 py-1">
                  "Housing intelligence is not a single model score; it's a synthesis of theory, multidimensional scaling, and multi-model consensus."
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                   <div className="flex -space-x-3">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full border border-navy bg-navy-light flex items-center justify-center overflow-hidden ring-2 ring-panel">
                          <User size={12} className="text-text-muted" />
                        </div>
                      ))}
                   </div>
                   <div className="text-right">
                      <div className="text-[9px] font-black uppercase tracking-widest text-[#475569]">ITBS • Hub Program 2026</div>
                      <div className="text-[8px] font-mono text-teal">Tunis, Geneva, Global</div>
                   </div>
                </div>
              </div>
            </Panel>
          </div>
        </main>

        {/* ── FOOTER ── */}
        <footer className="pt-10 border-t border-white/10 flex flex-col lg:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-10">
             <div className="flex flex-col">
               <span className="text-[10px] text-text-muted font-bold uppercase tracking-widest leading-none mb-1">Keywords:</span>
               <div className="flex flex-wrap gap-2">
                 {["Housing Market", "Random Forest", "Ridge", "OLAP", "Reinforcement", "CRISP-DM", "Streamlit"].map((k, i) => (
                   <span key={i} className="text-[9px] text-[#475569]">{k}{i < 6 && " ·"}</span>
                 ))}
               </div>
             </div>
             <div className="flex flex-col gap-2">
               <span className="text-[9px] font-mono text-text-muted uppercase opacity-40">System Build v1.4.0</span>
               <div className="flex gap-2">
                 {["Vite", "Gemini", "Tailwind", "Lucide"].map((t, i) => (
                   <span key={i} className="text-[8px] px-2 py-0.5 border border-white/10 rounded-full font-mono text-teal lowercase bg-white/[0.02]">{t}</span>
                 ))}
               </div>
             </div>
          </div>
          
          <div className="flex flex-col items-center lg:items-end gap-2 shrink-0">
             <div className="flex items-center gap-3">
               <span className="text-[10px] font-bold text-teal animate-pulse uppercase tracking-[0.2em]">Scientific Intelligence Active</span>
               <div className="w-16 h-2 bg-panel-light border border-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ x: [-64, 64] }}
                    transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                    className="w-16 h-full bg-teal opacity-40 shadow-[0_0_10px_#1bbfa9]"
                  />
               </div>
             </div>
             <p className="text-[9px] text-[#475569] uppercase tracking-widest">© 2026 ALL RIGHTS RESERVED • ITBS TUNISIA</p>
          </div>
        </footer>

      </div>
    </div>
  );
}
