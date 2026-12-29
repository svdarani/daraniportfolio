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
      className="w-full pt-24 sm:pt-32 pb-16 sm:pb-24 bg-white text-[#141628] border-t border-[#E1E2E3]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <p className="text-[12px] uppercase tracking-[0.02em] leading-[1.2] text-[#6B6967] font-normal mb-3">
              CONTACT
            </p>
            <h2 className="text-[clamp(28px,1.5vw+22px,40px)] font-normal leading-[1.15] tracking-[-0.015em] text-[#141628] mb-5">
              Are You Ready To Start? <br />
              Let&apos;s Talk
            </h2>
            <p className="text-[clamp(16px,0.2vw+15.4px,17px)] text-[#4C4D61] leading-[1.6] tracking-[0.003em] max-w-md mb-7">
              Actively seeking opportunities to apply technical knowledge, gain industry experience, and contribute to innovative projects.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#141628] text-white hover:bg-[#2A2D45] text-sm font-medium transition-colors shadow-[0_10px_28px_rgba(20,22,40,0.16)]"
            >
              <span>Get Started</span>
              <FiArrowUpRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="bg-[#F6F7FA] rounded-[30px] p-7 sm:p-9 text-[#141628] border border-[#E1E2E3]">
              <h3 className="text-lg sm:text-xl font-medium text-center mb-6">
                Let&apos;s connect today
              </h3>

              <div className="space-y-3 mb-6">
                <a
                  href={`mailto:${socialsData.email}`}
                  className="block w-full px-5 py-3.5 rounded-full bg-white hover:bg-[#EBEDF2] border border-[#E1E2E3] text-sm text-[#141628] transition-colors text-center truncate"
                >
                  {socialsData.email}
                </a>
                <a
                  href={`tel:${socialsData.phone.replace(/\s+/g, "")}`}
                  className="block w-full px-5 py-3.5 rounded-full bg-white hover:bg-[#EBEDF2] border border-[#E1E2E3] text-sm text-[#141628] transition-colors text-center"
                >
                  {socialsData.phone}
                </a>
              </div>

              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#141628] hover:bg-[#2A2D45] text-white text-sm font-medium transition-colors"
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
