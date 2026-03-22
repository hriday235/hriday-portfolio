"use client";

import { motion } from "framer-motion";
import { Terminal, BrainCircuit, Database, Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center px-6 py-24 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 bg-background">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyber/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-matrix/10 rounded-full blur-[120px]" />
      </div>

      <div className="w-full max-w-5xl mx-auto flex flex-col items-start space-y-8 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-dark border border-cyber/30 text-cyber text-sm font-mono"
        >
          <Terminal size={16} />
          <span>Hello, World! I&apos;m Hriday Meena.</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight"
        >
          Data Scientist <span className="text-cyber">&amp;</span> <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-matrix to-cyber">AI Engineer</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl md:text-2xl text-zinc-400 max-w-2xl font-light"
        >
          Building production-grade AI systems and scalable data pipelines.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center gap-4 pt-4"
        >
          <a href="#projects" className="px-6 py-3 rounded-lg bg-cyber text-background font-semibold hover:bg-cyber/90 transition-colors">
            View Case Studies
          </a>
          <div className="flex items-center gap-4 ml-4">
            <a href="https://github.com/hriday235" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/hriday-meena/" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors">
              <Linkedin size={24} />
            </a>
            <a href="mailto:hridaymeena@gmail.com" className="text-zinc-400 hover:text-white transition-colors">
              <Mail size={24} />
            </a>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 1, delay: 0.8 }}
           className="w-full pt-16 grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-sm text-zinc-500"
        >
          <div className="flex items-center space-x-3 border-l-2 border-matrix/50 pl-4">
            <Database className="text-matrix" size={20} />
            <div>
              <p className="text-white">Data Engineering</p>
              <p>ETL, Big Data, SQL</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 border-l-2 border-cyber/50 pl-4">
            <BrainCircuit className="text-cyber" size={20} />
            <div>
              <p className="text-white">Machine Learning</p>
              <p>XGBoost, Scikit, TF</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 border-l-2 border-zinc-500 pl-4">
            <Terminal className="text-white" size={20} />
            <div>
              <p className="text-white">Cloud &amp; Deploy</p>
              <p>GCP, Python, Docker</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
