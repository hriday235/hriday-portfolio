"use client";

import { motion } from "framer-motion";
import { Award, ShieldCheck, CheckCircle2 } from "lucide-react";

const certifications = [
  {
    title: "Prepare Data For ML APIs, Automate Data Capture",
    issuer: "Google Cloud",
    date: "Dec 2025",
  },
  {
    title: "Data Fundamentals",
    issuer: "IBM",
    date: "Aug 2025",
  },
  {
    title: "Introduction to Data Science",
    issuer: "Cisco",
    date: "Aug 2025",
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte Australia (Forage)",
    date: "May 2025",
  },
  {
    title: "Data Scientist & Artificial Intelligence",
    issuer: "Boston Institute of Analytics",
    date: "Apr 2025 - Aug 2025",
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className="w-full py-24 px-6 relative border-t border-white/5">
      <div className="max-w-6xl mx-auto space-y-16">
        
        <div className="text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white tracking-tight"
          >
            Licenses &amp; <span className="text-matrix">Certifications</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-matrix/50 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden"
            >
              <div className="space-y-5">
                <div className="flex items-start justify-between">
                  <div className="p-3 bg-matrix/10 text-matrix rounded-xl border border-matrix/20 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                    {cert.issuer === "Google Cloud" ? <ShieldCheck size={28} /> : <Award size={28} />}
                  </div>
                  <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-semibold font-mono tracking-wide text-zinc-400 whitespace-nowrap">
                    {cert.date}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-matrix transition-colors">
                    {cert.title}
                  </h3>
                  <div className="flex items-center gap-2 text-zinc-400 font-mono text-sm pt-2 border-t border-white/5">
                    <CheckCircle2 size={14} className="text-matrix/70" />
                    <span>{cert.issuer}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
