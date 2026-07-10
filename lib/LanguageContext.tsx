"use client";

import React, { createContext, useContext, useState } from "react";

type Language = "ms" | "en";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const dictionary: Record<Language, Record<string, string>> = {
  ms: {
    "nav.top": "Mula",
    "nav.profile": "Profil",
    "nav.capabilities": "Kepakaran",
    "nav.work": "Portfolio",
    "nav.contact": "Hubungi",
    "hero.available": "SEDIA DIAMBIL BEKERJA (FULL-TIME / KONTRAK)",
    "hero.headline_start": "Saya",
    "hero.headline_highlight": "Rafiq Shakiran",
    "hero.headline_end": " | Web Developer Malaysia",
    "hero.subheading": "Saya seorang Web Developer & IT Specialist yang membina sistem web yang pantas, stabil dan selamat. Terbuka untuk menyertai pasukan perisian syarikat anda bagi memacu kualiti produk digital.",
    "hero.view_work": "Lihat Portfolio",
    "hero.get_in_touch": "Hubungi Saya",
    "hero.years_exp": "10+ Tahun",
    "hero.uptime": "100% SLA Uptime",
    "hero.location_label": "Lokasi",
    "hero.location": "Kuala Lumpur, MY",
    "hero.bench": "Pembangun Web & Teknologi",
    "hero.servers": "Sistem & Pelayan",
    "hero.ready": "Sistem aktif. Sedia untuk deployment.",
    "trust.wordpress": "Pembangun Laman Web",
    "trust.speed": "Optimum Kelajuan",
    "trust.responsive": "Responsif Mudah Alih",
    "trust.seo": "Struktur SEO",
    "trust.secure": "Penyelenggaraan Laman Web",
    "trust.automation": "Alatan A.I",
    "trust.ecommerce": "E-Commerce",
    "trust.webapp": "Aplikasi Web",
    "about.label": "• PROFIL PERIBADI",
    "about.title": "Mengapa menggaji saya?",
    "about.p1": "Nama saya Nik Muhamad Rafiq Shakiran bin Nik Rohaizad, seorang Web Developer & IT System Specialist yang berdedikasi mencari peluang pekerjaan (Full-Time / Kontrak) di syarikat-syarikat yang inovatif.",
    "about.p2": "Dengan latar belakang yang kukuh dalam WordPress tersuai, Laravel, dan pentadbiran pelayan Linux, saya bersedia membantu pasukan anda membina produk yang selamat, pantas, dan mudah diselenggara.",
    "about.p3": "Saya juga mahir menggunakan AI tools (Claude, Google AI Studio) untuk mengoptimumkan aliran kerja pembangunan perisian, serta mengendalikan deployment pipelines moden demi kelancaran operasi syarikat.",
    "about.chronology": "• KRONOLOGI KERJAYA",
    "services.label": "• FOKUS TEKNIKAL",
    "services.title": "Sumbangan saya untuk pasukan anda",
    "services.s1_title": "Pembangunan Laman Web",
    "services.s1_desc": "Pembangunan tema WordPress tersuai yang sangat pantas, responsif, dan mesra SEO.",
    "services.s2_title": "Aplikasi Web AI",
    "services.s2_desc": "Mengintegrasikan model AI dan ejen pintar terus ke dalam aplikasi web perniagaan anda.",
    "services.s3_title": "Laman Web AI",
    "services.s3_desc": "Laman web berkuasa AI yang dinamik untuk penyesuaian kandungan masa nyata.",
    "services.s4_title": "Pembangunan Sistem",
    "services.s4_desc": "Aplikasi PHP & Laravel tersuai yang direka untuk aliran kerja perniagaan kritikal.",
    "services.s5_title": "Saluran E-Dagang",
    "services.s5_desc": "Kedai Shopify, Onpay, dan WooCommerce dengan integrasi pembayaran tempatan.",
    "services.s6_title": "Automasi Pemasaran",
    "services.s6_desc": "Kempen WhatsApp dan e-mel automatik dengan sistem pencetus tersuai.",
    "projects.label": "• KAJIAN KES PORTFOLIO",
    "projects.title": "Hasil kerja saya",
    "projects.view_case": "LIHAT KAJIAN KES",
    "projects.challenge": "CABARAN",
    "projects.solution": "PENYELESAIAN",
    "projects.outcome_title": "HASIL MALAN",
    "projects.p1_name": "Apex e-Retail",
    "projects.p1_overview": "Optimum sistem e-dagang korporat berprestasi tinggi.",
    "projects.p1_challenge": "Pasaran multi-vendor yang perlahan dengan masa pemuatan 4.8s dan kadar pengabaian troli tinggi.",
    "projects.p1_solution": "Membina semula aliran pemuatan produk dalam PHP, mengoptimumkan indeks database WooCommerce, dan menggunakan caching Cloudflare.",
    "projects.p1_outcome": "Mengurangkan masa pemuatan ke 1.1s dan meningkatkan penukaran checkout sebanyak 48%.",
    "projects.p2_name": "Portal Vertex",
    "projects.p2_overview": "Platform pengurusan pelaburan dana teroka dan komunikasi selamat.",
    "projects.p2_challenge": "Kumpulan modal memerlukan pematuhan keselamatan data ketat dan ruang kerja pementasan pelayan yang selamat.",
    "projects.p2_solution": "Membangunkan backend PHP tersuai yang selamat, mengeraskan log masuk, dan melokalkan database pada Ubuntu VPS.",
    "projects.p2_outcome": "Mencapai pematuhan keselamatan 100% tanpa sebarang amaran latensi pelayan.",
    "projects.p3_name": "EduCore Platform",
    "projects.p3_overview": "Portal langganan serantau dan akademi pembelajaran perusahaan.",
    "projects.p3_challenge": "Menguruskan penghantaran video yang stabil dan migrasi pangkalan data pelajar yang besar dengan selamat.",
    "projects.p3_solution": "Mengintegrasikan pengesahan akses aliran video Vimeo, membina penjejakan kemajuan automatik, dan integrasi Onpay.",
    "projects.p3_outcome": "Mendaftarkan lebih 20,000 pelajar aktif dengan kestabilan infrastruktur 100%.",
    "skills.label": "• KIT PERALATAN",
    "skills.title": "Teknologi & Tools pilihan",
    "experience.label": "• PERJALANAN PROFESIONAL",
    "experience.title": "Sejarah Kerjaya",
    "experience.role": "Web Developer & IT Specialist",
    "experience.exp1_desc": "Membangunkan laman web korporat, menguruskan infrastruktur IT & pelayan Linux, mengendalikan penyelesaian e-dagang (Shopify, Onpay), serta mengurus automasi marketing.",
    "experience.exp2_desc": "Membangunkan Sistem Pengurusan Kolej (CMS), menyelenggara pangkalan data pelajar, serta menguruskan kluster pelayan Windows & Ubuntu Server.",
    "contact.label": "• TALENT ACQUISITION",
    "contact.title": "Ambil saya bekerja!",
    "contact.name": "NAMA SYARIKAT / REKRUTER",
    "contact.name_placeholder": "Nama Syarikat atau Nama Anda",
    "contact.email": "EMEL PENYELARAS",
    "contact.email_placeholder": "penyelaras@syarikat.com",
    "contact.brief": "TAWARAN KERJA / PERTANYAAN TEMU BUAL",
    "contact.brief_placeholder": "Sila terangkan peranan yang ditawarkan, skop tugas, atau cadangan untuk perbincangan lanjut...",
    "contact.use_ai": "Bantuan AI",
    "contact.submit": "Hantar Permohonan",
    "contact.submitting": "Menghantar...",
    "contact.success_title": "Tawaran Diterima",
    "contact.success_desc": "Terima kasih! Maklumat peluang kerjaya anda telah selamat sampai ke peti mel peribadi saya. Saya akan menyemak secepat mungkin dan membalas dalam masa 12 jam.",
    "contact.chat_header": "Pembantu WPSync",
    "contact.chat_welcome": "Halo! Saya WPSync AI. Tanya saya tentang kepakaran Rafiq, rekod kerjanya, atau beritahu saya tentang jawatan kosong di syarikat anda untuk dirumuskan ke dalam borang.",
    "contact.chat_applying": "Mengaplikasikan brief...",
    "contact.chat_apply_btn": "Guna Pada Borang",
    "contact.chat_placeholder": "Tanya tentang profil Rafiq...",
    "contact.chat_loading": "Sedang merangka respon...",
  },
  en: {
    "nav.top": "Home",
    "nav.profile": "Profile",
    "nav.capabilities": "Capabilities",
    "nav.work": "Portfolio",
    "nav.contact": "Contact",
    "hero.available": "OPEN FOR HIRE (FULL-TIME & CONTRACT ROLES)",
    "hero.headline_start": "I'm",
    "hero.headline_highlight": "Rafiq Shakiran",
    "hero.headline_end": " | Web Developer Malaysia",
    "hero.subheading": "I am a Web Developer & IT Specialist dedicated to building fast, stable, and highly secure web systems. Looking to join a forward-thinking engineering team and deliver exceptional digital solutions.",
    "hero.view_work": "View Work",
    "hero.get_in_touch": "Hire Me",
    "hero.years_exp": "10+ Years Exp",
    "hero.uptime": "100% SLA Uptime",
    "hero.location_label": "Location",
    "hero.location": "Kuala Lumpur, MY",
    "hero.bench": "Web Developer & Tech.",
    "hero.servers": "Systems & Servers",
    "hero.ready": "System active. Ready to deploy.",
    "trust.wordpress": "Website Developer",
    "trust.speed": "Speed Optimized",
    "trust.responsive": "Mobile Responsive",
    "trust.seo": "SEO Structured",
    "trust.secure": "Website Maintenance",
    "trust.automation": "A.I. Tools",
    "trust.ecommerce": "E-Commerce",
    "trust.webapp": "Web Applications",
    "about.label": "• PROFESSIONAL PROFILE",
    "about.title": "Why hire me?",
    "about.p1": "My name is Nik Muhamad Rafiq Shakiran bin Nik Rohaizad, a dedicated Web Developer & IT System Specialist seeking full-time or contract career opportunities in innovative organizations.",
    "about.p2": "With a strong background in custom WordPress development, Laravel, and Linux server administration, I am fully equipped to help your engineering team build secure, performant, and maintainable systems.",
    "about.p3": "I leverage state-of-the-art AI tools (Claude, Google AI Studio) to accelerate software development workflows and set up modern deployment pipelines, ensuring fast time-to-market and high productivity.",
    "about.chronology": "• CAREER TIMELINE",
    "services.label": "• TECHNICAL FOCUS",
    "services.title": "How I can contribute to your team",
    "services.s1_title": "Website Development",
    "services.s1_desc": "Ultra-fast, responsive custom WordPress theme engineering with full SEO optimizations.",
    "services.s2_title": "AI Webapps",
    "services.s2_desc": "Integrating AI models and smart agents directly into your business web applications.",
    "services.s3_title": "AI Websites",
    "services.s3_desc": "Dynamic AI-powered websites designed for real-time content personalization.",
    "services.s4_title": "Systems Development",
    "services.s4_desc": "Custom PHP & Laravel applications engineered for business-critical workflows.",
    "services.s5_title": "E-Commerce Channels",
    "services.s5_desc": "Seamless Shopify, Onpay, and WooCommerce storefront setups with local payments.",
    "services.s6_title": "Marketing Automation",
    "services.s6_desc": "High-yield automated WhatsApp and email campaigns with custom trigger systems.",
    "projects.label": "• PORTFOLIO CASE STUDIES",
    "projects.title": "My proven track record",
    "projects.view_case": "VIEW CASE STUDY",
    "projects.challenge": "CHALLENGE",
    "projects.solution": "SOLUTION",
    "projects.outcome_title": "OUTCOME",
    "projects.p1_name": "Apex e-Retail",
    "projects.p1_overview": "Custom-built, high-performing corporate e-commerce system optimization.",
    "projects.p1_challenge": "A sluggish multi-vendor marketplace suffering from 4.8s loading times and high cart abandonment.",
    "projects.p1_solution": "Rebuilt product loading flows in PHP, tuned WooCommerce database index configurations, and routed through Cloudflare edge caching.",
    "projects.p1_outcome": "Slid page load down to 1.1s and secured a 48% checkout conversion increase.",
    "projects.p2_name": "Vertex Portal",
    "projects.p2_overview": "Venture investment pipeline and secure relations management platform.",
    "projects.p2_challenge": "The venture group needed military-grade data compliance and a safe staging workspace.",
    "projects.p2_solution": "Developed secure PHP backends, hardened logins against brute-force, and localized DB servers on Ubuntu VPS.",
    "projects.p2_outcome": "Achieved 100% security compliance with zero server latency alerts.",
    "projects.p3_name": "EduCore Platform",
    "projects.p3_overview": "Enterprise learning academy and regional subscription portal.",
    "projects.p3_challenge": "Scale stable video delivery and handle bulk student database migrations safely.",
    "projects.p3_solution": "Integrated Vimeo stream access validations, built automated progress tracking, and mapped local payment gateway channels.",
    "projects.p3_outcome": "Safely boarded 20,000+ active students with 100% infrastructure stability.",
    "skills.label": "• TOOLKIT",
    "skills.title": "Preferred stack & technologies",
    "experience.label": "• PROFESSIONAL JOURNEY",
    "experience.title": "Work Experience",
    "experience.role": "Web Developer & IT Specialist",
    "experience.exp1_desc": "Developing enterprise web applications, managing IT network infrastructures, configuring e-commerce channels (Shopify, Onpay), and maintaining stable server operations.",
    "experience.exp2_desc": "Engineered College Management Systems (CMS), deployed KOHA academic databases, and administered stable Windows and Ubuntu Server arrays.",
    "contact.label": "• TALENT ACQUISITION",
    "contact.title": "Hire me for your team",
    "contact.name": "COMPANY / RECRUITER NAME",
    "contact.name_placeholder": "Company Name or Your Name",
    "contact.email": "RECRUITER EMAIL",
    "contact.email_placeholder": "recruiter@company.com",
    "contact.brief": "JOB OPPORTUNITY / BRIEF",
    "contact.brief_placeholder": "Please describe the job role, engineering responsibilities, or propose an interview time...",
    "contact.use_ai": "AI Help",
    "contact.submit": "Submit Opportunity",
    "contact.submitting": "Submitting...",
    "contact.success_title": "Opportunity Received",
    "contact.success_desc": "Thank you! The job opportunity details have been safely delivered to my personal inbox. I will review the role details and get back to you within 12 hours.",
    "contact.chat_header": "WPSync Assistant",
    "contact.chat_welcome": "Hello! I'm WPSync AI. Ask me about Rafiq's expertise, career history, or describe an open position at your company so I can format a brief for the application form.",
    "contact.chat_applying": "Applying brief...",
    "contact.chat_apply_btn": "Apply to form",
    "contact.chat_placeholder": "Ask about Rafiq's profile...",
    "contact.chat_loading": "Formulating response...",
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("preferred_lang") as Language;
      if (saved === "ms" || saved === "en") {
        return saved;
      }
    }
    return "ms";
  });

  const handleSetLang = (newLang: Language) => {
    setLang(newLang);
    if (typeof window !== "undefined") {
      localStorage.setItem("preferred_lang", newLang);
    }
  };

  const t = (key: string): string => {
    return dictionary[lang]?.[key] || dictionary["en"]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang: handleSetLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
