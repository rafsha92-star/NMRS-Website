"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import LoadingScreen from "@/components/LoadingScreen";
import AnimatedCursor from "@/components/AnimatedCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* Premium custom mouse follower */}
      <AnimatedCursor />

      {/* Global interactive loading screen transition */}
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative min-h-screen bg-bg-dark text-slate-100 selection:bg-purple-500/30 selection:text-white"
          >
            {/* Nav Header */}
            <Navbar />

            {/* Main Section Stream */}
            <main className="relative">
              
              {/* Section 1: Hero */}
              <Hero />

              {/* Section 2: Trust Bar */}
              <TrustBar />

              {/* Section 3: About narrative */}
              <About />

              {/* Section 4: Bento services */}
              <Services />

              {/* Section 5: Case studies portfolio */}
              <Projects />

              {/* Section 6: Technical Skills matrix */}
              <Skills />

              {/* Section 7: Experience timeline */}
              <Experience />

              {/* Section 8: validated forms and server-side chat */}
              <Contact />

            </main>

            {/* Section 9: Footer */}
            <Footer />

            {/* Back to top toggle */}
            <ScrollToTop />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
