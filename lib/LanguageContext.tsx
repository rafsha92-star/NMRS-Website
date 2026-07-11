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
    "hero.available": "TERBUKA UNTUK KERJAYA (FULL-TIME) / PROJEK WEBSITE",
    "hero.headline_start": "Saya",
    "hero.headline_highlight": "Rafiq Shakiran",
    "hero.headline_end": " | Web Developer Malaysia",
    "hero.subheading": "Saya seorang Web Developer & IT Specialist yang membina sistem web yang pantas, stabil dan selamat. Sedia menyertai pasukan perisian syarikat anda ATAU membantu anda membina laman web tersuai.",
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
    "about.title": "Sedikit mengenai saya",
    "about.p1": "Nama saya Nik Muhamad Rafiq Shakiran bin Nik Rohaizad, seorang Web Developer & IT System Specialist. Saya terbuka untuk peluang kerjaya tetap (Full-time) di syarikat anda ATAU menerima tempahan projek membina laman web secara terus.",
    "about.p2": "Sama ada anda sebuah syarikat yang mencari bakat developer, atau individu/perniagaan kecil yang memerlukan bantuan untuk membina website, saya sedia memberikan penyelesaian terbaik yang stabil dan mudah diselenggara.",
    "about.p3": "Saya juga mahir menggunakan AI tools (Claude, Google AI Studio) untuk mengoptimumkan aliran kerja pembangunan perisian, serta mengendalikan deployment pipelines moden demi kelancaran operasi syarikat.",
    "about.chronology": "• KRONOLOGI KERJAYA",
    "services.label": "• FOKUS TEKNIKAL",
    "services.title": "Bagaimana saya boleh membantu anda",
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
    "projects.label": "• PORTFOLIO",
    "projects.title": "Koleksi Projek & Sistem",
    "projects.view_case": "LIHAT BUTIRAN",
    "projects.challenge": "SKOP & TUJUAN",
    "projects.solution": "CIRI-CIRI UTAMA",
    "projects.outcome_title": "STATUS PROJEK",
    "projects.visit_website": "Layari Laman Web",
    "projects.visit_beta": "Lihat Versi Beta",
    "projects.visit_app": "Buka Aplikasi Web",
    "projects.visit_lms": "Layari LMS",
    "projects.visit_ecommerce": "Layari Kedai E-Dagang",
    "projects.status_active": "Aktif & Dilancarkan",
    "projects.status_beta": "Dalam Pembangunan (Beta)",
    "skills.label": "• KIT PERALATAN",
    "skills.title": "Teknologi & Tools pilihan",
    "experience.label": "• PERJALANAN PROFESIONAL",
    "experience.title": "Sejarah Kerjaya",
    "experience.role": "Web Developer & IT Specialist",
    "experience.exp1_desc": "Membangunkan laman web korporat, menguruskan infrastruktur IT & pelayan Linux, mengendalikan penyelesaian e-dagang (Shopify, Onpay), serta mengurus automasi marketing.",
    "experience.exp2_desc": "Membangunkan Sistem Pengurusan Kolej (CMS), menyelenggara pangkalan data pelajar, serta menguruskan kluster pelayan Windows & Ubuntu Server.",
    "contact.label": "• HUBUNGI SAYA / HIRE ME",
    "contact.title": "Jom bincang peluang!",
    "contact.name": "NAMA / SYARIKAT",
    "contact.name_placeholder": "Nama anda atau Syarikat anda",
    "contact.email": "EMEL HUBUNGAN",
    "contact.email_placeholder": "anda@emel.com",
    "contact.brief": "BUTIRAN PROJEK / JAWATAN",
    "contact.brief_placeholder": "Sila nyatakan peluang jawatan kosong, atau terangkan laman web yang ingin anda bina bersama saya...",
    "contact.use_ai": "Bantuan AI",
    "contact.submit": "Hantar Mesej",
    "contact.submitting": "Menghantar...",
    "contact.success_title": "Mesej Diterima",
    "contact.success_desc": "Terima kasih! Pertanyaan anda telah selamat dihantar. Saya akan menyemak secepat mungkin dan membalas dalam masa 12 jam.",
    "contact.chat_header": "Pembantu WPSync",
    "contact.chat_welcome": "Halo! Saya WPSync AI. Tanya saya tentang kepakaran Rafiq, rekod kerjanya, atau beritahu saya tentang projek website/jawatan yang anda ingin tawarkan.",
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
    "hero.available": "OPEN FOR FULL-TIME HIRE OR FREELANCE PROJECTS",
    "hero.headline_start": "I'm",
    "hero.headline_highlight": "Rafiq Shakiran",
    "hero.headline_end": " | Web Developer Malaysia",
    "hero.subheading": "I am a Web Developer & IT Specialist dedicated to building fast, stable, and highly secure web systems. Ready to join your engineering team OR help you build your custom website.",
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
    "about.title": "A little about me",
    "about.p1": "My name is Nik Muhamad Rafiq Shakiran bin Nik Rohaizad, a dedicated Web Developer & IT System Specialist. I am open to full-time career opportunities at your company OR freelance projects to build customized websites.",
    "about.p2": "Whether you represent an organization looking for software talent, or you are a business owner needing a reliable developer to build or fix your website, I am fully equipped to deliver stable and clean systems.",
    "about.p3": "I leverage state-of-the-art AI tools (Claude, Google AI Studio) to accelerate software development workflows and set up modern deployment pipelines, ensuring fast time-to-market and high productivity.",
    "about.chronology": "• CAREER TIMELINE",
    "services.label": "• TECHNICAL FOCUS",
    "services.title": "How I can help you succeed",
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
    "projects.label": "• PORTFOLIO",
    "projects.title": "Featured Projects & Systems",
    "projects.view_case": "VIEW DETAILS",
    "projects.challenge": "SCOPE & PURPOSE",
    "projects.solution": "KEY FEATURES",
    "projects.outcome_title": "PROJECT STATUS",
    "projects.visit_website": "Visit Website",
    "projects.visit_beta": "View Beta Version",
    "projects.visit_app": "Open Web App",
    "projects.visit_lms": "Visit LMS",
    "projects.visit_ecommerce": "Visit E-Store",
    "projects.status_active": "Active & Launched",
    "projects.status_beta": "In Development (Beta)",
    "skills.label": "• TOOLKIT",
    "skills.title": "Preferred stack & technologies",
    "experience.label": "• PROFESSIONAL JOURNEY",
    "experience.title": "Work Experience",
    "experience.role": "Web Developer & IT Specialist",
    "experience.exp1_desc": "Developing enterprise web applications, managing IT network infrastructures, configuring e-commerce channels (Shopify, Onpay), and maintaining stable server operations.",
    "experience.exp2_desc": "Engineered College Management Systems (CMS), deployed KOHA academic databases, and administered stable Windows and Ubuntu Server arrays.",
    "contact.label": "• GET IN TOUCH / HIRE ME",
    "contact.title": "Let's discuss opportunities!",
    "contact.name": "NAME / COMPANY",
    "contact.name_placeholder": "Your name or Company name",
    "contact.email": "EMAIL ADDRESS",
    "contact.email_placeholder": "you@example.com",
    "contact.brief": "PROJECT BRIEF / JOB OFFER",
    "contact.brief_placeholder": "Please describe the open position, or tell me about the website/system you want me to build...",
    "contact.use_ai": "AI Help",
    "contact.submit": "Send Message",
    "contact.submitting": "Submitting...",
    "contact.success_title": "Message Received",
    "contact.success_desc": "Thank you! Your message has been safely delivered. I will review the details and get back to you within 12 hours.",
    "contact.chat_header": "WPSync Assistant",
    "contact.chat_welcome": "Hello! I'm WPSync AI. Ask me about Rafiq's expertise, career history, or describe your project/job opening so I can format a brief for you.",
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
