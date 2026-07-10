"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowUpRight, 
  X 
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function Projects() {
  const { t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  const PROJECTS_DATA = [
    {
      id: "apex-retail",
      category: "E-Commerce",
      nameKey: "projects.p1_name",
      overviewKey: "projects.p1_overview",
      challengeKey: "projects.p1_challenge",
      solutionKey: "projects.p1_solution",
      outcomeKey: "projects.p1_outcome",
      tech: ["Laravel", "WooCommerce", "Cloudflare", "Stripe API"],
      color: "from-blue-600 to-indigo-600",
    },
    {
      id: "vertex-capital",
      category: "Systems",
      nameKey: "projects.p2_name",
      overviewKey: "projects.p2_overview",
      challengeKey: "projects.p2_challenge",
      solutionKey: "projects.p2_solution",
      outcomeKey: "projects.p2_outcome",
      tech: ["PHP", "Ubuntu Server", "MySQL", "GA4 API"],
      color: "from-purple-600 to-pink-600",
    },
    {
      id: "educore-lms",
      category: "LMS",
      nameKey: "projects.p3_name",
      overviewKey: "projects.p3_overview",
      challengeKey: "projects.p3_challenge",
      solutionKey: "projects.p3_solution",
      outcomeKey: "projects.p3_outcome",
      tech: ["Laravel", "MySQL", "Vimeo Integration", "Onpay"],
      color: "from-cyan-600 to-blue-600",
    },
  ];

  return (
    <section id="work" className="relative py-10 md:py-12 bg-[#02040a]">
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header Block */}
        <div className="flex flex-col items-start text-left mb-6 md:mb-8 gap-4">
          <span className="text-xs font-mono tracking-widest text-slate-500 uppercase">
            {t("projects.label")}
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight leading-tight max-w-xl">
            {t("projects.title")}
          </h2>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROJECTS_DATA.map((project) => (
            <motion.div
              key={project.id}
              className="group cursor-pointer rounded-2xl bg-white/[0.02] border border-white/5 overflow-hidden flex flex-col justify-between h-full hover:border-white/10 transition-all duration-300"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              onClick={() => setSelectedProject(project)}
            >
              {/* Visual Card Top */}
              <div className={`h-48 relative bg-gradient-to-tr ${project.color} p-6 flex flex-col justify-between overflow-hidden`}>
                <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl bg-white/10 rotate-12 transition-transform duration-500 group-hover:scale-110" />

                <div className="flex justify-between items-center relative z-10">
                  <span className="text-[10px] font-mono tracking-wider text-white bg-black/40 px-2.5 py-0.5 rounded uppercase">
                    {project.category}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-white/80 group-hover:text-white transition-colors" />
                </div>

                <div className="flex flex-wrap gap-1.5 relative z-10">
                  {project.tech.map((t) => (
                    <span key={t} className="text-[9px] font-mono text-white/90 bg-white/10 px-2 py-0.5 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content Area */}
              <div className="p-8 flex flex-col flex-grow text-left justify-between gap-6">
                <div className="space-y-2">
                  <h3 className="text-xl font-display font-bold text-white tracking-tight">
                    {t(project.nameKey)}
                  </h3>
                  <p className="text-sm text-slate-400 font-sans leading-relaxed">
                    {t(project.overviewKey)}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-slate-500 group-hover:text-white transition-colors">
                  <span>{t("projects.view_case")}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Case Study Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 md:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-[#02040a] border border-white/10 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative p-8 md:p-10 shadow-2xl text-left"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="space-y-2 mb-8">
                <span className="text-xs font-mono text-purple-400 uppercase tracking-widest block">
                  {selectedProject.category}
                </span>
                <h3 className="text-2xl md:text-3xl font-display font-bold text-white tracking-tight">
                  {t(selectedProject.nameKey)}
                </h3>
              </div>

              {/* Content Sections */}
              <div className="space-y-6 text-sm font-sans text-slate-300">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">{t("projects.challenge")}</span>
                  <p className="leading-relaxed">{t(selectedProject.challengeKey)}</p>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">{t("projects.solution")}</span>
                  <p className="leading-relaxed">{t(selectedProject.solutionKey)}</p>
                </div>

                {/* Outcome Badge */}
                <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold block">{t("projects.outcome_title")}</span>
                  <p className="text-emerald-300 font-medium leading-relaxed">{t(selectedProject.outcomeKey)}</p>
                </div>
              </div>

              {/* Tech Badges */}
              <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap gap-2">
                {selectedProject.tech.map((t: string) => (
                  <span key={t} className="px-3 py-1 rounded-full bg-white/5 text-white text-xs font-mono">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
