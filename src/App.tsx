/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { 
  Home, 
  TrendingUp, 
  BarChart3, 
  BrainCircuit, 
  Search, 
  ShieldCheck, 
  Layers, 
  Cpu,
  User,
  GraduationCap,
  Calendar,
  ArrowRight,
  Database,
  LineChart,
  GitBranch,
  Bot
} from "lucide-react";

const Section = ({ title, children, className = "" }: { title: string, children: React.ReactNode, className?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className={`bg-[#111827] rounded-xl shadow-sm border border-[#1F2937] overflow-hidden ${className}`}
  >
    <div className="px-5 py-3 border-b border-[#334155]">
      <h3 className="text-[#38BDF8] font-bold text-xs uppercase tracking-widest flex items-center gap-2">
        <div className="w-1.5 h-1.5 bg-[#38BDF8] rounded-full"></div>
        {title}
      </h3>
    </div>
    <div className="p-5 text-[#94A3B8] text-xs leading-relaxed">
      {children}
    </div>
  </motion.div>
);

const Badge = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/20 ${className}`}>
    {children}
  </span>
);

export default function App() {
  return (
    <div id="poster-root" className="min-h-screen bg-[#0A0C10] text-[#E2E8F0] font-sans p-8 md:p-12 selection:bg-[#38BDF8]/20 selection:text-[#38BDF8]">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* HEADER */}
        <header className="flex flex-col md:flex-row justify-between items-center md:items-end border-b border-[#334155] pb-8 mb-8 gap-8">
          <div className="max-w-3xl text-center md:text-left space-y-3 flex-1">
            <h1 className="text-4xl md:text-5xl font-serif font-light text-[#F8FAFC] tracking-tight leading-tight italic">
              US Housing Market Analysis and Prediction Using Data Mining and Machine Learning: <br/>
              <span className="not-italic font-sans font-semibold text-[#38BDF8]">National Trends and Macroeconomic Drivers</span>
            </h1>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 text-[#94A3B8] font-medium text-sm">
              <div className="flex items-center gap-1.5 border-r border-[#334155] pr-6">
                <User size={14} className="text-[#38BDF8]" />
                <span>Ayoub Naouech & Rayen Belhadj</span>
              </div>
              <div className="flex items-center gap-1.5 border-r border-[#334155] pr-6">
                <GraduationCap size={14} className="text-[#38BDF8]" />
                <span>Supervisor: Kaouther Ben Ali</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar size={14} className="text-[#38BDF8]" />
                <span>Academic Year 2025–2026</span>
              </div>
            </div>
          </div>

          <div className="text-right flex flex-col items-center md:items-end shrink-0">
            <div className="w-20 h-20 bg-gradient-to-br from-[#38BDF8] to-[#1D4ED8] rounded-full mb-3 shadow-lg shadow-blue-900/20 flex flex-col items-center justify-center border border-white/10">
              <span className="text-xl font-black text-white">IT</span>
              <span className="text-[6px] uppercase tracking-tighter text-center text-white/80 leading-tight font-bold">Business School</span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#64748B]">Project ID: ITBS-2026-HPI</p>
          </div>
        </header>

        {/* MAIN POSTER GRID */}
        <main className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* COLUMN 1: INTRO & METHODOLOGY */}
          <div className="space-y-8">
            <Section title="01. Abstract">
              <p>
                This project explores data mining and machine learning techniques to analyze and predict US housing market dynamics. 
                The objective is to study the influence of macroeconomic variables like inflation, unemployment, and interest rates 
                on housing prices using a structured <strong>CRISP-DM</strong> workflow.
              </p>
            </Section>

            <Section title="02. Introduction">
              <div className="space-y-4">
                <p>
                  The US housing market is a cornerstone of economic stability, sensitive to monetary policy shocks and labor market 
                  shifts. Traditional descriptive methods often fail to capture complex non-linear interactions.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#0F172A] border border-[#1E293B] p-3 rounded-lg text-center">
                    <div className="text-[10px] font-bold text-[#38BDF8] uppercase tracking-widest mb-1">Target</div>
                    <div className="text-xl font-light text-[#F8FAFC]">HPI</div>
                  </div>
                  <div className="bg-[#0F172A] border border-[#1E293B] p-3 rounded-lg text-center">
                    <div className="text-[10px] font-bold text-[#38BDF8] uppercase tracking-widest mb-1">Variables</div>
                    <div className="text-xl font-light text-[#F8FAFC]">28+</div>
                  </div>
                </div>
              </div>
            </Section>

            <Section title="03. Methodology: CRISP-DM">
              <div className="space-y-4">
                {[
                  { icon: <Search size={12}/>, label: "Business Understanding", text: "Goal: Decisions based on data" },
                  { icon: <Database size={12}/>, label: "Data Understanding", text: "242 Rows, 28 Columns" },
                  { icon: <Layers size={12}/>, label: "Data Preparation", text: "Cleaning, Lags, Rolling Means" },
                  { icon: <Cpu size={12}/>, label: "Modeling", text: "Ridge & Random Forest" },
                  { icon: <ShieldCheck size={12}/>, label: "Evaluation", text: "R2, MAE, RMSE metrics" },
                  { icon: <Layers size={12}/>, label: "Deployment", text: "Streamlit Intelligence Platform" }
                ].map((step, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="mt-1 flex-shrink-0 w-6 h-6 bg-[#111827] border border-[#1F2937] text-[#38BDF8] rounded flex items-center justify-center shadow-sm">
                      {step.icon}
                    </div>
                    <div>
                      <div className="font-bold text-[#F8FAFC] text-[10px] uppercase tracking-wide">{step.label}</div>
                      <div className="text-[#64748B] text-[10px]">{step.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          </div>

          {/* COLUMN 2: DATA & ANALYSIS */}
          <div className="space-y-8">
            <Section title="04. Exploratory Data Analysis" className="md:h-[420px] flex flex-col">
              <div className="space-y-6 h-full flex flex-col">
                <div className="space-y-3">
                  <div className="text-[10px] text-[#64748B] font-bold uppercase tracking-widest flex justify-between">
                    <span>Correlation Hierarchy</span>
                    <span className="text-[#38BDF8]">Strongest Links</span>
                  </div>
                  <div className="space-y-3 bg-[#0F172A] p-4 rounded-lg border border-[#1E293B]">
                    {[
                      { label: "Construction Cost", value: 0.87, color: "bg-[#38BDF8]" },
                      { label: "Interest Rate", value: -0.42, color: "bg-[#1D4ED8]" },
                      { label: "Unemployment", value: -0.57, color: "bg-[#1E40AF]" },
                      { label: "Inflation CPI", value: 0.72, color: "bg-[#60A5FA]" }
                    ].map((item, i) => (
                      <div key={i} className="space-y-1.5">
                        <div className="flex justify-between text-[9px] font-mono uppercase tracking-tighter text-[#94A3B8]">
                          <span>{item.label}</span>
                          <span className={item.value > 0 ? "text-[#38BDF8]" : "text-red-400"}>{item.value > 0 ? "+" : ""}{item.value}</span>
                        </div>
                        <div className="w-full bg-[#334155] h-1.5 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${item.color} rounded-full transition-all duration-1000 shadow-[0_0_8px_rgba(56,189,248,0.3)]`}
                            style={{ width: `${Math.abs(item.value) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-[#0F172A] to-[#111827] rounded-lg p-5 flex-1 flex flex-col justify-center items-center gap-4 text-center border border-[#1E293B] shadow-inner">
                  <BarChart3 className="text-[#38BDF8] drop-shadow-[0_0_10px_rgba(56,189,248,0.4)]" size={32} />
                  <div>
                    <div className="text-[#38BDF8] font-bold text-[10px] uppercase italic tracking-[0.2em]">Macro Trends</div>
                    <p className="text-[#64748B] text-[10px] mt-2 italic font-serif leading-relaxed px-2">
                      "Prices are resilient even under high rates due to supply shortages and demand shifts."
                    </p>
                  </div>
                </div>
              </div>
            </Section>

            <Section title="05. Biden vs Trump Administration">
              <div className="space-y-5">
                <p className="text-[10px] italic text-[#64748B] border-l border-[#334155] pl-3">Snapshot comparison of mean indicators:</p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="font-bold text-[10px] text-[#F8FAFC] uppercase tracking-widest border-b border-[#334155] pb-2">Trump (2017-2020)</div>
                    <div className="text-[10px] space-y-1.5 uppercase font-medium text-[#94A3B8]">
                      <div className="flex justify-between"><span>HPI:</span> <span className="font-bold text-[#F8FAFC]">198.5</span></div>
                      <div className="flex justify-between"><span>Rate:</span> <span className="font-bold text-[#F8FAFC]">1.4%</span></div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="font-bold text-[10px] text-[#F8FAFC] uppercase tracking-widest border-b border-[#334155] pb-2">Biden (2021-2024)</div>
                    <div className="text-[10px] space-y-1.5 uppercase font-medium text-[#94A3B8]">
                      <div className="flex justify-between"><span>HPI:</span> <span className="font-bold text-[#38BDF8]">285.2</span></div>
                      <div className="flex justify-between"><span>Rate:</span> <span className="font-bold text-[#38BDF8]">3.2%</span></div>
                    </div>
                  </div>
                </div>
                <div className="p-3 bg-[#0F172A] border-l-2 border-[#38BDF8] rounded-r-lg">
                  <p className="text-[9px] font-bold text-[#38BDF8] uppercase tracking-widest mb-1">Analysis Outcome</p>
                  <p className="text-[#E2E8F0] text-[11px] leading-snug">Acceleration of prices during Biden administration despite rate hikes.</p>
                </div>
              </div>
            </Section>
          </div>

          {/* COLUMN 3: MODELS & CONCLUSION */}
          <div className="space-y-8">
            <Section title="06. Predictive Models">
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <div className="font-bold text-[#F8FAFC] text-[10px] uppercase tracking-widest">Random Forest</div>
                    <Badge className="bg-[#064E3B] text-[#10B981] border-[#10B981]/20">Champion Model</Badge>
                  </div>
                  <div className="bg-[#0F172A] p-4 rounded-lg border border-[#1E293B] shadow-inner">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="space-y-1">
                        <div className="text-[9px] text-[#64748B] uppercase tracking-widest">R2 Score</div>
                        <div className="font-light text-lg text-[#38BDF8]">0.92</div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-[9px] text-[#64748B] uppercase tracking-widest">MAE</div>
                        <div className="font-light text-lg text-[#38BDF8]">1.80</div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-[9px] text-[#64748B] uppercase tracking-widest">RMSE</div>
                        <div className="font-light text-lg text-[#38BDF8]">2.40</div>
                      </div>
                    </div>
                  </div>
                  <p className="text-[10px] text-[#64748B] mt-3 leading-relaxed">Captured non-linear shocks and interacting variables effectively.</p>
                </div>

                <div className="pt-2 border-t border-[#1F2937]">
                  <div className="font-bold text-[#F8FAFC] text-[10px] uppercase tracking-widest mb-2">Ridge Regression</div>
                  <div className="bg-[#0F172A] p-4 rounded-lg border border-[#1E293B] shadow-inner">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="space-y-1">
                        <div className="text-[9px] text-[#64748B] uppercase tracking-widest">R2</div>
                        <div className="font-light text-lg text-[#94A3B8]">0.85</div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-[9px] text-[#64748B] uppercase tracking-widest">MAE</div>
                        <div className="font-light text-lg text-[#94A3B8]">2.50</div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-[9px] text-[#64748B] uppercase tracking-widest">RMSE</div>
                        <div className="font-light text-lg text-[#94A3B8]">3.20</div>
                      </div>
                    </div>
                  </div>
                  <p className="text-[10px] text-[#64748B] mt-3 leading-relaxed">Stable baseline with strong interpretability for key drivers.</p>
                </div>
              </div>
            </Section>

            <Section title="07. Intelligence Platform">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: <Bot size={14}/>, label: "AI Chatbot", detail: "Natural language query" },
                  { icon: <BrainCircuit size={14}/>, label: "Reinforcement", detail: "Q-Learning Market Simulation" },
                  { icon: <TrendingUp size={14}/>, label: "Forecast", detail: "Iterative time-series" },
                  { icon: <GitBranch size={14}/>, label: "OLAP Cube", detail: "3D segmentation" }
                ].map((item, i) => (
                  <div key={i} className="bg-[#0F172A] border border-[#1E293B] p-4 rounded-lg group cursor-default transition-all hover:border-[#38BDF8]/50 shadow-lg">
                    <div className="text-[#38BDF8] mb-2 group-hover:scale-110 transition-transform">{item.icon}</div>
                    <div className="font-bold text-[9px] uppercase tracking-[0.15em] text-[#F8FAFC]">{item.label}</div>
                    <div className="text-[#64748B] text-[8px] leading-tight mt-1 font-mono tracking-tighter">{item.detail}</div>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="08. Conclusions">
              <div className="space-y-4">
                <p className="font-medium text-[#F8FAFC] leading-snug">
                  Housing price elasticity is best captured through a multi-model ensemble approach.
                </p>
                <div className="bg-[#1E293B] p-4 rounded-lg flex items-start gap-4 border border-[#334155 shadow-lg shadow-black/20">
                  <ShieldCheck className="text-[#38BDF8] shrink-0 mt-0.5" size={20} />
                  <p className="text-[11px] font-medium text-[#F1F5F9] leading-relaxed">
                    Machine learning provides decision-grade signals that outperform traditional linear averages, identifying supply friction and demand persistence as primary alpha factors.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-[#334155]">
                  <div className="flex -space-x-3">
                    {[1, 2].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border border-[#334155] bg-[#0F172A] flex items-center justify-center overflow-hidden">
                        <User size={14} className="text-[#64748B]" />
                      </div>
                    ))}
                  </div>
                  <div className="text-[9px] text-[#475569] uppercase tracking-[0.2em]">ITBS • Project 2026</div>
                </div>
              </div>
            </Section>
          </div>
        </main>

        {/* FOOTER BAR */}
        <footer className="mt-12 pt-6 border-t border-[#334155] flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] text-[#475569] tracking-widest uppercase">
          <div className="flex flex-col gap-1">
            <span className="text-[#64748B] font-bold">Supported by the IT Business School Council</span>
            <span>Tunis Hub for Economic Data Science</span>
          </div>
          
          <div className="flex space-x-6 items-center">
            {["Scikit-Learn", "Vite", "Gemini", "Tailwind"].map((tech, i) => (
              <span key={i} className="text-[9px] px-2 py-0.5 border border-[#334155] rounded text-[#475569] lowercase font-mono">{tech}</span>
            ))}
            <div className="bg-[#38BDF8] h-3 w-12 rounded-full opacity-30 shadow-[0_0_10px_#38BDF8]"></div>
          </div>
          <div className="text-right shrink-0">
            <span className="text-[#38BDF8] font-bold animate-pulse">Live Dashboard Active</span>
          </div>
        </footer>

      </div>
    </div>
  );
}
