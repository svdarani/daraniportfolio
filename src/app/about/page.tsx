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
    <div className="min-h-screen bg-white text-neutral-900 dark:bg-black dark:text-white font-modernist selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black transition-colors">
      <NovaNavbar />

      <main className="pt-32 pb-24 max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Page Hero */}
        <div className="mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 dark:bg-white/10 border border-neutral-200 dark:border-white/10 text-[11px] uppercase tracking-[0.14em] font-modernist font-semibold text-neutral-800 dark:text-neutral-200 mb-5 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-black dark:bg-white shadow-[0_0_8px_rgba(255,255,255,0.4)] animate-pulse" />
            <span>ABOUT DARANI VISWANATHAN</span>
          </div>

          <h1 className="font-debata text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.035em] text-neutral-950 dark:text-white leading-[1.08] mb-6 max-w-4xl">
            {profileData.headline}
          </h1>

          <p className="font-modernist text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-3xl font-normal">
            {profileData.shortBio}
          </p>
        </div>

        {/* Summary & Portrait Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-28">
          <div className="lg:col-span-7 space-y-6">
            <div className="p-8 sm:p-10 rounded-3xl bg-neutral-50 dark:bg-[#121212] border border-neutral-200 dark:border-white/10 shadow-sm">
              <h2 className="font-debata text-2xl sm:text-3xl font-semibold text-neutral-950 dark:text-white mb-6 tracking-tight">
                Professional Summary
              </h2>

              <p className="font-modernist text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                {profileData.longBio}
              </p>

              <div className="mt-8 pt-8 border-t border-neutral-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-modernist text-neutral-900 dark:text-white font-medium">
                  <FiCompass className="w-4 h-4 text-black dark:text-white" />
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
            <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-[#121212] border border-neutral-200 dark:border-white/10 space-y-3 shadow-sm">
              <div className="text-[11px] font-modernist uppercase tracking-[0.14em] text-black dark:text-white font-semibold">
                Profile
              </div>
              <div className="text-sm font-modernist font-medium text-neutral-900 dark:text-white flex items-center gap-2">
                <FiCheckCircle className="text-black dark:text-white w-4 h-4 flex-shrink-0" />
                <span>Design Strategist &amp; Founder, Artza Designs</span>
              </div>
              <div className="text-sm font-modernist font-medium text-neutral-900 dark:text-white flex items-center gap-2">
                <FiCheckCircle className="text-black dark:text-white w-4 h-4 flex-shrink-0" />
                <span>20+ Months Hands-on Experience</span>
              </div>
              <div className="text-sm font-modernist font-medium text-neutral-900 dark:text-white flex items-center gap-2">
                <FiCheckCircle className="text-black dark:text-white w-4 h-4 flex-shrink-0" />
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
                className="p-8 rounded-3xl bg-neutral-50 dark:bg-[#121212] border border-neutral-200 dark:border-white/10 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div>
                    <span className="text-[11px] font-modernist uppercase tracking-wider text-black dark:text-white font-semibold block mb-1">
                      {edu.organization}
                    </span>
                    <h3 className="font-debata text-xl sm:text-2xl font-semibold text-neutral-950 dark:text-white tracking-tight">
                      {edu.role}
                    </h3>
                  </div>
                  <div className="text-xs font-modernist text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
                    {edu.period}
                  </div>
                </div>
                <p className="font-modernist text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
                  {edu.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="p-10 sm:p-14 rounded-3xl bg-neutral-100 dark:bg-[#121212] border border-neutral-200 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm">
          <div>
            <h2 className="font-debata text-2xl sm:text-4xl font-semibold text-neutral-950 dark:text-white mb-2 tracking-tight">
              Let&apos;s Connect
            </h2>
            <p className="font-modernist text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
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
