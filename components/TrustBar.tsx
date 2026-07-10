"use client";

import { motion } from "motion/react";
import { 
  CheckCircle, 
  Sparkles, 
  Layers, 
  Zap, 
  ShieldCheck, 
  Search,
  ShoppingCart,
  AppWindow
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const TRUST_BADGES = [
  { icon: CheckCircle, labelKey: "trust.wordpress" },
  { icon: Zap, labelKey: "trust.speed" },
  { icon: Layers, labelKey: "trust.responsive" },
  { icon: Search, labelKey: "trust.seo" },
  { icon: ShieldCheck, labelKey: "trust.secure" },
  { icon: Sparkles, labelKey: "trust.automation" },
  { icon: ShoppingCart, labelKey: "trust.ecommerce" },
  { icon: AppWindow, labelKey: "trust.webapp" },
];

export default function TrustBar() {
  const { t } = useLanguage();

  return (
    <section className="relative z-10 py-8 bg-[#02040a] border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center justify-center">
          {TRUST_BADGES.map((badge, idx) => {
            const IconComponent = badge.icon;
            return (
              <motion.div
                key={badge.labelKey}
                className="flex items-center gap-3 justify-center md:justify-start"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/5 text-slate-400">
                  <IconComponent className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                  {t(badge.labelKey)}
                </h4>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
