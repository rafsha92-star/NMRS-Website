"use client";

import { motion } from "motion/react";
import { 
  Code2, 
  Globe, 
  ShoppingCart, 
  Bot, 
  Cpu, 
  Sparkles 
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function Services() {
  const { t } = useLanguage();

  const SERVICES_DATA = [
    {
      icon: Globe,
      titleKey: "services.s1_title",
      descKey: "services.s1_desc",
    },
    {
      icon: Cpu,
      titleKey: "services.s2_title",
      descKey: "services.s2_desc",
    },
    {
      icon: Sparkles,
      titleKey: "services.s3_title",
      descKey: "services.s3_desc",
    },
    {
      icon: Code2,
      titleKey: "services.s4_title",
      descKey: "services.s4_desc",
    },
    {
      icon: ShoppingCart,
      titleKey: "services.s5_title",
      descKey: "services.s5_desc",
    },
    {
      icon: Bot,
      titleKey: "services.s6_title",
      descKey: "services.s6_desc",
    },
  ];

  return (
    <section id="services" className="relative py-10 md:py-12 bg-[#02040a] border-t border-white/5">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Block */}
        <div className="flex flex-col items-start text-left mb-6 md:mb-8 gap-4">
          <span className="text-xs font-mono tracking-widest text-slate-500 uppercase">
            {t("services.label")}
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight leading-tight max-w-xl">
            {t("services.title")}
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((srv, idx) => {
            const Icon = srv.icon;
            
            return (
              <motion.div
                key={srv.titleKey}
                className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col justify-between items-start text-left relative overflow-hidden transition-all duration-300 hover:border-white/10 group"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
              >
                <div className="flex flex-col items-start">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-[#02040a] border border-white/5 flex items-center justify-center mb-6 text-slate-400 group-hover:text-blue-400 group-hover:border-blue-500/20 transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider mb-2">
                    {t(srv.titleKey)}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-400 font-sans leading-relaxed">
                    {t(srv.descKey)}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
