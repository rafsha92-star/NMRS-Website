"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowUpRight, 
  X,
  ExternalLink,
  Globe,
  Laptop,
  GraduationCap,
  ShoppingBag
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

interface ProjectItem {
  id: string;
  category: "Websites" | "Web Apps" | "LMS" | "E-Commerce";
  name: string;
  desc: {
    ms: string;
    en: string;
  };
  url: string;
  tech: string[];
  color: string;
  isUnreleased?: boolean;
  scope: {
    ms: string;
    en: string;
  };
  features: {
    ms: string[];
    en: string[];
  };
}

export default function Projects() {
  const { t, lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const CATEGORIES = [
    { key: "all", label: lang === "ms" ? "Semua" : "All" },
    { key: "Websites", label: lang === "ms" ? "Laman Web" : "Websites" },
    { key: "Web Apps", label: lang === "ms" ? "Aplikasi Web" : "Web Apps" },
    { key: "LMS", label: "LMS" },
    { key: "E-Commerce", label: "E-Commerce" }
  ];

  const PROJECTS_DATA: ProjectItem[] = [
    {
      id: "nlp-malaysia",
      category: "Websites",
      name: "NLP Malaysia",
      desc: {
        ms: "Laman web korporat rasmi NLP Malaysia, menawarkan program latihan pembangunan potensi diri.",
        en: "Official corporate website of NLP Malaysia, offering professional personal development programs."
      },
      url: "https://nlpmalaysia.net/",
      tech: ["WordPress", "SEO Tuning", "Custom CSS", "Corporate Site"],
      color: "from-blue-900/60 to-slate-900",
      scope: {
        ms: "Pembangunan laman web rasmi NLP Malaysia bagi penjenamaan korporat, penyampaian maklumat program, dan pengoptimuman enjin carian (SEO) untuk carian tempatan.",
        en: "Development of NLP Malaysia's official website for corporate branding, program delivery information, and Search Engine Optimization (SEO) to capture organic local traffic."
      },
      features: {
        ms: ["Reka Bentuk Premium & Responsif", "Struktur Navigasi Mesra Pengguna", "Pengoptimuman Kelajuan Laman Web", "Borang Pertanyaan Bersepadu"],
        en: ["Premium & Fully Responsive Layout", "User-friendly Navigation Map", "Speed & Performance Optimization", "Integrated Client Query Forms"]
      }
    },
    {
      id: "nlp-malaysia-alumni",
      category: "Websites",
      name: "NLP Malaysia Alumni",
      desc: {
        ms: "Portal rasmi untuk alumni NLP Malaysia berhubung, berkongsi ilmu, dan memantau kemajuan.",
        en: "Official portal for NLP Malaysia alumni to connect, share knowledge, and track progress."
      },
      url: "https://alumni.nlpmalaysia.net/",
      tech: ["WordPress", "Alumni Portal", "Member Database", "Security"],
      color: "from-indigo-900/60 to-slate-900",
      scope: {
        ms: "Portal eksklusif bagi alumni untuk mengakses bahan pembelajaran tambahan, berkongsi artikel, dan mengekalkan perhubungan komuniti selepas tamat latihan.",
        en: "An exclusive portal designed for alumni members to access continuous study notes, post articles, and maintain network connections post-graduation."
      },
      features: {
        ms: ["Sistem Pendaftaran Ahli", "Kawasan Kandungan Eksklusif", "Sistem Penyerahan Artikel", "Gerbang Privasi Ahli"],
        en: ["Member Sign-up & Login Portal", "Exclusive Study Materials Vault", "Article/Contribution Submission System", "User Privacy Controls"]
      }
    },
    {
      id: "bangkit-2025",
      category: "Websites",
      name: "Bangkit 2025",
      desc: {
        ms: "Laman web khas kempen pembangunan diri dan motivasi bagi program Bangkit 2025.",
        en: "Specialized campaign landing page for the Bangkit 2025 self-development and motivation program."
      },
      url: "https://bangkit2025.nlpmalaysia.net/",
      tech: ["WordPress", "Landing Page", "Lead Capture", "Analytics"],
      color: "from-amber-950/60 to-slate-900",
      scope: {
        ms: "Halaman pendaratan berimpak tinggi yang dibina khusus untuk mengumpul prospek bagi kempen motivasi Bangkit 2025, dengan tumpuan penukaran (conversion rate) yang optimum.",
        en: "High-impact campaign landing page engineered specifically to capture leads for the Bangkit 2025 motivation drive, optimized for peak conversion rates."
      },
      features: {
        ms: ["Integrasi Borang Prospek Pintar", "Seni Seni Visual Berimpak Tinggi", "Pemain Video Promosi Bersepadu", "Penjejakan Facebook Pixel & Google Analytics"],
        en: ["Smart Lead Form Integration", "High-Impact Marketing Layout", "Optimized Video Player Placement", "Facebook Pixel & GA Tracking System"]
      }
    },
    {
      id: "fadzli-yusof",
      category: "Websites",
      name: "Fadzli Yusof",
      desc: {
        ms: "Laman web personal Fadzli Yusof (Penceramah & Penulis terkenal) versi Beta dengan antaramuka moden.",
        en: "Beta version of Fadzli Yusof's (Speaker & Author) personal branding website with modern interface."
      },
      url: "https://beta.fadzliyusof.com/",
      tech: ["Next.js", "Tailwind CSS", "Modern UI", "Branding"],
      color: "from-emerald-950/60 to-slate-900",
      isUnreleased: true,
      scope: {
        ms: "Pembangunan laman web penjenamaan peribadi yang sangat pantas menggunakan Next.js, menampilkan karya penulisan, portfolio program, dan tempahan slot penceramah.",
        en: "Engineering a super-fast personal branding web space using Next.js to display books, masterclass portfolios, and direct speaker booking slots."
      },
      features: {
        ms: ["Seni Bina Jamstack (Sangat Pantas)", "Reka Bentuk Gelap Minimalis", "Borang Tempahan Penceramah Pintar", "Sokongan Animasi Framer Motion"],
        en: ["Jamstack Architecture (Sub-second Load)", "Minimalist Dark Aesthetic Theme", "Smart Speaker Booking Form", "Fluid Framer Motion Transitions"]
      }
    },
    {
      id: "feel-quran",
      category: "Websites",
      name: "Feel Quran",
      desc: {
        ms: "Platform e-pembelajaran interaktif untuk mempelajari tadabbur dan penghayatan ayat-ayat Al-Quran.",
        en: "Interactive e-learning platform dedicated to understanding and reflecting on Quranic verses."
      },
      url: "https://feelquran.fadzliyusof.com/",
      tech: ["WordPress", "E-Learning", "Media Streaming", "Responsive"],
      color: "from-teal-900/60 to-slate-900",
      scope: {
        ms: "Laman pembelajaran interaktif yang membimbing pengguna menghayati kandungan al-Quran melalui video, audio tadabbur, dan muat turun rujukan.",
        en: "An interactive educational environment designed to help users engage with Quranic analysis through video streaming, tadabbur audios, and downloads."
      },
      features: {
        ms: ["Penstriman Audio & Video Stabil", "Perpustakaan Nota PDF Sedia Muat Turun", "Reka Bentuk Berasaskan Kemudahan Touch-Target", "Sistem Maklum Balas Pelajar"],
        en: ["Stable Audio & Video Player", "Downloadable Reference Materials Hub", "Mobile Touch-Target Friendly Layout", "Student Feedback Collection Modules"]
      }
    },
    {
      id: "feel-good-method",
      category: "Websites",
      name: "Feel Good Method",
      desc: {
        ms: "Laman pendaratan berprestasi tinggi untuk program bimbingan emosi dan kesihatan mental.",
        en: "High-performance landing page designed for emotional wellness and mental health coaching."
      },
      url: "https://fgm.nlpmalaysia.net/",
      tech: ["WordPress", "Marketing Funnel", "High Conversion", "Sales Copy"],
      color: "from-rose-950/60 to-slate-900",
      scope: {
        ms: "Laman pendaratan pemasaran khusus untuk program latihan minda 'Feel Good Method', direka untuk memaksimumkan pendaftaran dalam talian.",
        en: "A focused single-page marketing funnel built for the 'Feel Good Method' emotional coaching program, targeted to increase virtual registrations."
      },
      features: {
        ms: ["Susun Atur Jualan Berstruktur", "Testimoni Pelanggan Dinamik", "Butang Call-To-Action (CTA) Strategik", "Gerbang Pembayaran Selamat"],
        en: ["High-converting Sales Page Copy Flow", "Dynamic Testimonial Carousel", "Strategic CTA Placements", "Secure Checkout Funnel Redirects"]
      }
    },
    {
      id: "gpa",
      category: "Websites",
      name: "Grand Power Academy",
      desc: {
        ms: "Laman web akademik latihan kepimpinan korporat dan pembangunan kemahiran organisasi.",
        en: "Official academy website for corporate leadership training and organizational development."
      },
      url: "https://gpa.nlpmalaysia.net/",
      tech: ["WordPress", "Academy Portal", "Membership", "Forms"],
      color: "from-purple-900/60 to-slate-900",
      scope: {
        ms: "Pusat latihan kepimpinan dan keusahawanan serantau yang membekalkan modul pembelajaran, pengumuman kursus, dan pendaftaran keahlian berbayar.",
        en: "A regional leadership development center providing customized courses, event updates, and tiered paid subscription membership enrollments."
      },
      features: {
        ms: ["Papan Keahlian Berasingan", "Pustaka Muat Turun Slaid Latihan", "Borang Pendaftaran Acara", "Sokongan Kalendar Aktiviti"],
        en: ["Dedicated Member Profile Panels", "Lecture Slide Download Repository", "Event Sign-up Processing", "Active Training Calendar Tracker"]
      }
    },
    {
      id: "online-summit",
      category: "Websites",
      name: "Online Summit",
      desc: {
        ms: "Laman web pementasan persidangan maya berimpak tinggi bagi penganjuran acara dalam talian.",
        en: "Staging environment for high-impact virtual conferences and online summit operations."
      },
      url: "https://onlinesummit.nlpmalaysia.net/",
      tech: ["WordPress", "Virtual Event", "Summit Staging", "Interactivity"],
      color: "from-cyan-950/60 to-slate-900",
      isUnreleased: true,
      scope: {
        ms: "Sistem pengurusan persidangan atas talian (Online Summit) yang menyediakan ruang pameran maya, akses webinar eksklusif, dan penjejakan pendaftaran peserta.",
        en: "Online virtual summit infrastructure designed to host web-based conferences, offering webinar stream access panels and attendee signup logs."
      },
      features: {
        ms: ["Bilik Tayangan Webinar Maya", "Jadual Sesi Penceramah Interaktif", "Sistem Penjanaan Pas Masuk", "Staging Environment Selamat"],
        en: ["Virtual Live Webinar Screening Hub", "Speaker Slot Schedulers", "Access Pass Ticket Issuance", "Secure Sandbox Staging Platform"]
      }
    },
    {
      id: "mari-mengaji-online",
      category: "Websites",
      name: "Mari Mengaji Online",
      desc: {
        ms: "Platform pembelajaran mengaji Al-Quran interaktif serantau versi Beta untuk seisi keluarga secara modular.",
        en: "Beta version of a regional interactive Quranic studies and recitation platform designed for modern families."
      },
      url: "https://beta.globalgenius.com.my/",
      tech: ["WordPress", "LMS Integration", "Quran Study", "Beta Staging"],
      color: "from-emerald-900/60 to-slate-900",
      isUnreleased: true,
      scope: {
        ms: "Sistem pengurusan pembelajaran Al-Quran secara digital (e-Learning) yang menyediakan modul praktikal, penjadualan bersama ustaz/ustazah, dan penjejakan prestasi bacaan pelajar.",
        en: "Development of a digital Quran study workspace offering step-by-step modular syllabi, tutor scheduling integrations, and learner recitation tracking."
      },
      features: {
        ms: ["Sistem Modul Pembelajaran Tersusun", "Papan Pemuka Prestasi Pelajar", "Penjadualan Kelas Mengaji", "Sedia Mobile & Responsif Terbina"],
        en: ["Structured Curriculum Journey Modules", "Student Study Progress Board", "Tutor Class Reservation System", "Fully Touch-friendly Mobile UI"]
      }
    },
    {
      id: "global-genius",
      category: "Websites",
      name: "Global Genius",
      desc: {
        ms: "Laman web rasmi Global Genius, agensi perundingan dan penganjuran latihan kepemimpinan korporat.",
        en: "Official corporate platform of Global Genius, offering leadership coaching and corporate consultancy services."
      },
      url: "https://www.globalgenius.com.my/",
      tech: ["WordPress", "Corporate Site", "Consultancy", "SEO Tuning"],
      color: "from-blue-950/60 to-slate-900",
      scope: {
        ms: "Pembangunan laman web profil syarikat bersepadu bagi memaparkan perkhidmatan perundingan, modul latihan korporat, serta profil barisan konsultan bertauliah.",
        en: "Engineering a fully consolidated corporate company profile website presenting consulting services, organizational learning tracks, and certified mentor profiles."
      },
      features: {
        ms: ["Profil Korporat Berimpak Tinggi", "Katalog Perkhidmatan & Latihan", "Borang Runding Cara Pintar", "Pengoptimuman Kelajuan Laman"],
        en: ["High-impact Corporate Profile Map", "Training & Services Catalogue", "Smart Consultation Intake Forms", "Speed & Core Web Vitals Optimization"]
      }
    },
    {
      id: "malaysia-positif",
      category: "Websites",
      name: "Malaysia Positif",
      desc: {
        ms: "Portal media digital dan berita komuniti yang menyebarkan kisah-kisah inspirasi dan minda positif tempatan.",
        en: "Digital media portal and community hub sharing inspirational local stories and community news."
      },
      url: "https://malaysiapositif.com/",
      tech: ["WordPress", "Media Portal", "Newsletter", "Publishing"],
      color: "from-amber-900/40 to-slate-900",
      scope: {
        ms: "Pembangunan portal berita komuniti yang menyiarkan artikel motivasi, berita positif mingguan, serta integrasi langganan emel buletin berkala.",
        en: "Engineering a clean community news portal hosting motivational articles, weekly uplifting updates, and periodic email newsletter subscriptions."
      },
      features: {
        ms: ["Sistem Penerbitan Berita Moden", "Arkib Artikel Mengikut Kategori", "Sistem Langganan Buletin (Newsletter)", "Sokongan Perkongsian Media Sosial"],
        en: ["Modern News Publishing Engine", "Categorized Article Repository", "Newsletter Subscription Integration", "Seamless Social Media Share Triggers"]
      }
    },
    {
      id: "nlp-power-seminar",
      category: "Websites",
      name: "NLP Power Seminar",
      desc: {
        ms: "Halaman pendaratan rasmi bagi pendaftaran kempen siri seminar pembangunan potensi diri NLP Power Seminar.",
        en: "Official registration and high-yield campaign landing portal for the NLP Power Seminar series."
      },
      url: "https://powerseminar.net/",
      tech: ["WordPress", "Event Landing", "Conversion Funnel", "Lead Generation"],
      color: "from-red-900/60 to-slate-900",
      scope: {
        ms: "Sistem jualan tiket seminar dan pengumpulan prospek khusus untuk kempen fizikal dan maya NLP Power Seminar, dioptimumkan untuk kadar penukaran maksimum.",
        en: "High-yield lead generation and ticket booking pipeline optimized for the NLP Power Seminar offline and virtual events."
      },
      features: {
        ms: ["Pendaftaran Tiket & Checkout Pantas", "Visual Kad Kelebihan Program", "Sistem Maklum Balas Peserta Dinamik", "Sokongan Kaunter Masa Menurun (Countdown)"],
        en: ["Fast Checkout Ticket Funnel", "Interactive Program Benefits Section", "Dynamic Student Testimonial Carousels", "Urgency Countdown Timer Trigger"]
      }
    },
    {
      id: "tamrin-malaysia",
      category: "Websites",
      name: "Tamrin Malaysia",
      desc: {
        ms: "Portal pendaftaran dan maklumat rasmi program perkhemahan kepimpinan, jati diri, dan tamrin latihan organisasi.",
        en: "Official registration and informational hub for leadership, self-identity, and organizational tamrin programs."
      },
      url: "https://tamrinmalaysia.com/",
      tech: ["WordPress", "Academy Site", "Coaching Hub", "Registration System"],
      color: "from-zinc-900/70 to-slate-900",
      scope: {
        ms: "Laman web rasmi program Tamrin Malaysia bagi memudahkan pendaftaran peserta kem latihan kepimpinan secara berkelompok atau individu.",
        en: "Official hub for Tamrin Malaysia facilitating bulk organization registrations and individual participant sign-ups for leadership camps."
      },
      features: {
        ms: ["Sistem Pendaftaran Berkumpulan", "Informasi Lokasi & Jadual Acara", "Galeri Gambar Aktiviti Lepas", "Gerbang Pembayaran Yuran Selamat"],
        en: ["Bulk Group Registration Modules", "Interactive Event Venue & Schedule Map", "Historical Event Photo Gallery", "Secure Fee Payment Gateway Options"]
      }
    },
    {
      id: "referra",
      category: "Web Apps",
      name: "Referra (KomisyenHub)",
      desc: {
        ms: "Platform web aplikasi pengurusan komisen, ejen pemasaran, dan rujukan (Referral Hub) bersepadu.",
        en: "Integrated web application for managing affiliate commissions, marketing agents, and referral hubs."
      },
      url: "https://komisyenhub.netlify.app/",
      tech: ["React", "Netlify", "Tailwind CSS", "Affiliate Engine"],
      color: "from-violet-950/60 to-slate-900",
      scope: {
        ms: "Pembangunan web app berprestasi tinggi untuk ejen rujukan (Affiliate/Referral) memantau prestasi klik, mengira kadar komisen, dan menuntut ganjaran rujukan.",
        en: "Engineering a high-performance web app dashboard for referral agents to track link clicks, calculate payout milestones, and claim commissions."
      },
      features: {
        ms: ["Papan Pemuka Ejen Masa Nyata", "Pengiraan Komisen Automatik", "Pautan Rujukan Unik", "Statistik & Visualisasi Prestasi"],
        en: ["Real-Time Agent Dashboard UI", "Automated Commission Math Engine", "Unique Referral Link Generator", "Interactive Click Stats & Analytics"]
      }
    },
    {
      id: "multiversiti",
      category: "LMS",
      name: "Multiversiti LMS",
      desc: {
        ms: "Sistem pengurusan pembelajaran digital gergasi untuk pembelajaran kursus dalam talian yang sistematik.",
        en: "Enterprise digital learning management system (LMS) optimized for systematic online courses."
      },
      url: "https://www.multiversiti.com/",
      tech: ["LMS Engine", "Custom PHP", "Penstriman Video", "Subscription"],
      color: "from-sky-950/60 to-slate-900",
      scope: {
        ms: "Platform pembelajaran berskala perusahaan (Enterprise LMS) yang menyokong penstriman kuliah video yang selamat, pemantauan masa belajar, dan kuiz interaktif.",
        en: "Enterprise-grade online academy workspace delivering secure DRM video streaming, student study-duration tracking, and responsive exam modules."
      },
      features: {
        ms: ["Akses Video Dilindungi (DRM-ready)", "Sistem Markah & Gred Automatik", "Sijil Kelulusan Automatik", "Pakej Langganan Bulanan / Tahunan"],
        en: ["DRM-ready Secure Video Player", "Automated Marking & Grading Engine", "Autogenerated Graduation Certificates", "Monthly/Annual Subscription Gateways"]
      }
    },
    {
      id: "onpay-nlp-malaysia",
      category: "E-Commerce",
      name: "Onpay NLP Malaysia",
      desc: {
        ms: "Sistem pengurusan borang jualan dalam talian dan pemprosesan pembayaran FPX / kad automatik.",
        en: "Online sales form management and automated FPX / credit card payment processing system."
      },
      url: "https://nlpmalaysia.onpay.my/",
      tech: ["Onpay Engine", "FPX Gateway", "Sales Automation", "CRM Integration"],
      color: "from-red-950/60 to-slate-900",
      scope: {
        ms: "Sistem pengurusan jualan tiket seminar dan e-buku melalui platform Onpay, disepadukan dengan pengesahan SMS/WhatsApp automatik bagi setiap pembayaran berjaya.",
        en: "Sales pipeline and booking management for physical books and digital tickets via Onpay, fully integrated with automated SMS/WhatsApp alerts upon receipt."
      },
      features: {
        ms: ["Gerbang Pembayaran Tempatan (FPX)", "WhatsApp/SMS Pengesahan Pembayaran", "Pemberitahuan Jualan Real-Time", "Sistem Kupon & Diskaun Dinamik"],
        en: ["FPX & Local Bank Transfer Support", "Automated WhatsApp Invoice Alerts", "Real-time Sales Log Tracking", "Dynamic Voucher & Discount Controllers"]
      }
    },
    {
      id: "shopify-multiversiti",
      category: "E-Commerce",
      name: "Shopify Multiversiti",
      desc: {
        ms: "Kedai e-dagang berprestasi tinggi menggunakan platform Shopify dengan pengoptimuman kelajuan pemuatan.",
        en: "High-performance e-commerce storefront running on Shopify with optimized loading speeds."
      },
      url: "https://multiversiti.myshopify.com",
      tech: ["Shopify Store", "Custom Liquid", "E-Store Design", "Speed Tune"],
      color: "from-green-950/60 to-slate-900",
      scope: {
        ms: "Kedai runcit dalam talian rasmi untuk barangan fizikal dan buku rujukan Multiversiti, direka menggunakan Shopify Liquid tersuai untuk kelajuan pemuatan di bawah 2s.",
        en: "Official online store for Multiversiti physical merchandise and reference books, engineered with optimized Shopify Liquid code to achieve a sub-2s load time."
      },
      features: {
        ms: ["Troli Jualan & Checkout Lancar", "Integrasi Kurir Pembekalan Domestik", "Penapis Produk (Filter) Termaju", "Reka Bentuk Responsif Sedia Mobile"],
        en: ["Frictionless Cart & Secure Checkout", "Domestic Courier API Integration", "Advanced Faceted Product Search", "100% Mobile Optimized Fluid Theme"]
      }
    }
  ];

  const filteredProjects = activeCategory === "all"
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.category === activeCategory);

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case "Websites": return <Globe className="w-3.5 h-3.5" />;
      case "Web Apps": return <Laptop className="w-3.5 h-3.5" />;
      case "LMS": return <GraduationCap className="w-3.5 h-3.5" />;
      case "E-Commerce": return <ShoppingBag className="w-3.5 h-3.5" />;
      default: return <Globe className="w-3.5 h-3.5" />;
    }
  };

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

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-white/5 pb-5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                activeCategory === cat.key
                  ? "bg-white text-black font-semibold shadow-md"
                  : "bg-white/5 text-slate-400 hover:text-white hover:bg-white/10"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                className="group cursor-pointer rounded-2xl bg-white/[0.02] border border-white/5 overflow-hidden flex flex-col justify-between h-full hover:border-white/10 hover:bg-white/[0.03] transition-all duration-300"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedProject(project)}
              >
                {/* Visual Card Top */}
                <div className={`h-40 relative bg-gradient-to-tr ${project.color} p-6 flex flex-col justify-between overflow-hidden`}>
                  {/* Real screenshot of the website with graceful fallback */}
                  <img
                    src={`https://image.thum.io/get/width/1024/crop/800/${project.url}`}
                    alt={project.name}
                    className="absolute inset-0 w-full h-full object-cover object-top opacity-85 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105 filter brightness-[1.08] contrast-[1.04] saturate-[1.05]"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.opacity = '0';
                    }}
                  />
                  {/* Subtle vignette/shading overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />
                  <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
                  <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-2xl bg-white/5 rotate-12 transition-transform duration-500 group-hover:scale-110 pointer-events-none" />

                  <div className="flex justify-between items-start relative z-10">
                    <span className="flex items-center gap-1.5 text-[10px] font-mono tracking-wider text-white bg-black/60 backdrop-blur-sm px-2.5 py-0.5 rounded uppercase">
                      {getCategoryIcon(project.category)}
                      {project.category}
                    </span>
                    
                    {project.isUnreleased ? (
                      <span className="text-[9px] font-mono tracking-wider text-amber-300 bg-amber-500/30 backdrop-blur-sm border border-amber-500/20 px-2 py-0.5 rounded">
                        BETA
                      </span>
                    ) : (
                      <span className="text-[9px] font-mono tracking-wider text-emerald-400 bg-emerald-500/20 backdrop-blur-sm border border-emerald-500/30 px-2 py-0.5 rounded">
                        LIVE
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1 relative z-10">
                    {project.tech.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-[8px] font-mono text-white bg-black/55 backdrop-blur-sm px-2 py-0.5 rounded-full border border-white/5">
                        {tag}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="text-[8px] font-mono text-white/80 bg-black/55 backdrop-blur-sm px-1.5 py-0.5 rounded-full border border-white/5">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6 flex flex-col flex-grow text-left justify-between gap-5">
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-display font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-xs text-slate-400 font-sans leading-relaxed line-clamp-3">
                      {lang === "ms" ? project.desc.ms : project.desc.en}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-slate-500 group-hover:text-white transition-colors">
                      <span>{t("projects.view_case")}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </div>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                      title={lang === "ms" ? t("projects.visit_website") : "Visit live site"}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Case Study Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4 md:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="bg-[#02040a] border border-white/10 rounded-2xl max-w-xl w-full max-h-[85vh] overflow-y-auto relative p-6 md:p-8 shadow-2xl text-left"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Header */}
              <div className="space-y-1.5 mb-5">
                <span className="flex items-center gap-1 text-xs font-mono text-purple-400 uppercase tracking-widest">
                  {getCategoryIcon(selectedProject.category)}
                  {selectedProject.category}
                </span>
                <h3 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight">
                  {selectedProject.name}
                </h3>
              </div>

              {/* Browser Window Mockup with Real Screenshot */}
              <div className="relative w-full rounded-xl overflow-hidden mb-6 border border-white/10 bg-slate-950 shadow-2xl group/browser">
                {/* Browser Header Bar */}
                <div className="h-7 bg-white/[0.03] border-b border-white/5 px-3 flex items-center justify-between select-none">
                  {/* Window dots */}
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-500/60" />
                    <span className="w-2 h-2 rounded-full bg-yellow-500/60" />
                    <span className="w-2 h-2 rounded-full bg-green-500/60" />
                  </div>
                  {/* Address bar */}
                  <div className="bg-white/5 rounded px-4 py-0.5 text-[9px] font-mono text-slate-400 max-w-[200px] truncate">
                    {selectedProject.url.replace("https://", "")}
                  </div>
                  <div className="w-10" /> {/* Spacer */}
                </div>
                {/* Screenshot Frame */}
                <div className="h-44 md:h-52 overflow-hidden relative">
                  <img
                    src={`https://image.thum.io/get/width/1280/crop/800/${selectedProject.url}`}
                    alt={selectedProject.name}
                    className="w-full h-full object-cover object-top transition-all duration-700 group-hover/browser:scale-[1.02] filter brightness-[1.08] contrast-[1.04] saturate-[1.05]"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={(e) => {
                      // fallback to transparent so standard gradient shows
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Content Sections */}
              <div className="space-y-5 text-xs md:text-sm font-sans text-slate-300">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                    {t("projects.challenge")}
                  </span>
                  <p className="leading-relaxed">
                    {lang === "ms" ? selectedProject.scope.ms : selectedProject.scope.en}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                    {t("projects.solution")}
                  </span>
                  <ul className="list-disc pl-4 space-y-1 leading-relaxed">
                    {(lang === "ms" ? selectedProject.features.ms : selectedProject.features.en).map((feat, idx) => (
                      <li key={idx}>{feat}</li>
                    ))}
                  </ul>
                </div>

                {/* Status Block */}
                <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-blue-400 font-bold block">
                    {t("projects.outcome_title")}
                  </span>
                  <p className="text-slate-200 font-medium leading-relaxed flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${selectedProject.isUnreleased ? "bg-amber-500 animate-pulse" : "bg-emerald-500"}`} />
                    {selectedProject.isUnreleased 
                      ? t("projects.status_beta") 
                      : t("projects.status_active")
                    }
                  </p>
                </div>
              </div>

              {/* Bottom Actions with tech and Visit Link */}
              <div className="mt-6 pt-5 border-t border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex flex-wrap gap-1">
                  {selectedProject.tech.map((t) => (
                    <span key={t} className="px-2.5 py-0.5 rounded-full bg-white/5 text-white text-[10px] font-mono">
                      {t}
                    </span>
                  ))}
                </div>
                
                <a
                  href={selectedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white text-black font-mono text-[11px] font-bold hover:bg-slate-200 transition-colors text-center"
                >
                  <span>
                    {selectedProject.isUnreleased 
                      ? t("projects.visit_beta") 
                      : t("projects.visit_website")
                    }
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
