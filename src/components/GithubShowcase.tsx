"use client";

import { motion } from "framer-motion";
import { FolderGit2, Star, GitFork } from "lucide-react";

const repos = [
  {
    name: "solar-energy-forecast",
    desc: "Ensemble regression models (Random Forest, XGBoost, Linear Regression) forecasting solar panel energy output. Achieved 92% R\u00B2 score for batch predictions.",
    tags: ["Scikit-learn", "XGBoost", "Pandas"],
    stars: 12,
    forks: 3
  },
  {
    name: "hotel-cancellations",
    desc: "Real-time XOR-based architecture deploying an XGBoost classifier with Streamlit. Optimized using RandomizedSearchCV with 23 features.",
    tags: ["XGBoost", "Python", "Streamlit"],
    stars: 28,
    forks: 5
  },
  {
    name: "geospatial-energy-clustering",
    desc: "Unsupervised ML targeting with K-Means (Elbow Method). Visualizes 200+ regions with Folium heatmaps to optimize resource deployment.",
    tags: ["Geospatial Analysis", "Scikit", "Python"],
    stars: 15,
    forks: 2
  },
  {
    name: "movie-roi-dashboard",
    desc: "Deep analytical datasets measuring audience engagement over budgets. Features drill-down correlations analyzing $2B+ revenue across 3 decades.",
    tags: ["Power BI", "Pandas", "Statistical Analysis"],
    stars: 34,
    forks: 8
  }
];

export default function GithubShowcase() {
  return (
    <section id="opensource" className="w-full py-24 px-6 relative border-t border-white/5">
      <div className="max-w-6xl mx-auto space-y-16">
        
        <div className="text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white tracking-tight"
          >
            Open Source <span className="text-cyber">Architecture</span>
          </motion.h2>
          <motion.a 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            href="https://github.com/hriday235"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-full border border-cyber/30 text-cyber hover:bg-cyber/10 transition-colors flex items-center gap-2 font-mono text-sm shadow-[0_0_15px_rgba(6,182,212,0.15)]"
          >
            <FolderGit2 size={16} />
            github.com/hriday235
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {repos.map((repo, idx) => (
            <motion.a
              href={`https://github.com/hriday235/${repo.name}`}
              target="_blank"
              rel="noreferrer"
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:border-cyber/50 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white font-mono flex items-center gap-2 group-hover:text-cyber transition-colors">
                    <FolderGit2 className="text-zinc-500 group-hover:text-cyber transition-colors" size={20} />
                    {repo.name}
                  </h3>
                  <div className="flex items-center gap-3 text-zinc-500 text-sm font-mono">
                    <span className="flex items-center gap-1 group-hover:text-yellow-500 transition-colors"><Star size={14} /> {repo.stars}</span>
                    <span className="flex items-center gap-1 group-hover:text-blue-400 transition-colors"><GitFork size={14} /> {repo.forks}</span>
                  </div>
                </div>
                <p className="text-zinc-400 leading-relaxed text-sm">
                  {repo.desc}
                </p>
              </div>
              
              <div className="mt-6 flex gap-2 flex-wrap">
                {repo.tags.map(tag => {
                  // Special highlight for key ML frameworks
                  const isMLFramework = ["PyTorch", "TensorFlow", "Scikit", "Scikit-learn", "Pandas", "XGBoost"].includes(tag);
                  return (
                    <span 
                      key={tag} 
                      className={`px-2.5 py-1 rounded-md text-xs font-mono border ${isMLFramework ? 'border-matrix/40 bg-matrix/10 text-matrix' : 'border-white/10 bg-white/5 text-zinc-400'}`}
                    >
                      {tag}
                    </span>
                  );
                })}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
