"use client";

import { motion } from "framer-motion";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip as RechartsTooltip, XAxis, YAxis } from "recharts";
import { Activity, Cpu, Database, Zap } from "lucide-react";

const sccData = [
  { time: "08:00", baseline: 650, optimized: 650 },
  { time: "10:00", baseline: 645, optimized: 620 },
  { time: "12:00", baseline: 648, optimized: 590 },
  { time: "14:00", baseline: 652, optimized: 585 },
  { time: "16:00", baseline: 649, optimized: 570 },
  { time: "18:00", baseline: 655, optimized: 565 },
];

const otherProjects = [
  {
    title: "Hotel Booking Cancellation Predictor",
    tech: ["XGBoost", "Streamlit", "Python"],
    metrics: "88% Accuracy | $50K+ est. savings",
    desc: "Production-ready model trained on 36K+ records predicting cancellations in real-time. F1-score: 0.82.",
  },
  {
    title: "Solar Energy Prediction System",
    tech: ["Random Forest", "Scikit", "Pandas"],
    metrics: "92% R² Score | 0.85+ Corr",
    desc: "Ensemble regression forecasts panel output based on environmental factors for grid management.",
  },
  {
    title: "Movie Industry ROI Analysis",
    tech: ["Power BI", "Pandas"],
    metrics: "$2B+ Rev Analyzed | 3.5x ROI",
    desc: "Interactive dashboards highlighting audience engagement metrics outweighing production budget correlations.",
  }
];

export default function ProjectsShowcase() {
  return (
    <section id="projects" className="w-full py-24 px-6 relative border-t border-white/5">
      <div className="max-w-6xl mx-auto space-y-16">
        
        <div className="text-center md:text-left">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white tracking-tight"
          >
            Machine Learning <span className="text-cyber">Case Studies</span>
          </motion.h2>
        </div>

        {/* Flagship Project */}
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="w-full bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.5)] relative before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/5 before:to-transparent before:pointer-events-none"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="p-8 lg:p-10 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-cyber/10 text-cyber rounded-full text-sm font-mono border border-cyber/20">
                <Zap size={16} />
                <span>Flagship Execution</span>
              </div>
              <h3 className="text-3xl font-bold text-white">Thermal Power Plant MOD</h3>
              <p className="text-zinc-400 text-lg leading-relaxed">
                Merit Order Dispatch optimization system designed to minimize Specific Coal Consumption (SCC) across operating units.
              </p>
              
              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4">
                  <Database className="text-matrix mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h4 className="text-white font-semibold flex items-center gap-2">10-Second PI Historian Ingestion</h4>
                    <p className="text-zinc-500 text-sm">Real-time industrial data pipeline processing high-frequency sensor streams.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Activity className="text-cyber mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h4 className="text-white font-semibold">Polynomial Regression Modeling</h4>
                    <p className="text-zinc-500 text-sm">Empirical heat rate curve generation mapping fuel burn rates to MW loads.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Cpu className="text-blue-400 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h4 className="text-white font-semibold">SLSQP Optimization (Units 2, 3, 4)</h4>
                    <p className="text-zinc-500 text-sm">Constraint-based solver actively balancing multi-unit generation targets.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mock Dashboard */}
            <div className="p-6 lg:p-10 bg-black/40 h-full border-t lg:border-t-0 lg:border-l border-white/5 flex flex-col justify-center">
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-white font-mono text-sm">Live SCC telemetry (g/kWh)</h4>
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-matrix opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-matrix"></span>
                </span>
              </div>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={sccData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorOptimized" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorBaseline" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#52525B" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#52525B" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                    <XAxis dataKey="time" stroke="#71717A" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#71717A" fontSize={12} tickLine={false} axisLine={false} domain={['dataMin - 20', 'dataMax + 20']} />
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: '#1A1A1A', borderColor: '#333', borderRadius: '8px', color: '#fff' }}
                      itemStyle={{ fontFamily: 'monospace', fontSize: '13px' }}
                    />
                    <Area type="monotone" dataKey="baseline" name="Baseline (Unoptimized)" stroke="#52525B" fillOpacity={1} fill="url(#colorBaseline)" />
                    <Area type="monotone" dataKey="optimized" name="SLSQP Optimized" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorOptimized)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 flex gap-4 text-xs font-mono">
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-[#52525B] rounded-full"></div> <span className="text-zinc-400">Baseline</span></div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-matrix rounded-full"></div> <span className="text-zinc-400">Optimized (-13.8%)</span></div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Other Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {otherProjects.map((proj, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:bg-white/10 hover:border-cyber/40 transition-all duration-300 cursor-default flex flex-col h-full shadow-xl relative overflow-hidden"
            >
              <div className="flex-1 space-y-4">
                <h3 className="text-xl font-bold text-white group-hover:text-cyber transition-colors">{proj.title}</h3>
                <p className="text-matrix font-mono text-sm">{proj.metrics}</p>
                <p className="text-zinc-400 text-sm leading-relaxed">{proj.desc}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 flex flex-wrap gap-2">
                {proj.tech.map(t => (
                  <span key={t} className="text-xs text-zinc-500 font-mono px-2 py-1 bg-black/50 rounded-md border border-white/5 group-hover:border-cyber/20 transition-colors">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
