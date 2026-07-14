"use client";

import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "motion/react";
import { 
  Send, 
  Mail, 
  MapPin, 
  Bot, 
  User, 
  Check, 
  Loader2 
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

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

  // Chatbot states - empty by default, first assistant message is prepended on render dynamically
  const [chatMessages, setChatMessages] = useState<Array<{ role: string; content: string }>>([]);
  const [chatInput, setChatInput] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  // Dynamic message stack computing the welcome message dynamically depending on the current active language.
  const activeChatMessages = [
    {
      role: "assistant",
      content: t("contact.chat_welcome"),
    },
    ...chatMessages,
  ];

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [chatMessages, isChatLoading]);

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

    try {
      const response = await fetch("https://formsubmit.co/ajax/rshakiran@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `Pertanyaan dari tapak web anda oleh ${data.name}`,
          nama: data.name,
          emel: data.email,
          mesej: data.message,
        }),
      });

      if (!response.ok) {
        throw new Error("Gagal menghantar mesej");
      }

      setToast({
        message: lang === "ms" ? "Mesej berjaya dihantar!" : "Message sent successfully!",
        type: "success",
      });
      setFormSubmitted(true);
      reset();
      setTimeout(() => setFormSubmitted(false), 5000);
    } catch (err) {
      console.error("Failed to send email: ", err);
      setToast({
        message: lang === "ms" ? "Gagal menghantar mesej. Sila cuba lagi." : "Failed to send message. Please try again.",
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const onSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatLoading) return;

    const userMsg = chatInput;
    setChatInput("");
    
    const newUserMessage = { role: "user", content: userMsg };
    setChatMessages((prev) => [...prev, newUserMessage]);
    setIsChatLoading(true);

    const apiHistory = [
      { role: "assistant", content: t("contact.chat_welcome") },
      ...chatMessages,
      newUserMessage
    ];

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiHistory }),
      });

      const data = await response.json();
      if (response.ok && data.text) {
        setChatMessages((prev) => [...prev, { role: "assistant", content: data.text }]);
      } else {
        setChatMessages((prev) => [
          ...prev,
          { 
            role: "assistant", 
            content: lang === "ms" 
              ? "Sila hantar emel terus ke rshakiran@gmail.com." 
              : "Please drop Rafiq an email directly at rshakiran@gmail.com." 
          },
        ]);
      }
    } catch (error) {
      console.error(error);
      setChatMessages((prev) => [
        ...prev,
        { 
          role: "assistant", 
          content: lang === "ms"
            ? "Ralat rangkaian. Mari berbincang di Borang Hubungi terus."
            : "Network issue. Let's discuss via the Contact Form directly." 
        },
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const applyProposalToForm = () => {
    const lastProposal = [...activeChatMessages]
      .reverse()
      .find((m) => m.role === "assistant" && (m.content.includes("Project Brief") || m.content.includes("Ringkasan Projek")));

    if (lastProposal) {
      setValue("message", lastProposal.content);
      setToast({
        message: lang === "ms" ? "Cadangan Brief Projek diaplikasikan!" : "Project Brief Proposal applied to the form!",
        type: "success"
      });
    } else {
      const lastAdvice = [...activeChatMessages]
        .reverse()
        .find((m) => m.role === "assistant" && m.content.length > 30);
        
      if (lastAdvice) {
        setValue("message", lastAdvice.content);
        setToast({
          message: lang === "ms" ? "Kemajuan perbualan diaplikasikan pada mesej!" : "Applied chat progress to the message field!",
          type: "success"
        });
      } else {
        setToast({
          message: lang === "ms" ? "Sila terangkan projek anda terlebih dahulu!" : "Please describe your project first!",
          type: "info"
        });
      }
    }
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
                      <div className="flex justify-between items-center">
                        <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">
                          {t("contact.brief")}
                        </label>
                        <button
                          type="button"
                          onClick={applyProposalToForm}
                          className="text-[9px] font-mono text-cyan-400 hover:text-white transition-colors cursor-pointer bg-white/5 px-2.5 py-0.5 rounded uppercase"
                        >
                          {t("contact.use_ai")}
                        </button>
                      </div>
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

          {/* Right Column: AI Specialist Chatbot */}
          <div className="lg:col-span-6 flex flex-col h-full justify-between">
            <div className="rounded-2xl border border-white/5 overflow-hidden flex flex-col h-[480px] relative bg-white/[0.01]">
              
              {/* Chat header */}
              <div className="bg-white/[0.02] p-4 border-b border-white/5 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="relative w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    <Bot className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-xs font-display font-bold text-white uppercase tracking-wider">
                      {t("contact.chat_header")}
                    </h4>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={applyProposalToForm}
                  className="text-[9px] font-mono text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  {t("contact.chat_apply_btn")}
                </button>
              </div>

              {/* Chat messages viewport */}
              <div 
                ref={chatScrollRef}
                className="flex-grow p-5 overflow-y-auto space-y-4 scrollbar-none flex flex-col"
              >
                {activeChatMessages.map((msg, idx) => {
                  const isAssistant = msg.role === "assistant";
                  return (
                    <div
                      key={idx}
                      className={`flex gap-3 max-w-[85%] ${
                        isAssistant ? "self-start text-left" : "self-end text-left flex-row-reverse"
                      }`}
                    >
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border ${
                        isAssistant 
                          ? "bg-blue-500/10 border-blue-500/20 text-blue-400" 
                          : "bg-white/10 border-white/10 text-white"
                      }`}>
                        {isAssistant ? <Bot className="w-3 h-3" /> : <User className="w-3 h-3" />}
                      </div>

                      <div className={`p-3 rounded-2xl text-xs leading-relaxed font-sans ${
                        isAssistant 
                          ? "bg-white/[0.02] border border-white/5 text-slate-300 rounded-tl-none" 
                          : "bg-white/10 border border-white/10 text-white rounded-tr-none"
                      }`}>
                        {msg.content.split("\n").map((line, lidx) => (
                          <p key={lidx} className={line.trim() === "" ? "h-2" : "mb-1"}>
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  );
                })}

                {isChatLoading && (
                  <div className="flex gap-3 max-w-[85%] self-start">
                    <div className="w-6 h-6 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                      <Bot className="w-3 h-3" />
                    </div>
                    <div className="bg-white/[0.02] border border-white/5 text-slate-500 p-3 rounded-2xl rounded-tl-none flex items-center gap-1.5 text-xs font-mono">
                      <Loader2 className="w-3 h-3 animate-spin text-blue-400" />
                      {t("contact.chat_loading")}
                    </div>
                  </div>
                )}
              </div>

              {/* Chat action input tray */}
              <form 
                onSubmit={onSendChatMessage}
                className="p-4 border-t border-white/5 bg-white/[0.01] flex gap-2 items-center"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={t("contact.chat_placeholder")}
                  className="flex-grow px-4 py-2.5 bg-white/[0.02] border border-white/5 rounded-xl text-xs text-white focus:outline-none focus:border-white/20 transition-colors"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim() || isChatLoading}
                  className="p-2.5 rounded-xl bg-white hover:opacity-95 text-slate-950 cursor-pointer transition-opacity disabled:opacity-40"
                  aria-label="Send Message"
                >
                  <Send className="w-3.5 h-3.5 text-slate-950" />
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
