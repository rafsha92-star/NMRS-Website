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
    "hero.available": "SEDIA UNTUK PENASIHAT TEKNIKAL",
    "hero.headline_start": "Saya",
    "hero.headline_highlight": "Rafiq Shakiran",
    "hero.headline_end": " | Web Developer Malaysia",
    "hero.subheading": "Pembangun web dan pakar teknologi dalam membina seni bina pelayan perusahaan yang selamat, corong pertumbuhan automatik, dan portal tersuai berprestasi tinggi.",
    "hero.view_work": "Lihat Portfolio",
    "hero.get_in_touch": "Hubungi Saya",
    "hero.years_exp": "10+ Tahun",
    "hero.uptime": "100% SLA Uptime",
    "hero.location_label": "Lokasi",
    "hero.location": "Kuala Lumpur, MY",
    "hero.bench": "Pembangun Web & Teknologi",
    "hero.servers": "Sistem & Pelayan",
    "hero.ready": "Sistem aktif. Sedia untuk deployment.",
    "trust.wordpress": "Pakar WordPress",
    "trust.speed": "Optimum Kelajuan",
    "trust.responsive": "Responsif Mudah Alih",
    "trust.seo": "Struktur SEO",
    "trust.secure": "Operasi Selamat",
    "trust.automation": "Sedia Automasi",
    "about.label": "• PROFIL SAYA",
    "about.title": "Sedikit mengenai saya",
    "about.p1": "Nama saya Nik Muhamad Rafiq Shakiran bin Nik Rohaizad, seorang web developer dan IT support yang berpangkalan di Kuala Lumpur, Malaysia.",
    "about.p2": "Saya mempunyai kepakaran untuk membina website terutamanya dalam Wordpress. Selain itu, saya ada kelebihan untuk menyelesaikan masalah atau ralat aygn berlaku pada website.",
    "about.p3": "Extra features: saya juga mahir menggunakan AI tools seperti Claude AI, Google AI Studio dan deployment tool seperti netlify untuk membina website, webapp dan sebagainya.",
    "about.chronology": "• KRONOLOGI",
    "services.label": "• KEPAKARAN TERAS",
    "services.title": "Apa yang saya boleh buat",
    "services.s1_title": "Pembangunan WordPress",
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
    "projects.label": "• KAJIAN KES",
    "projects.title": "Portfolio terpilih untuk impak tinggi.",
    "projects.view_case": "LIHAT KAJIAN KES",
    "projects.challenge": "CABARAN",
    "projects.solution": "PENYELESAIAN",
    "projects.outcome_title": "HASIL",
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
    "skills.title": "Tools yang saya guna",
    "experience.label": "• PERJALANAN PROFESIONAL",
    "experience.title": "Pengalaman Saya",
    "experience.role": "Web Developer & Tech.",
    "experience.exp1_desc": "Mengurus rangkaian IT korporat, e-dagang Shopify/Onpay yang selamat, dan platform automasi pemasaran klien.",
    "experience.exp2_desc": "Membina sistem pengurusan kolej (CMS), pangkalan data KOHA, dan menguruskan kluster pelayan Windows/Ubuntu.",
    "contact.label": "• HUBUNGI SAYA",
    "contact.title": "Jom berkenalan!",
    "contact.name": "NAMA",
    "contact.name_placeholder": "Nama Anda",
    "contact.email": "EMEL",
    "contact.email_placeholder": "anda@emel.com",
    "contact.brief": "RINGKASAN PORTFOLIO",
    "contact.brief_placeholder": "Terangkan matlamat, keperluan, atau kekangan teknikal anda...",
    "contact.use_ai": "Gunakan Brief AI",
    "contact.submit": "Hantar Brief",
    "contact.submitting": "Menghantar...",
    "contact.success_title": "Brief Diterima",
    "contact.success_desc": "Terima kasih. Keperluan anda telah dihantar dengan selamat. Saya akan maklum balas dalam masa 12 jam.",
    "contact.chat_header": "Pembantu WPSync",
    "contact.chat_welcome": "Halo! Nyatakan keperluan sistem atau laman web anda. Saya sedia membantu meringkaskannya.",
    "contact.chat_applying": "Mengaplikasikan brief...",
    "contact.chat_apply_btn": "Guna Pada Borang",
    "contact.chat_placeholder": "Tanya rekomendasi...",
    "contact.chat_loading": "Sedang merangka respon...",
  },
  en: {
    "nav.top": "Home",
    "nav.profile": "Profile",
    "nav.capabilities": "Capabilities",
    "nav.work": "Portfolio",
    "nav.contact": "Contact",
    "hero.available": "AVAILABLE FOR TECHNICAL ADVISORY",
    "hero.headline_start": "I'm",
    "hero.headline_highlight": "Rafiq Shakiran",
    "hero.headline_end": " | Web Developer Malaysia",
    "hero.subheading": "Web developer and tech specialist crafting secure enterprise server architectures, automated growth funnels, and high-performance custom portals.",
    "hero.view_work": "View Work",
    "hero.get_in_touch": "Get In Touch",
    "hero.years_exp": "10+ Years Exp",
    "hero.uptime": "100% SLA Uptime",
    "hero.location_label": "Location",
    "hero.location": "Kuala Lumpur, MY",
    "hero.bench": "Web Developer & Tech.",
    "hero.servers": "Systems & Servers",
    "hero.ready": "System active. Ready to deploy.",
    "trust.wordpress": "WordPress Expert",
    "trust.speed": "Speed Optimized",
    "trust.responsive": "Mobile Responsive",
    "trust.seo": "SEO Structured",
    "trust.secure": "Secure Operations",
    "trust.automation": "Automation Ready",
    "about.label": "• MY PROFILE",
    "about.title": "A little about me",
    "about.p1": "My name is Nik Muhamad Rafiq Shakiran bin Nik Rohaizad, a web developer and IT support specialist based in Kuala Lumpur, Malaysia.",
    "about.p2": "I specialize in building websites, especially in WordPress. Additionally, I have a strong ability to solve problems or fix errors that occur on websites.",
    "about.p3": "Extra features: I am also skilled in using AI tools like Claude AI, Google AI Studio, and deployment tools like Netlify to build websites, webapps, and more.",
    "about.chronology": "• CHRONOLOGY",
    "services.label": "• CORE CAPABILITIES",
    "services.title": "What I can do",
    "services.s1_title": "WordPress Development",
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
    "projects.label": "• CASE STUDIES",
    "projects.title": "Selected portfolio built for impact.",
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
    "skills.title": "Tools I use",
    "experience.label": "• PROFESSIONAL JOURNEY",
    "experience.title": "My Experience",
    "experience.role": "Web Developer & Tech.",
    "experience.exp1_desc": "Direct and manage corporate IT networks, secure e-commerce systems (Shopify, Onpay), and digital client marketing automation platforms.",
    "experience.exp2_desc": "Engineered College Management Systems (CMS), deployed KOHA academic databases, and administered stable Windows and Ubuntu Server arrays.",
    "contact.label": "• INITIATE COLLABORATION",
    "contact.title": "Let's connect!",
    "contact.name": "NAME",
    "contact.name_placeholder": "Your Name",
    "contact.email": "EMAIL",
    "contact.email_placeholder": "your@email.com",
    "contact.brief": "PORTFOLIO BRIEF",
    "contact.brief_placeholder": "Describe your goals, requirements, or technical constraints...",
    "contact.use_ai": "Use AI Brief",
    "contact.submit": "Submit Brief",
    "contact.submitting": "Submitting...",
    "contact.success_title": "Brief Received",
    "contact.success_desc": "Thank you. Your requirements have been delivered securely. I will respond via email within 12 hours.",
    "contact.chat_header": "WPSync Assistant",
    "contact.chat_welcome": "Hello! Tell me about your system or web requirements. I'll summarize them for you.",
    "contact.chat_applying": "Applying brief...",
    "contact.chat_apply_btn": "Apply to form",
    "contact.chat_placeholder": "Ask for recommendations...",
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
