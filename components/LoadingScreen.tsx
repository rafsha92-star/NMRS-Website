"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const SKILL_WORDS = [
  "Custom WordPress",
  "WooCommerce Expert",
  "Speed Optimization",
  "Awwwards-Level UX",
  "SEO & Automation",
];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Count up animation
    const duration = 1600; // ms
    const intervalTime = 16; // ~60fps
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsFinished(true);
            setTimeout(onComplete, 800); // Wait for exit animation
          }, 400);
          return 100;
        }
        return Math.min(prev + step, 100);
      });
    }, intervalTime);

    // Cycle words during loading
    const wordTimer = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % SKILL_WORDS.length);
    }, 320);

    return () => {
      clearInterval(timer);
      clearInterval(wordTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          id="loading-screen"
          className="fixed inset-0 bg-[#050816] z-50 flex flex-col justify-between p-8 md:p-16 select-none cursor-none"
          initial={{ opacity: 1 }}
          exit={{ 
            y: "-100%",
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
          }}
        >
          {/* Top Info */}
          <div className="flex justify-between items-center text-xs tracking-widest font-mono text-slate-500">
            <div>PORTFOLIO REVISION 2.6</div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              MALAYSIA
            </div>
          </div>

          {/* Central Counter & Word Cycle */}
          <div className="my-auto flex flex-col items-center">
            <div className="relative">
              <motion.h1 
                className="text-8xl md:text-[12rem] font-display font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-800"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                {Math.round(progress)}
                <span className="text-3xl md:text-5xl font-mono text-purple-500 font-normal">%</span>
              </motion.h1>
            </div>

            {/* Cycler */}
            <div className="h-6 overflow-hidden mt-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentWordIndex}
                  className="text-sm md:text-base tracking-widest font-mono text-slate-400 uppercase"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                >
                  {SKILL_WORDS[currentWordIndex]}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Progress bar at the bottom */}
          <div className="w-full flex flex-col gap-4">
            <div className="w-full h-[1px] bg-white/5 relative overflow-hidden">
              <motion.div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between text-xs tracking-widest font-mono text-slate-500">
              <div>RAFSHA.DEV © 2026</div>
              <div>INITIATING PREMIUM SUITE</div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
