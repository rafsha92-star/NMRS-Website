"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight, Globe } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NAV_LINKS = [
    { labelKey: "nav.top", href: "#hero" },
    { labelKey: "nav.profile", href: "#about" },
    { labelKey: "nav.capabilities", href: "#services" },
    { labelKey: "nav.work", href: "#work" },
    { labelKey: "nav.contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Core progress calculation
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(id);
    if (element) {
      const offset = 80; // height of navbar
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
    <>
      {/* Scroll Progress Bar across the very top */}
      <div className="fixed top-0 left-0 w-full h-[2px] z-50 pointer-events-none">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <motion.header
        id="navbar"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled 
            ? "bg-[#02040a]/80 backdrop-blur-md border-b border-white/5 py-4 shadow-lg shadow-black/20" 
            : "bg-transparent py-6"
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo / Brand */}
          <button 
            onClick={() => scrollToSection("#hero")}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center font-display font-extrabold text-sm text-white shadow-lg shadow-purple-500/25 transition-transform duration-300 group-hover:scale-105">
              RS
            </div>
            <span className="text-lg font-display font-bold tracking-tight text-white group-hover:text-blue-400 transition-colors">
              Shakiran<span className="text-blue-500">.</span>dev
            </span>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.labelKey}
                onClick={() => scrollToSection(link.href)}
                className="text-xs font-mono uppercase tracking-wider font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer relative py-1 group"
              >
                {t(link.labelKey)}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-cyan-400 transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Desktop Right Actions: Language Switcher and CTA */}
          <div className="hidden md:flex items-center gap-6">
            
            {/* Lang Switcher */}
            <div className="flex items-center gap-1.5 p-1 rounded-full bg-white/[0.03] border border-white/10 text-slate-300 text-xs font-mono">
              <button
                onClick={() => setLang("ms")}
                className={`px-2 py-0.5 rounded-full transition-all cursor-pointer ${
                  lang === "ms" ? "bg-white text-slate-900 font-bold" : "hover:text-white"
                }`}
              >
                MS
              </button>
              <button
                onClick={() => setLang("en")}
                className={`px-2 py-0.5 rounded-full transition-all cursor-pointer ${
                  lang === "en" ? "bg-white text-slate-900 font-bold" : "hover:text-white"
                }`}
              >
                EN
              </button>
            </div>

            <button
              onClick={() => scrollToSection("#contact")}
              className="px-4 py-2 text-xs font-mono uppercase tracking-wider font-bold rounded-lg bg-white text-slate-900 hover:bg-slate-200 cursor-pointer shadow-md transition-all duration-300 flex items-center gap-1 hover:gap-1.5 active:scale-95 group"
            >
              {t("nav.contact")}
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-900 group-hover:rotate-45 transition-transform" />
            </button>
          </div>

          {/* Mobile Right Actions (Trigger + Lang toggle) */}
          <div className="md:hidden flex items-center gap-4">
            
            {/* Lang Switcher (Mobile) */}
            <div className="flex items-center gap-1 p-0.5 rounded-full bg-white/[0.03] border border-white/10 text-slate-300 text-[10px] font-mono">
              <button
                onClick={() => setLang("ms")}
                className={`px-1.5 py-0.5 rounded-full transition-all cursor-pointer ${
                  lang === "ms" ? "bg-white text-slate-900 font-bold" : "hover:text-white"
                }`}
              >
                MS
              </button>
              <button
                onClick={() => setLang("en")}
                className={`px-1.5 py-0.5 rounded-full transition-all cursor-pointer ${
                  lang === "en" ? "bg-white text-slate-900 font-bold" : "hover:text-white"
                }`}
              >
                EN
              </button>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 bg-[#02040a]/95 backdrop-blur-xl z-30 md:hidden flex flex-col justify-between p-8 pt-28"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            <div className="flex flex-col gap-6 text-left">
              {NAV_LINKS.map((link, idx) => (
                <motion.button
                  key={link.labelKey}
                  onClick={() => scrollToSection(link.href)}
                  className="text-2xl font-display font-semibold text-slate-200 hover:text-white text-left cursor-pointer uppercase tracking-wider"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 + 0.1, duration: 0.4 }}
                >
                  {t(link.labelKey)}
                </motion.button>
              ))}
            </div>

            <div className="flex flex-col gap-4 text-left">
              <div className="h-[1px] bg-white/10 w-full" />
              <div className="flex justify-between items-center text-xs font-mono text-slate-500">
                <span>MALAYSIA GMT+8</span>
                <span>AVAILABLE NOW</span>
              </div>
              <button
                onClick={() => scrollToSection("#contact")}
                className="w-full py-4 rounded-xl bg-white text-slate-950 font-bold text-center text-xs tracking-wider uppercase font-mono cursor-pointer transition-all active:scale-95 flex justify-center items-center gap-2 group"
              >
                {t("nav.contact")}
                <ArrowUpRight className="w-4 h-4 text-slate-950 group-hover:rotate-45 transition-transform" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
