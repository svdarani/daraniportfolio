"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { NovaNavbar } from "@/components/layout/NovaNavbar";
import { NovaFooter } from "@/components/layout/NovaFooter";
import { socialsData } from "@/data/socials";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

const projectTypes = [
  "UI/UX Design",
  "Graphic Design",
  "Branding",
  "Website Design",
  "Frontend Development",
  "Startup or Event Creatives",
  "Other",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    projectType: "UI/UX Design",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = "Please enter your name.";
    if (!formData.email.trim()) {
      errs.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim()) {
      errs.message = "Please describe what you are looking to build.";
    } else if (formData.message.trim().length < 10) {
      errs.message = "Please provide a message with at least 10 characters.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        organization: "",
        projectType: "UI/UX Design",
        message: "",
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white text-[#141628] selection:bg-[#141628] selection:text-white transition-colors">
      <NovaNavbar />

      <main className="pt-32 pb-24 max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Page Hero: Debata Display Headline */}
        <div className="mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3F4F7] border border-[#E1E2E3] text-[11px] uppercase tracking-[0.14em] font-medium text-[#141628] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3CCD29]" />
            <span>CONNECT WITH DARANI</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-medium tracking-[-0.03em] text-[#141628] leading-[1.08] mb-6 max-w-4xl">
            Reach me anytime,{" "}
            <span className="nova-gradient-text">anywhere.</span>
          </h1>

          <p className="text-lg sm:text-xl text-[#4C4D61] leading-relaxed max-w-3xl font-normal">
            Actively seeking opportunities to apply technical knowledge, gain industry experience, and contribute to innovative projects.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-24">
          {/* Left Column: Direct Inquiries */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="p-8 sm:p-10 rounded-[30px] bg-[#F6F7FA] text-[#141628] border border-[#E1E2E3]">
              <h2 className="text-xl sm:text-2xl font-medium text-[#141628] mb-2 tracking-tight">
                I&apos;d love to hear from you
              </h2>
              <p className="text-sm text-[#4C4D61] leading-relaxed mb-8">
                Send a message through the form or reach out directly via email, phone, or LinkedIn.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-[#E1E2E3] text-[#141628] flex items-center justify-center flex-shrink-0">
                    <FiMail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#6B6967] font-medium">Email</div>
                    <a
                      href={`mailto:${socialsData.email}`}
                      className="text-base font-medium text-[#141628] hover:underline transition-colors"
                    >
                      {socialsData.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-[#E1E2E3] text-[#141628] flex items-center justify-center flex-shrink-0">
                    <FiPhone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#6B6967] font-medium">Phone</div>
                    <a
                      href={`tel:${socialsData.phone.replace(/\s+/g, "")}`}
                      className="text-base font-medium text-[#141628] hover:underline transition-colors"
                    >
                      {socialsData.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-[#E1E2E3] text-[#141628] flex items-center justify-center flex-shrink-0">
                    <FiMapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#6B6967] font-medium">Location</div>
                    <div className="text-base font-medium text-[#141628]">
                      {socialsData.location}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-[#E1E2E3]">
                <div className="text-[11px] uppercase tracking-[0.12em] text-[#6B6967] mb-4">
                  Social Channels:
                </div>
                <div className="flex items-center gap-3">
                  <motion.a
                    href={socialsData.links.find((l) => l.platform === "GitHub")?.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    data-cursor="LINK"
                    className="w-10 h-10 rounded-full bg-white border border-[#E1E2E3] text-[#141628] flex items-center justify-center hover:bg-[#141628] hover:text-white transition-colors"
                    aria-label="GitHub profile"
                  >
                    <FiGithub className="w-5 h-5" />
                  </motion.a>
                  <motion.a
                    href={socialsData.links.find((l) => l.platform === "LinkedIn")?.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    data-cursor="LINK"
                    className="w-10 h-10 rounded-full bg-white border border-[#E1E2E3] text-[#141628] flex items-center justify-center hover:bg-[#141628] hover:text-white transition-colors"
                    aria-label="LinkedIn profile"
                  >
                    <FiLinkedin className="w-5 h-5" />
                  </motion.a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form (Crisp White Reference Card) */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-[30px] bg-white text-[#141628] border border-[#E1E2E3] shadow-[0_12px_36px_rgba(20,22,40,0.06)]">
              {submitted ? (
                <div className="py-12 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-[#EEF1F8] border border-[#D7DFEF] flex items-center justify-center text-[#0F2BD8] mb-6 shadow-sm">
                    <FiCheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-medium text-[#070B1E] mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-base text-[#5D6884] max-w-md mb-8">
                    Thank you for reaching out. I will get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-full bg-[#070B1E] hover:bg-[#0F2BD8] text-white text-xs font-medium transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs text-[#45506C] uppercase tracking-wider mb-2 font-medium"
                      >
                        Your Name <span className="text-[#0F2BD8]">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: "" });
                        }}
                        placeholder="Your name"
                        className={`w-full px-5 py-3.5 rounded-full bg-[#E8ECF4] border text-sm text-[#070B1E] placeholder-[#7A86A3] focus:outline-none focus:ring-2 transition-colors ${
                          errors.name
                            ? "border-red-500/60 focus:ring-red-500/30"
                            : "border-transparent focus:border-[#0F2BD8] focus:ring-[#0F2BD8]/20"
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                          <FiAlertCircle className="w-3 h-3" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs text-[#45506C] uppercase tracking-wider mb-2 font-medium"
                      >
                        Email Address <span className="text-[#0F2BD8]">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: "" });
                        }}
                        placeholder="Your email"
                        className={`w-full px-5 py-3.5 rounded-full bg-[#E8ECF4] border text-sm text-[#070B1E] placeholder-[#7A86A3] focus:outline-none focus:ring-2 transition-colors ${
                          errors.email
                            ? "border-red-500/60 focus:ring-red-500/30"
                            : "border-transparent focus:border-[#0F2BD8] focus:ring-[#0F2BD8]/20"
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                          <FiAlertCircle className="w-3 h-3" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="organization"
                        className="block text-xs text-[#45506C] uppercase tracking-wider mb-2 font-medium"
                      >
                        Organization (Optional)
                      </label>
                      <input
                        type="text"
                        id="organization"
                        value={formData.organization}
                        onChange={(e) =>
                          setFormData({ ...formData, organization: e.target.value })
                        }
                        placeholder="Startup / Venture"
                        className="w-full px-5 py-3.5 rounded-full bg-[#E8ECF4] border border-transparent text-sm text-[#070B1E] placeholder-[#7A86A3] focus:outline-none focus:border-[#0F2BD8] focus:ring-2 focus:ring-[#0F2BD8]/20 transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="projectType"
                        className="block text-xs text-[#45506C] uppercase tracking-wider mb-2 font-medium"
                      >
                        Project Type
                      </label>
                      <select
                        id="projectType"
                        value={formData.projectType}
                        onChange={(e) =>
                          setFormData({ ...formData, projectType: e.target.value })
                        }
                        className="w-full px-5 py-3.5 rounded-full bg-[#E8ECF4] border border-transparent text-sm text-[#070B1E] focus:outline-none focus:border-[#0F2BD8] focus:ring-2 focus:ring-[#0F2BD8]/20 transition-colors"
                      >
                        {projectTypes.map((type) => (
                          <option key={type} value={type} className="bg-white text-[#070B1E]">
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs text-[#45506C] uppercase tracking-wider mb-2 font-medium"
                    >
                      Project Details &amp; Message <span className="text-[#0F2BD8]">*</span>
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: "" });
                      }}
                      placeholder="Tell me about what you are planning, timelines, or requirements..."
                      className={`w-full px-5 py-4 rounded-3xl bg-[#E8ECF4] border text-sm text-[#070B1E] placeholder-[#7A86A3] focus:outline-none focus:ring-2 transition-colors resize-none ${
                        errors.message
                          ? "border-red-500/60 focus:ring-red-500/30"
                          : "border-transparent focus:border-[#0F2BD8] focus:ring-[#0F2BD8]/20"
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <FiAlertCircle className="w-3 h-3" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#070B1E] hover:bg-[#0F2BD8] text-white text-sm font-medium transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      {isSubmitting ? "Sending..." : "Leave a request"}
                    </button>

                    <span className="text-[11px] text-[#5D6884]">
                      Responses typically within 24 hours.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <NovaFooter />
    </div>
  );
}
