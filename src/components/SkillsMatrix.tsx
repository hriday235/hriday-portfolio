"use client";

import { motion } from "framer-motion";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { subject: "Python", metric: 95 },
  { subject: "Machine Learning", metric: 90 },
  { subject: "SQL / Databases", metric: 85 },
  { subject: "Data Engineering", metric: 80 },
  { subject: "Data Viz & BI", metric: 90 },
  { subject: "Deep Learning", metric: 80 },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-dark border border-cyber/20 p-3 rounded-lg shadow-xl">
        <p className="text-white font-mono text-sm">{payload[0].payload.subject}</p>
        <p className="text-cyber font-bold">Proficiency: {payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

export default function SkillsMatrix() {
  return (
    <section id="skills" className="w-full py-24 px-6 relative border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        {/* Text Content */}
        <div className="w-full md:w-1/2 space-y-6">
           <motion.h2 
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="text-4xl font-bold text-white tracking-tight"
           >
             Technical <span className="text-cyber">Matrix</span>
           </motion.h2>
           <motion.p 
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="text-zinc-400 text-lg leading-relaxed"
           >
             A comprehensive toolkit built through academic rigor and production environments. Specializing in predictive modeling, machine learning, and end-to-end data pipeline optimization.
           </motion.p>
           
           <motion.div 
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="flex flex-wrap gap-3 pt-4"
           >
             {/* Tech Badges */}
             {["XGBoost", "Scikit-Learn", "TensorFlow / Keras", "Pandas & NumPy", "Power BI", "Google Cloud", "Streamlit"].map((tech, i) => (
                <motion.span 
                  key={tech} 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (i * 0.05) }}
                  className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-zinc-300 text-sm font-mono hover:border-cyber/50 hover:text-cyber hover:bg-cyber/10 transition-all cursor-default"
                >
                  {tech}
                </motion.span>
             ))}
           </motion.div>
        </div>

        {/* Chart */}
        <motion.div 
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.3 }}
           className="w-full md:w-1/2 h-[450px] bg-slate-dark/30 rounded-2xl border border-white/5 p-4 relative"
        >
          {/* Subtle glow behind chart */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-matrix/10 blur-[80px] rounded-full -z-10" />
          
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="55%" data={data}>
              <PolarGrid stroke="#333" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#A1A1AA', fontSize: 13, fontFamily: 'monospace' }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Radar
                name="Proficiency"
                dataKey="metric"
                stroke="#10B981"
                strokeWidth={2}
                fill="#10B981"
                fillOpacity={0.3}
              />
              <Radar
                name="Background"
                dataKey={() => 100}
                stroke="transparent"
                fill="transparent"
                fillOpacity={0}
              />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>
        
      </div>
    </section>
  );
}
