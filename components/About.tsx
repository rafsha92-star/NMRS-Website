"use client";

import { motion } from "motion/react";
import { useLanguage } from "@/lib/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  const TIMELINE_EVENTS = [
    {
      year: "2019 - PRESENT",
      title: t("experience.role"),
      location: "Global Genius Consultant",
      detail: t("experience.exp1_desc"),
    },
    {
      year: "2016 - 2017",
      title: "System Developer & Server Admin",
      location: "IIUM Advanced Technologies",
      detail: t("experience.exp2_desc"),
    },
  ];

  return (
    <section id="about" className="relative py-10 md:py-12 bg-[#02040a]">
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] rounded-full bg-blue-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Who I Am */}
          <div className="lg:col-span-6 flex flex-col items-start text-left gap-6">
            <span className="text-xs font-mono tracking-widest text-slate-500 uppercase">
              {t("about.label")}
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
              {t("about.title")}
            </h2>
            <p className="text-slate-400 font-sans leading-relaxed text-base max-w-xl">
              {t("about.p1")}
            </p>
            <p className="text-slate-400 font-sans leading-relaxed text-base max-w-xl">
              {t("about.p2")}
            </p>
            <p className="text-slate-400 font-sans leading-relaxed text-base max-w-xl">
              {t("about.p3")}
            </p>
          </div>

          {/* Right Column: Timeline */}
          <div className="lg:col-span-6 flex flex-col items-start text-left gap-8 w-full">
            <span className="text-xs font-mono tracking-widest text-slate-500 uppercase">
              {t("about.chronology")}
            </span>
            
            <div className="relative border-l border-white/10 ml-3 pl-8 space-y-8 w-full">
              {TIMELINE_EVENTS.map((event, idx) => (
                <motion.div
                  key={event.year + idx}
                  className="relative"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-[#02040a] border border-white/10 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  </div>

                  <div className="flex flex-col items-start">
                    <span className="text-[10px] font-mono text-purple-400 tracking-wider mb-1">
                      {event.year}
                    </span>
                    <h4 className="text-base font-display font-bold text-white leading-snug">
                      {event.title}
                    </h4>
                    <p className="text-xs font-mono text-slate-500 mb-2">{event.location}</p>
                    <p className="text-sm text-slate-400 leading-relaxed font-sans max-w-md">
                      {event.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
