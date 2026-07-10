"use client";

import { motion } from "motion/react";
import { 
  Code2, 
  Terminal, 
  Database, 
  Layers, 
  Cpu, 
  Globe, 
  ShoppingCart, 
  Bot, 
  Flame, 
  Sparkles, 
  GitBranch 
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const SKILLS_DATA = [
  { name: "Google AI Studio", icon: Sparkles },
  { name: "Firebase", icon: Flame },
  { name: "GitHub", icon: GitBranch },
  { name: "Netlify", icon: Globe },
  { name: "Claude AI", icon: Bot },
  { name: "WordPress Expert", icon: Globe },
  { name: "PHP Scripting", icon: Code2 },
  { name: "Laravel Framework", icon: Layers },
  { name: "MySQL Relational", icon: Database },
  { name: "Ubuntu Server", icon: Cpu },
  { name: "Windows Server", icon: Layers },
  { name: "Network Admin", icon: GitBranch },
  { name: "Onpay E-Commerce", icon: ShoppingCart },
  { name: "Shopify Platform", icon: ShoppingCart },
  { name: "WhatsApp Automation", icon: Bot },
  { name: "Email Marketing", icon: Bot },
];

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="relative py-10 md:py-12 bg-[#02040a]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-left">
        
        {/* Header Block */}
        <div className="flex flex-col items-start mb-6 md:mb-8 gap-4">
          <span className="text-xs font-mono tracking-widest text-slate-500 uppercase">
            {t("skills.label")}
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            {t("skills.title")}
          </h2>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {SKILLS_DATA.map((skill, idx) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all flex items-center gap-3.5"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.03 }}
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-sm font-sans font-medium text-slate-300">
                  {skill.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
