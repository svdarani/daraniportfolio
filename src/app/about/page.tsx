import React from "react";
import { Metadata } from "next";
import Image from "next/image";
import { NovaNavbar } from "@/components/layout/NovaNavbar";
import { NovaFooter } from "@/components/layout/NovaFooter";
import { NovaSectionHeader } from "@/components/ui/NovaSectionHeader";
import { NovaButton } from "@/components/ui/NovaButton";
import { profileData } from "@/data/profile";
import { experiencesData } from "@/data/experience";
import { socialsData } from "@/data/socials";
import { FiCheckCircle, FiCompass } from "react-icons/fi";

export const metadata: Metadata = {
  title: "About | Darani Viswanathan",
  description: profileData.shortBio,
};

export default function AboutPage() {
  const educationItems = experiencesData.filter((e) => e.type === "Education");

  return (
    <div className="min-h-screen cobalt-atmosphere text-white selection:bg-[#2845EC] selection:text-white transition-colors">
      <NovaNavbar />

      <main className="pt-32 pb-24 max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Page Hero */}
        <div className="mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/25 text-[11px] uppercase tracking-[0.14em] font-medium text-white mb-5 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B8C8EB] animate-pulse" />
            <span>ABOUT DARANI VISWANATHAN</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-medium tracking-[-0.03em] text-white leading-[1.08] mb-6 max-w-4xl">
            {profileData.headline}
          </h1>

          <p className="text-lg sm:text-xl text-[#DCE4F5] leading-relaxed max-w-3xl font-normal">
            {profileData.shortBio}
          </p>
        </div>

        {/* Summary & Portrait Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-28">
          <div className="lg:col-span-7 space-y-6">
            <div className="p-8 sm:p-10 rounded-[30px] bg-white text-[#070B1E] border border-white shadow-[0_24px_60px_rgba(5,11,46,0.3)]">
              <h2 className="text-2xl sm:text-3xl font-medium text-[#070B1E] mb-6 tracking-tight">
                Professional Summary
              </h2>

              <p className="text-base sm:text-lg text-[#45506C] leading-relaxed font-normal">
                {profileData.longBio}
              </p>

              <div className="mt-8 pt-8 border-t border-[#E3E8F4] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-[#070B1E] font-medium">
                  <FiCompass className="w-4 h-4 text-[#0F2BD8]" />
                  <span>{socialsData.location}</span>
                </div>

                <NovaButton href="/contact" variant="primary" size="md">
                  Let&apos;s Connect
                </NovaButton>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div
              data-cursor="IMAGE"
              className="relative aspect-[3/4] w-full max-w-[400px] mx-auto rounded-3xl overflow-hidden bg-neutral-100 dark:bg-[#121212] border border-neutral-200 dark:border-white/10 shadow-md group hover:border-black/40 dark:hover:border-white/40 transition-all duration-300"
            >
              <Image
                src="/images/darani.png"
                alt="Darani Viswanathan portrait"
                fill
                priority
                className="object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                sizes="400px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-75" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="p-4 rounded-2xl bg-white/90 dark:bg-black/85 backdrop-blur-md border border-neutral-200 dark:border-white/10 text-center shadow-sm">
                  <div className="font-debata text-sm font-semibold text-neutral-950 dark:text-white">
                    {profileData.name}
                  </div>
                  <div className="text-[11px] font-modernist text-neutral-500 dark:text-neutral-400">
                    Graphic Designer | Front-end Developer
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Facts Card (strictly from doc) */}
            <div className="p-6 rounded-[24px] bg-[#7F9AD1]/80 backdrop-blur-md border border-white/25 space-y-3 shadow-sm text-white">
              <div className="text-[11px] uppercase tracking-[0.14em] text-white/85 font-medium">
                Profile
              </div>
              <div className="text-sm font-medium text-white flex items-center gap-2">
                <FiCheckCircle className="text-white w-4 h-4 flex-shrink-0" />
                <span>Design Strategist &amp; Founder, Artza Designs</span>
              </div>
              <div className="text-sm font-medium text-white flex items-center gap-2">
                <FiCheckCircle className="text-white w-4 h-4 flex-shrink-0" />
                <span>20+ Months Hands-on Experience</span>
              </div>
              <div className="text-sm font-medium text-white flex items-center gap-2">
                <FiCheckCircle className="text-white w-4 h-4 flex-shrink-0" />
                <span>B.Tech., AI &amp; Data Science · CGPA: {profileData.education.cgpa}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Education Section (all 3 entries from doc) */}
        <section className="mb-28">
          <NovaSectionHeader
            eyebrow="EDUCATION"
            titleStart="Academic"
            titleHighlight="Background"
            description="Education details."
          />

          <div className="space-y-4 max-w-3xl">
            {educationItems.map((edu) => (
              <div
                key={edu.id}
                className="p-8 rounded-[28px] bg-white text-[#070B1E] border border-white shadow-[0_18px_44px_rgba(5,11,46,0.25)]"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#0F2BD8] font-medium block mb-1">
                      {edu.organization}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-medium text-[#070B1E] tracking-tight">
                      {edu.role}
                    </h3>
                  </div>
                  <div className="text-xs text-[#5D6884] whitespace-nowrap">
                    {edu.period}
                  </div>
                </div>
                <p className="text-sm sm:text-base text-[#45506C]">
                  {edu.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="p-10 sm:p-14 rounded-[30px] bg-white text-[#070B1E] border border-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-[0_24px_60px_rgba(5,11,46,0.22)]">
          <div>
            <h2 className="text-2xl sm:text-4xl font-medium text-[#070B1E] mb-2 tracking-tight">
              Let&apos;s Connect
            </h2>
            <p className="text-sm sm:text-base text-[#5D6884]">
              {socialsData.email} · {socialsData.phone}
            </p>
          </div>
          <NovaButton href="/contact" variant="primary" size="lg">
            Contact
          </NovaButton>
        </section>
      </main>

      <NovaFooter />
    </div>
  );
}
