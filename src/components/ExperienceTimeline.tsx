"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    company: "Spinnaker Analytics",
    role: "Data Science Intern",
    date: "Sep 2025 \u2013 Present",
    points: [
      "Engineered XGBoost classification models for entertainment industry capstone, predicting film performance to support multi-million dollar investment decisions.",
      "Implemented advanced preprocessing pipelines using scikit-learn including label encoding and SMOTE for class imbalance, <strong class='text-cyber'>improving model reliability by 25%</strong> and <strong class='text-cyber'>reducing false positives by 30%</strong>.",
      "Optimized model performance through systematic hyperparameter tuning (GridSearchCV) and 5-fold cross-validation, <strong class='text-cyber'>reducing prediction errors by 18%</strong>.",
      "Transformed raw production data into 50+ engineered features, <strong class='text-cyber'>improving project viability assessment accuracy by 35%</strong>."
    ]
  },
  {
    company: "Independent Consultant",
    role: "Freelance Data Analyst",
    date: "Oct 2022 \u2013 Present",
    points: [
      "Delivered 15+ end-to-end data analytics solutions across retail, finance, and healthcare verticals.",
      "Designed and deployed 10+ interactive Power BI dashboards tracking KPIs, enabling real-time business monitoring and <strong class='text-cyber'>saving clients 20+ hours/week</strong>.",
      "Structured transactional data into analytical datasets with <strong class='text-cyber'>99% accuracy</strong>, processing <strong class='text-cyber'>500K+ records monthly</strong>.",
      "Generated actionable insights from large-scale datasets, <strong class='text-cyber'>optimizing resource allocation and marketing ROI by an average of 22%</strong> for clients."
    ]
  },
  {
    company: "Altruist Technologies",
    role: "Associate - Banking Operations",
    date: "Mar 2021 \u2013 Nov 2021",
    points: [
      "Analyzed operational data for customer lifecycle management and credit products, processing 10K+ daily transaction records.",
      "Created automated Excel-based reporting systems for activity tracking and customer service metrics, <strong class='text-cyber'>reducing manual effort by 40%</strong>.",
      "Collaborated with cross-functional teams to resolve 100+ data discrepancies monthly, ensuring <strong class='text-cyber'>99.5% accuracy</strong> in customer issue reporting."
    ]
  }
];

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="w-full py-24 px-6 relative border-t border-white/5">
      <div className="max-w-4xl mx-auto space-y-16">
        
        <div className="text-center md:text-left">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white tracking-tight"
          >
            Professional <span className="text-cyber">Experience</span>
          </motion.h2>
        </div>

        <div className="relative border-l border-white/10 ml-4 md:ml-8 space-y-12 pb-8">
          {experiences.map((exp, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline dot */}
              <div className="absolute -left-3 top-1 bg-background border-2 border-cyber w-6 h-6 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-cyber rounded-full" />
              </div>

              <div className="space-y-4 bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md hover:border-cyber/30 transition-all duration-300 shadow-2xl">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <h3 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
                    {exp.role} 
                  </h3>
                  <span className="px-3 py-1 bg-cyber/10 text-cyber border border-cyber/20 rounded-full text-xs font-semibold font-mono tracking-wide shadow-[0_0_15px_rgba(6,182,212,0.15)] backdrop-blur-md whitespace-nowrap">
                    {exp.date.replace('\u2013', '-')}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-cyber font-medium pb-2">
                  <Briefcase size={16} />
                  <span>{exp.company}</span>
                </div>

                <ul className="space-y-3 pt-2 border-t border-white/5">
                  {exp.points.map((point, i) => (
                    <li key={i} className="text-zinc-400 text-sm leading-relaxed flex items-start">
                      <span className="text-cyber/50 mr-3 mt-0.5">•</span>
                      <span dangerouslySetInnerHTML={{ __html: point }} />
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
