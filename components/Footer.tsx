"use client";

import { motion } from "motion/react";
import { Github, Linkedin, Mail, MessageSquare } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function Footer() {
  const { t, lang } = useLanguage();
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="relative bg-[#02040a] border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start justify-between">
          
          {/* Left Column */}
          <div className="md:col-span-5 flex flex-col items-start text-left gap-4">
            <span className="text-sm font-display font-bold text-white tracking-tight">
              Nik Muhamad Rafiq Shakiran
            </span>
            <p className="text-xs text-slate-500 font-sans leading-relaxed max-w-sm">
              {t("hero.subheading")}
            </p>
          </div>

          {/* Middle Column */}
          <div className="md:col-span-4 flex flex-col items-start text-left gap-3">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">
              {lang === "ms" ? "DIREKTORI" : "DIRECTORY"}
            </span>
            <div className="grid grid-cols-2 gap-x-8 gap-y-2">
              <button 
                onClick={() => scrollToSection("#hero")}
                className="text-xs font-sans text-slate-400 hover:text-white transition-colors cursor-pointer text-left font-medium"
              >
                {t("nav.top")}
              </button>
              <button 
                onClick={() => scrollToSection("#about")}
                className="text-xs font-sans text-slate-400 hover:text-white transition-colors cursor-pointer text-left font-medium"
              >
                {t("nav.profile")}
              </button>
              <button 
                onClick={() => scrollToSection("#services")}
                className="text-xs font-sans text-slate-400 hover:text-white transition-colors cursor-pointer text-left font-medium"
              >
                {t("nav.capabilities")}
              </button>
              <button 
                onClick={() => scrollToSection("#work")}
                className="text-xs font-sans text-slate-400 hover:text-white transition-colors cursor-pointer text-left font-medium"
              >
                {t("nav.work")}
              </button>
            </div>
          </div>

          {/* Right Column */}
          <div className="md:col-span-3 flex flex-col items-start text-left gap-4">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">
              {lang === "ms" ? "SALURAN" : "CHANNELS"}
            </span>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/rafsha92-star"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-xl bg-white/5 text-slate-400 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/rshakiran/"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-xl bg-white/5 text-slate-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:rshakiran@gmail.com"
                className="p-2 rounded-xl bg-white/5 text-slate-400 hover:text-white transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/60105750229"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-xl bg-white/5 text-slate-400 hover:text-emerald-400 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono text-slate-600">
          <div>
            © {currentYear} Nik Muhamad Rafiq Shakiran. All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            <span>STATUS: ACTIVE OPS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
