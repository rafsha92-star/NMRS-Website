"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { 
  Send, 
  Mail, 
  MapPin, 
  User, 
  Check, 
  Loader2 
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const WhatsAppIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const contactFormSchema = z.object({
  name: z.string().min(2, "Name is required."),
  email: z.string().email("Valid email is required."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function Contact() {
  const { t, lang } = useLanguage();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const [imgSrc, setImgSrc] = useState("/profile_picture.jpeg");
  const handleImageError = () => {
    if (imgSrc !== "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=800&q=80") {
      setImgSrc("https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=800&q=80");
    }
  };

  const [whatsappMessage, setWhatsappMessage] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmitForm = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const subject = encodeURIComponent(`Pertanyaan dari ${data.name}`);
    const body = encodeURIComponent(
      `Nama: ${data.name}\n` +
      `Emel: ${data.email}\n\n` +
      `Mesej:\n${data.message}`
    );
    const mailtoUrl = `mailto:rshakiran@gmail.com?subject=${subject}&body=${body}`;

    try {
      if (typeof window !== "undefined") {
        const a = document.createElement("a");
        a.href = mailtoUrl;
        a.target = "_blank";
        a.click();
      }
    } catch (err) {
      console.error("Failed to open mailto: ", err);
    }

    setIsSubmitting(false);
    setFormSubmitted(true);
    reset();
    setTimeout(() => setFormSubmitted(false), 5000);
  };



  return (
    <section id="contact" className="relative py-10 md:py-12 bg-[#02040a] border-t border-white/5">
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] rounded-full bg-blue-500/5 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col items-start text-left mb-6 md:mb-8 gap-4">
          <span className="text-xs font-mono tracking-widest text-slate-500 uppercase">
            {t("contact.label")}
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight leading-tight max-w-xl">
            {t("contact.title")}
          </h2>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-6 space-y-8">
            <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 relative">
              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  <motion.form
                    id="contact-form"
                    onSubmit={handleSubmit(onSubmitForm)}
                    className="space-y-6 text-left"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">
                          {t("contact.name")}
                        </label>
                        <input
                          type="text"
                          {...register("name")}
                          placeholder={t("contact.name_placeholder")}
                          className="w-full px-4 py-3 bg-white/[0.02] border border-white/5 rounded-xl text-xs text-white focus:outline-none focus:border-white/20 transition-colors"
                        />
                        {errors.name && (
                          <span className="text-[10px] font-mono text-red-400">
                            {lang === "ms" ? "Nama diperlukan." : errors.name.message}
                          </span>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">
                          {t("contact.email")}
                        </label>
                        <input
                          type="email"
                          {...register("email")}
                          placeholder={t("contact.email_placeholder")}
                          className="w-full px-4 py-3 bg-white/[0.02] border border-white/5 rounded-xl text-xs text-white focus:outline-none focus:border-white/20 transition-colors"
                        />
                        {errors.email && (
                          <span className="text-[10px] font-mono text-red-400">
                            {lang === "ms" ? "Emel sah diperlukan." : errors.email.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">
                        {t("contact.brief")}
                      </label>
                      <textarea
                        rows={4}
                        {...register("message")}
                        placeholder={t("contact.brief_placeholder")}
                        className="w-full px-4 py-3 bg-white/[0.02] border border-white/5 rounded-xl text-xs text-white focus:outline-none focus:border-white/20 transition-colors resize-none"
                      />
                      {errors.message && (
                        <span className="text-[10px] font-mono text-red-400 block">
                          {lang === "ms" ? "Mesej mestilah sekurang-kurangnya 10 aksara." : errors.message.message}
                        </span>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded-xl bg-white hover:opacity-90 text-slate-950 font-bold text-xs cursor-pointer transition-opacity flex justify-center items-center gap-2 font-mono uppercase tracking-wider disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <Loader2 className="w-4 h-4 text-slate-950 animate-spin" />
                      ) : (
                        t("contact.submit")
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    className="py-12 flex flex-col items-center justify-center text-center space-y-4"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <Check className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-display font-bold text-white tracking-tight uppercase">
                      {t("contact.success_title")}
                    </h3>
                    <p className="text-xs text-slate-400 max-w-sm leading-relaxed font-sans">
                      {t("contact.success_desc")}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* General Info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-white/[0.01] border border-white/5 flex items-start gap-3">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div className="text-left">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold">
                    {lang === "ms" ? "LOKASI" : "LOCATION"}
                  </span>
                  <span className="text-xs text-white font-sans font-medium">
                    Kuala Lumpur, Malaysia
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.01] border border-white/5 flex items-start gap-3">
                <Mail className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div className="text-left">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold">
                    {lang === "ms" ? "EMEL" : "EMAIL"}
                  </span>
                  <a href="mailto:rshakiran@gmail.com" className="text-xs text-white hover:text-blue-400 transition-colors block mt-0.5">
                    rshakiran@gmail.com
                  </a>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.01] border border-white/5 flex items-start gap-3">
                <svg className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                <div className="text-left">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold">
                    WHATSAPP
                  </span>
                  <a href="https://wa.me/60105750229" target="_blank" rel="noreferrer" className="text-xs text-white hover:text-emerald-400 transition-colors block mt-0.5">
                    +60 10-575 0229
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive WhatsApp Box */}
          <div className="lg:col-span-6 flex flex-col h-full justify-between">
            <div className="rounded-2xl border border-white/5 overflow-hidden flex flex-col h-[480px] relative bg-slate-950/20 backdrop-blur-sm shadow-2xl">
              
              {/* WhatsApp Header */}
              <div className="bg-[#075e54]/10 border-b border-white/5 p-4 flex justify-between items-center bg-gradient-to-r from-emerald-950/30 via-[#075e54]/5 to-transparent">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border border-emerald-500/30 flex items-center justify-center shrink-0">
                    <Image
                      src={imgSrc}
                      alt="Rafiq Shakiran"
                      fill
                      onError={handleImageError}
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="text-left">
                    <h4 className="text-xs font-display font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                      Rafiq Shakiran
                      <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    </h4>
                    <p className="text-[10px] font-mono text-emerald-400 font-medium">
                      {lang === "ms" ? "Aktif • Sedia Membantu" : "Online • Ready to Help"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-1.5">
                    <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-[9px] font-mono font-bold text-emerald-400 uppercase tracking-widest">
                      WhatsApp
                    </span>
                  </div>
                </div>
              </div>

              {/* Chat messages viewport */}
              <div className="flex-grow p-5 overflow-y-auto space-y-4 scrollbar-none flex flex-col relative bg-[#0b141a]/40 opacity-95">
                {/* Wallpaper tint overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#0b141a]/50 via-transparent to-[#0b141a]/80 pointer-events-none" />

                {/* Received Bubble (Rafiq) */}
                <div className="flex gap-3 max-w-[85%] self-start text-left relative z-10">
                  <div className="w-7 h-7 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 overflow-hidden">
                    <Image
                      src={imgSrc}
                      alt="Rafiq Shakiran"
                      width={28}
                      height={28}
                      onError={handleImageError}
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-white/5 text-slate-200 rounded-tl-none text-xs leading-relaxed font-sans shadow-lg relative">
                    {/* Speech bubble tail */}
                    <div className="absolute top-0 -left-1.5 w-0 h-0 border-t-[8px] border-t-slate-900/90 border-l-[8px] border-l-transparent" />
                    
                    <p className="mb-2 font-medium text-emerald-400">
                      {lang === "ms" ? "Halo! Selamat datang. 👋" : "Hello! Welcome here. 👋"}
                    </p>
                    <p className="text-slate-300">
                      {lang === "ms" 
                        ? "Terima kasih kerana berminat dengan kepakaran saya. Ada projek laman web, sistem PHP/Laravel, atau isu server Linux yang ingin dibincangkan? Tulis mesej anda di bawah untuk terus hantar ke WhatsApp saya secara terus!" 
                        : "Thank you for your interest. Is there a website project, custom PHP/Laravel system, or Linux server task you'd like to discuss? Type your message below to chat with me directly on WhatsApp!"}
                    </p>
                    <span className="text-[8px] font-mono text-slate-500 mt-2 block text-right">
                      {lang === "ms" ? "Baru sahaja" : "Just now"} ✓✓
                    </span>
                  </div>
                </div>

                {/* Interactive Live User Draft Bubble */}
                {whatsappMessage && (
                  <div className="flex gap-3 max-w-[85%] self-end text-left flex-row-reverse relative z-10">
                    <div className="w-7 h-7 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                      <User className="w-3.5 h-3.5 text-emerald-400" />
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#054740] border border-emerald-500/20 text-white rounded-tr-none text-xs leading-relaxed font-sans shadow-lg relative">
                      {/* Speech bubble tail */}
                      <div className="absolute top-0 -right-1.5 w-0 h-0 border-t-[8px] border-t-[#054740] border-r-[8px] border-r-transparent" />
                      
                      <p className="text-emerald-300 italic text-[9px] mb-1 font-mono uppercase tracking-wider font-bold">
                        {lang === "ms" ? "Draf Mesej Anda:" : "Your Message Draft:"}
                      </p>
                      <p className="whitespace-pre-wrap text-slate-200">
                        {whatsappMessage}
                      </p>
                      <span className="text-[8px] font-mono text-emerald-300/60 mt-2 block text-right">
                        {lang === "ms" ? "Sedang ditulis..." : "Drafting..."}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Chat action input tray */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  const finalMsg = whatsappMessage.trim() || (lang === "ms" 
                    ? "Halo Rafiq, saya berminat dengan khidmat Web Development / IT anda!" 
                    : "Hello Rafiq, I am interested in your Web Development / IT services!");
                  window.open(`https://wa.me/60105750229?text=${encodeURIComponent(finalMsg)}`, '_blank');
                }}
                className="p-4 border-t border-white/5 bg-slate-950/40 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center relative z-10"
              >
                <div className="flex-grow relative">
                  <input
                    type="text"
                    value={whatsappMessage}
                    onChange={(e) => setWhatsappMessage(e.target.value)}
                    placeholder={lang === "ms" ? "Tulis mesej WhatsApp anda..." : "Type your WhatsApp message..."}
                    className="w-full px-4 py-3 bg-white/[0.02] border border-white/5 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/30 transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] active:scale-[0.98] text-slate-950 font-bold font-mono text-xs cursor-pointer transition-all flex items-center justify-center gap-2 tracking-wider shrink-0 shadow-lg shadow-emerald-500/10"
                >
                  <WhatsAppIcon className="w-4 h-4 text-slate-950" />
                  {lang === "ms" ? "HANTAR" : "SEND"}
                </button>
              </form>

            </div>
          </div>

        </div>
      </div>

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl border bg-[#0d1117]/95 backdrop-blur border-white/10 shadow-2xl flex items-center gap-3 max-w-sm"
          >
            <div className={`w-2 h-2 rounded-full shrink-0 ${
              toast.type === "success" ? "bg-emerald-500" : toast.type === "error" ? "bg-red-500" : "bg-cyan-500"
            }`} />
            <span className="text-[11px] font-mono text-slate-200 tracking-wide">
              {toast.message}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
