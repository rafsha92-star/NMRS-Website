"use client";

import { motion } from "motion/react";
import { useLanguage } from "@/lib/LanguageContext";

export default function Experience() {
  const { t } = useLanguage();

  const EXPERIENCES = [
    {
      company: "Global Genius Consultant",
      position: t("experience.role"),
      duration: "2019 - PRESENT",
      achievement: t("experience.exp1_desc"),
      tech: ["Systems", "E-Commerce", "Automation", "IT Security"],
    },
    {
      company: "IIUM Advanced Technologies",
      position: "System Developer & Server Admin",
      duration: "2016 - 2017",
      achievement: t("experience.exp2_desc"),
      tech: ["Ubuntu", "Windows Server", "PHP", "MySQL"],
    },
  ];

  return (
    <section id="experience" className="relative py-10 md:py-12 bg-[#02040a] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-left">
        
        {/* Header Block */}
        <div className="flex flex-col items-start mb-6 md:mb-8 gap-4">
          <span className="text-xs font-mono tracking-widest text-slate-500 uppercase">
            {t("experience.label")}
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            {t("experience.title")}
          </h2>
        </div>

        {/* Experience Cards Stack */}
        <div className="space-y-12 max-w-4xl">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.company + idx}
              className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col md:flex-row md:items-start md:justify-between gap-6 hover:border-white/10 transition-colors"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="space-y-4 max-w-2xl">
                <div>
                  <span className="text-xs font-mono text-purple-400 font-bold uppercase tracking-widest block mb-1">
                    {exp.duration}
                  </span>
                  <h3 className="text-xl font-display font-bold text-white tracking-tight">
                    {exp.position}
                  </h3>
                  <p className="text-sm font-sans text-slate-400 font-medium">
                    {exp.company}
                  </p>
                </div>
                <p className="text-sm font-sans text-slate-400 leading-relaxed">
                  {exp.achievement}
                </p>
              </div>

              {/* Tech list */}
              <div className="flex flex-wrap md:flex-col items-start gap-1.5 shrink-0 md:min-w-[120px]">
                {exp.tech.map((t) => (
                  <span key={t} className="text-[10px] font-mono text-slate-400 bg-white/5 px-2.5 py-1 rounded">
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
