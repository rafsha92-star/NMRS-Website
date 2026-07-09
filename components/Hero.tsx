"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import { 
  ArrowRight, 
  Github, 
  Linkedin, 
  Mail, 
  MessageSquare, 
  Cpu, 
  Sparkles, 
  Zap, 
  FileDown,
  Camera
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function Hero() {
  const { t, lang } = useLanguage();
  const [localTime, setLocalTime] = useState("");
  const [imgSrc, setImgSrc] = useState(() => {
    if (typeof window !== "undefined") {
      const version = localStorage.getItem("hero_image_version") || "1";
      return `/profile_picture.jpg?v=${version}`;
    }
    return "/profile_picture.jpg";
  });
  const [isUploading, setIsUploading] = useState(false);

  const handleImageError = () => {
    if (!imgSrc.startsWith("https://images.unsplash.com")) {
      setImgSrc("https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80");
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result as string;
        // Show immediate visual feedback
        setImgSrc(base64String);
        setIsUploading(true);

        try {
          const res = await fetch("/api/upload", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ image: base64String }),
          });

          const data = await res.json();
          if (data.success) {
            const newVersion = Date.now().toString();
            localStorage.setItem("hero_image_version", newVersion);
            setImgSrc(`/profile_picture.jpg?v=${newVersion}`);
          } else {
            console.error("Backend upload failed:", data.error);
            const version = localStorage.getItem("hero_image_version") || "1";
            setImgSrc(`/profile_picture.jpg?v=${version}`);
          }
        } catch (error) {
          console.error("Upload error:", error);
          const version = localStorage.getItem("hero_image_version") || "1";
          setImgSrc(`/profile_picture.jpg?v=${version}`);
        } finally {
          setIsUploading(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResetImage = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsUploading(true);

    try {
      const res = await fetch("/api/upload", {
        method: "DELETE",
      });

      const data = await res.json();
      if (data.success) {
        localStorage.removeItem("hero_image_version");
        setImgSrc("https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80");
      }
    } catch (error) {
      console.error("Reset error:", error);
    } finally {
      setIsUploading(false);
    }
  };

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kuala_Lumpur",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      setLocalTime(new Intl.DateTimeFormat("en-US", options).format(now));
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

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
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-32 pb-24 overflow-hidden bg-[#02040a]"
    >
      {/* Background Ambient Glowing Lights */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] rounded-full bg-purple-500/5 blur-[150px] pointer-events-none" />

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        
        {/* Left Side: Headline & Copy */}
        <div className="lg:col-span-7 flex flex-col items-start gap-8 text-left">
          
          {/* Location / Availability Pill */}
          <motion.div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-slate-300 text-xs font-mono tracking-wider"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
            </span>
            <span>{t("hero.available")}</span>
          </motion.div>

          {/* Large display Typography Headline */}
          <motion.h1
            className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-white leading-[1.05]"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {t("hero.headline_start")}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400">
              Rafiq Shakiran
            </span>
            <span className="block text-2xl sm:text-4xl lg:text-5xl font-sans font-medium text-slate-300 mt-4 tracking-tight">
              Web Developer Malaysia
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            className="text-base sm:text-lg text-slate-400 max-w-xl font-sans font-normal leading-relaxed"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {t("hero.subheading")}
          </motion.p>

          {/* Interactive Call to Actions */}
          <motion.div
            className="flex flex-wrap items-center gap-4 mt-2"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <button
              onClick={() => scrollToSection("#work")}
              className="px-8 py-4 bg-white text-[#02040a] font-bold rounded-xl hover:opacity-90 transition-opacity shadow-lg cursor-pointer flex items-center gap-2 group active:scale-95"
            >
              {t("hero.view_work")}
              <ArrowRight className="w-4 h-4 text-[#02040a] group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection("#contact")}
              className="px-8 py-4 bg-white/5 border border-white/10 font-bold rounded-xl hover:bg-white/10 transition-colors cursor-pointer flex items-center gap-2 active:scale-95 text-white"
            >
              {t("hero.get_in_touch")}
            </button>
          </motion.div>


          {/* Social Links */}
          <motion.div
            className="flex items-center gap-6 mt-4 border-t border-white/5 pt-6 w-full max-w-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <span className="text-xs font-mono uppercase text-slate-500 tracking-wider">CONNECT:</span>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/rshakiran"
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-white transition-colors p-2 rounded-full hover:bg-white/5"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/rshakiran"
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-white transition-colors p-2 rounded-full hover:bg-white/5"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:rshakiran@gmail.com"
                className="text-slate-400 hover:text-white transition-colors p-2 rounded-full hover:bg-white/5"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/60105750229"
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-emerald-400 transition-colors p-2 rounded-full hover:bg-white/5"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Professional Portrait Frame */}
        <div className="lg:col-span-5 relative flex justify-center">
          <motion.div
            className="w-full max-w-[400px] aspect-[3/4] rounded-2xl border border-white/10 overflow-hidden relative shadow-2xl group bg-white/[0.02]"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
          >
            {/* Ambient overlay inside the frame */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent z-10 pointer-events-none" />

            {/* The Image */}
            <Image
              src={imgSrc}
              alt="Nik Muhamad Rafiq Shakiran"
              fill
              onError={handleImageError}
              className="object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />

            {/* Custom Interactive Uploader Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center gap-3 transition-opacity duration-300 z-30">
              {isUploading ? (
                <div className="flex flex-col items-center gap-2">
                  <div className="w-8 h-8 rounded-full border-2 border-slate-500 border-t-white animate-spin" />
                  <span className="text-xs text-slate-300 font-mono tracking-wider">
                    {lang === "ms" ? "Memproses..." : "Processing..."}
                  </span>
                </div>
              ) : (
                <>
                  <label htmlFor="hero-image-uploader" className="cursor-pointer flex flex-col items-center gap-2 p-4 text-center w-full h-full justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all hover:scale-110 active:scale-95 border border-white/20">
                      <Camera className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xs font-semibold text-white tracking-wide">
                      {lang === "ms" ? "Kemas Kini Foto" : "Update Photo"}
                    </span>
                    <span className="text-[10px] text-slate-300 max-w-[180px] leading-relaxed">
                      {lang === "ms" ? "Klik untuk menukar gambar anda" : "Click to change your picture"}
                    </span>
                  </label>

                  {imgSrc && !imgSrc.includes("images.unsplash.com") && (
                    <button
                      onClick={handleResetImage}
                      className="absolute bottom-24 px-3 py-1.5 rounded-full bg-white/10 hover:bg-red-500/20 text-slate-300 hover:text-red-400 text-[10px] font-mono tracking-wider uppercase transition-all duration-200 border border-white/5 hover:border-red-500/20 active:scale-95 z-40 cursor-pointer"
                      title={lang === "ms" ? "Set Semula Gambar" : "Reset Image"}
                    >
                      {lang === "ms" ? "Set Semula" : "Reset"}
                    </button>
                  )}
                </>
              )}
            </div>

            <input
              type="file"
              accept="image/*"
              className="hidden"
              id="hero-image-uploader"
              onChange={handleImageUpload}
            />

            {/* Live Indicator overlay top right */}
            <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 border border-white/10 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-widest font-bold">ACTIVE OPS</span>
            </div>

            {/* Text Overlay bottom */}
            <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-left">
              <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block mb-1 font-bold">
                {t("hero.location")}
              </span>
              <h3 className="text-xl font-display font-bold text-white tracking-tight">
                Nik Muhamad Rafiq Shakiran
              </h3>
              <p className="text-xs font-sans text-slate-400 mt-1">
                {t("hero.bench")}
              </p>
            </div>
          </motion.div>

          {/* Floating Technology Badges */}
          <motion.div
            className="absolute -top-4 -left-4 py-2 px-3 rounded-xl glass-panel border-white/10 flex items-center gap-2 shadow-lg z-20"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="text-xs font-display font-medium text-slate-300 font-mono">Laravel</span>
          </motion.div>

          <motion.div
            className="absolute -bottom-4 -right-2 py-2 px-3 rounded-xl glass-panel border-white/10 flex items-center gap-2 shadow-lg z-20"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            <Zap className="w-4 h-4 text-purple-400" />
            <span className="text-xs font-display font-medium text-slate-300 font-mono">Shopify</span>
          </motion.div>
        </div>
      </div>

      {/* Downward Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-60 pointer-events-none">
        <span className="text-[10px] font-mono uppercase text-slate-500 tracking-widest">SCROLL</span>
        <motion.div
          className="w-5 h-8 rounded-full border border-slate-700 p-1 flex justify-center"
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <motion.div className="w-1 h-2 rounded-full bg-purple-500" />
        </motion.div>
      </div>
    </section>
  );
}
