"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheck,
  FiCheckCircle,
  FiCopy,
  FiMail,
  FiPhone,
  FiVideo,
  FiX,
} from "react-icons/fi";
import { socialsData } from "@/data/socials";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookCallModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socialsData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#03071C]/75 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-call-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-[30px] bg-white text-[#070B1E] p-7 sm:p-8 shadow-[0_32px_90px_rgba(3,7,28,0.55)] relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#EEF1F8] hover:bg-[#DCE3F2] flex items-center justify-center text-[#070B1E] transition-colors cursor-pointer"
            >
              <FiX className="w-4 h-4" />
            </button>

            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FFE14D] to-[#F59E0B] text-[#1A1300] flex items-center justify-center mb-5 shadow-[0_8px_20px_rgba(245,158,11,0.3)]">
              <FiVideo className="w-5 h-5" />
            </div>

            <h2 id="book-call-title" className="text-2xl font-medium tracking-tight mb-2">
              Book a call
            </h2>
            <p className="text-sm text-[#5D6884] leading-relaxed mb-6">
              Reach out directly via phone or email to schedule a conversation with Darani Viswanathan.
            </p>

            <div className="space-y-3 mb-6">
              <a
                href={`tel:${socialsData.phone.replace(/\s+/g, "")}`}
                className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-[#F4F6FB] hover:bg-[#E8ECF6] border border-[#DCE3F2] transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#0F2BD8] border border-[#DCE3F2]">
                    <FiPhone className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#5D6884]">Phone</div>
                    <div className="text-sm font-medium text-[#070B1E]">{socialsData.phone}</div>
                  </div>
                </div>
                <FiArrowRight className="w-4 h-4 text-[#0F2BD8] group-hover:translate-x-0.5 transition-transform" />
              </a>

              <div className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-[#F4F6FB] border border-[#DCE3F2]">
                <a
                  href={`mailto:${socialsData.email}`}
                  className="flex items-center gap-3 min-w-0 flex-1"
                >
                  <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#0F2BD8] border border-[#DCE3F2] flex-shrink-0">
                    <FiMail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-wider text-[#5D6884]">Email</div>
                    <div className="text-sm font-medium text-[#070B1E] truncate">{socialsData.email}</div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="px-3 py-1.5 rounded-full bg-white hover:bg-[#070B1E] hover:text-white text-[#070B1E] border border-[#DCE3F2] text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer flex-shrink-0"
                >
                  {copied ? <FiCheck className="w-3.5 h-3.5 text-emerald-500" /> : <FiCopy className="w-3.5 h-3.5" />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>

            <a
              href={`mailto:${socialsData.email}?subject=Project%20Call%20Inquiry`}
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#070B1E] hover:bg-[#0F2BD8] text-white text-sm font-medium transition-colors"
            >
              <span>Send Calendar Request</span>
              <FiArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const projectTypes = [
  "UI/UX Design",
  "Graphic Design",
  "Event Branding",
  "Web Development",
  "Branding",
];

const timelines = ["Flexible", "Within 2 weeks", "1 month", "2–3 months"];

export const ProjectBriefModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [projectType, setProjectType] = useState("UI/UX Design");
  const [timeline, setTimeline] = useState("Flexible");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  const resetAndClose = () => {
    setSubmitted(false);
    setStep(1);
    setError("");
    onClose();
  };

  const handleNext = () => {
    setError("");
    if (step === 3 && (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
      setError("Please enter your name and a valid email address.");
      return;
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim().length < 8) {
      setError("Please share a short note about your project.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetAndClose}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#03071C]/75 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="brief-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-[30px] bg-white text-[#070B1E] p-7 sm:p-8 shadow-[0_32px_90px_rgba(3,7,28,0.55)] relative"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close brief dialog"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#EEF1F8] hover:bg-[#DCE3F2] flex items-center justify-center text-[#070B1E] transition-colors cursor-pointer"
            >
              <FiX className="w-4 h-4" />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-[#EEF1F8] text-[#0F2BD8] flex items-center justify-center mb-4">
                  <FiCheckCircle className="w-7 h-7" />
                </div>
                <h2 className="text-2xl font-medium mb-2">Brief received</h2>
                <p className="text-sm text-[#5D6884] mb-6 max-w-sm mx-auto">
                  Thanks {name}. Your {projectType} inquiry ({timeline}) has been noted. You can also reach out directly at {socialsData.email}.
                </p>
                <div className="flex items-center justify-center gap-3">
                  <a
                    href={`mailto:${socialsData.email}?subject=${encodeURIComponent(
                      `${projectType} Inquiry from ${name}`
                    )}&body=${encodeURIComponent(
                      `Project Type: ${projectType}\nTimeline: ${timeline}\nName: ${name}\nEmail: ${email}\n\n${message}`
                    )}`}
                    className="px-5 py-2.5 rounded-full bg-[#070B1E] hover:bg-[#0F2BD8] text-white text-xs font-medium transition-colors"
                  >
                    Open in Email App
                  </a>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-5 py-2.5 rounded-full bg-[#EEF1F8] text-[#070B1E] text-xs font-medium cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="flex items-center gap-1.5 mb-5">
                  {[1, 2, 3, 4].map((num) => (
                    <span
                      key={num}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        num === step
                          ? "w-8 bg-[#0F2BD8]"
                          : num < step
                          ? "w-4 bg-[#7F9AD1]"
                          : "w-4 bg-[#E3E8F4]"
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-[11px] text-[#5D6884]">Step {step} of 4</span>
                </div>

                <h2 id="brief-title" className="text-2xl font-medium tracking-tight mb-5">
                  {step === 1 && "What are we building?"}
                  {step === 2 && "What’s your ideal timeline?"}
                  {step === 3 && "How can I reach you?"}
                  {step === 4 && "Share a quick project note"}
                </h2>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.2 }}
                    className="min-h-[140px]"
                  >
                    {step === 1 && (
                      <div className="flex flex-wrap gap-2.5">
                        {projectTypes.map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setProjectType(type)}
                            className={`px-4 py-2.5 rounded-full text-sm font-medium border transition-all cursor-pointer ${
                              projectType === type
                                ? "bg-[#070B1E] text-white border-[#070B1E]"
                                : "bg-[#F4F6FB] text-[#1A2444] border-[#DCE3F2] hover:border-[#0F2BD8]"
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    )}

                    {step === 2 && (
                      <div className="grid grid-cols-2 gap-2.5">
                        {timelines.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setTimeline(t)}
                            className={`px-4 py-3 rounded-2xl text-sm font-medium border text-left transition-all cursor-pointer ${
                              timeline === t
                                ? "bg-[#070B1E] text-white border-[#070B1E]"
                                : "bg-[#F4F6FB] text-[#1A2444] border-[#DCE3F2] hover:border-[#0F2BD8]"
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    )}

                    {step === 3 && (
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full px-5 py-3.5 rounded-full bg-[#E8ECF4] text-sm text-[#070B1E] placeholder-[#7A86A3] focus:outline-none focus:ring-2 focus:ring-[#0F2BD8]/25"
                        />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Your email"
                          className="w-full px-5 py-3.5 rounded-full bg-[#E8ECF4] text-sm text-[#070B1E] placeholder-[#7A86A3] focus:outline-none focus:ring-2 focus:ring-[#0F2BD8]/25"
                        />
                      </div>
                    )}

                    {step === 4 && (
                      <textarea
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Goals, deliverables, or links..."
                        className="w-full px-5 py-4 rounded-3xl bg-[#E8ECF4] text-sm text-[#070B1E] placeholder-[#7A86A3] focus:outline-none focus:ring-2 focus:ring-[#0F2BD8]/25 resize-none"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                {error && <p className="text-xs text-red-600 mt-2">{error}</p>}

                <div className="flex items-center justify-between gap-3 mt-6 pt-5 border-t border-[#E3E8F4]">
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.max(1, s - 1))}
                    disabled={step === 1}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-medium text-[#5D6884] hover:text-[#070B1E] disabled:opacity-30 cursor-pointer"
                  >
                    <FiArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#070B1E] hover:bg-[#0F2BD8] text-white text-sm font-medium transition-colors cursor-pointer"
                    >
                      <span>Continue</span>
                      <FiArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#070B1E] hover:bg-[#0F2BD8] text-white text-sm font-medium transition-colors cursor-pointer"
                    >
                      <span>Send brief</span>
                      <FiArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
