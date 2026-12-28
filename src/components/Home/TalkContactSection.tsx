"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { socialsData } from "@/data/socials";

export const TalkContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      className="contact-to-white w-full pt-24 sm:pt-32 pb-16 sm:pb-24 text-white relative overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column matching reference Contact section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C8D5F7] font-medium mb-5">
              CONTACT
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-[62px] font-medium tracking-[-0.03em] text-white leading-[1.08] mb-6">
              Are You Ready To Start? <br />
              Let&apos;s Talk
            </h2>
            <p className="text-sm sm:text-base text-[#DCE4F5] leading-relaxed max-w-md mb-8">
              Actively seeking opportunities to apply technical knowledge, gain industry experience, and contribute to innovative projects.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#070B1E] hover:bg-[#DCE4F5] text-sm font-medium transition-colors shadow-[0_10px_30px_rgba(5,11,46,0.2)]"
            >
              <span>Get Started</span>
              <FiArrowUpRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Right White Contact Card matching reference */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="bg-white rounded-[30px] p-7 sm:p-9 text-[#070B1E] shadow-[0_24px_64px_rgba(5,11,46,0.18)] border border-white">
              <h3 className="text-lg sm:text-xl font-medium text-center mb-6">
                Let&apos;s connect{" "}
                <span className="text-[#0F2BD8]">today</span>
              </h3>

              <div className="space-y-3 mb-6">
                <a
                  href={`mailto:${socialsData.email}`}
                  className="block w-full px-5 py-3.5 rounded-full bg-[#E8ECF4] hover:bg-[#DCE3F2] text-sm text-[#1E2849] transition-colors text-center truncate"
                >
                  {socialsData.email}
                </a>
                <a
                  href={`tel:${socialsData.phone.replace(/\s+/g, "")}`}
                  className="block w-full px-5 py-3.5 rounded-full bg-[#E8ECF4] hover:bg-[#DCE3F2] text-sm text-[#1E2849] transition-colors text-center"
                >
                  {socialsData.phone}
                </a>
              </div>

              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#070B1E] hover:bg-[#0F2BD8] text-white text-sm font-medium transition-colors"
              >
                <span>Leave a request</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
