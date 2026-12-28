import React from "react";
import { Metadata } from "next";
import fs from "fs";
import path from "path";
import { NovaNavbar } from "@/components/layout/NovaNavbar";
import { NovaFooter } from "@/components/layout/NovaFooter";
import {
  FiCheckCircle,
  FiDownload,
  FiGithub,
  FiGlobe,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";

export const metadata: Metadata = {
  title: "Resume & CV | Darani Viswanathan",
  description:
    "Resume of Darani Viswanathan — Graphic Designer, Front-end Developer, and AI & Data Science Graduate (2028) covering experience, projects, skills, education, and certifications.",
};

const resumeData = {
  name: "DARANI VISWANATHAN",
  headline: "Graphic Designer | Front-end Developer | AI & Data Science Graduate (2028)",
  phone: "+91 7639 111 957",
  phoneHref: "tel:+917639111957",
  email: "svdarani21@gmail.com",
  location: "Pallipalayam, Namakkal Dt, TamilNadu.",
  portfolio: "https://darani-portfolio.vercel.app/",
  linkedin: "https://in.linkedin.com/in/darani-viswanathan",
  github: "https://github.com/svdarani",
  summary:
    "Third-year B.Tech student in Artificial Intelligence & Data Science with 20+ months of hands-on experience across graphic design, UI/UX design, web development, and branding. Skilled in creating responsive websites, designing user-friendly interfaces, and developing creative digital solutions using modern design and development tools. Experienced in working on real-world projects, collaborating with teams, and managing multiple tasks effectively. A quick learner and motivated individual with strong problem-solving, communication, and creative thinking skills. Actively seeking opportunities to apply technical knowledge, gain industry experience, and contribute to innovative projects.",
  experience: [
    {
      role: "UI/UX & Branding Intern",
      organization: "Aakam Shine Incubation Centre",
      period: "Nov 2025 – Jan 2026",
      highlights: [
        "Designed 20+ UI screens and digital assets, including website layouts, landing pages, registration forms, and dashboard interfaces.",
        "Created 100+ promotional designs and branding materials for startup events, incubation programs, and digital marketing campaigns.",
      ],
    },
    {
      role: "Venture Branding & Design Intern",
      organization: "Aakam360 Venture Studio",
      period: "Sep 2025 – Oct 2025",
      highlights: [
        "Created 30+ branding and marketing creatives for startup initiatives, venture programs, and promotional campaigns.",
        "Contributed to event branding, social media promotions, and visual communication materials for entrepreneurship-focused activities.",
      ],
    },
    {
      role: "Graphic Designer Intern",
      organization: "StartNet Ventures Pvt. Ltd.",
      period: "Jan 2025 – Apr 2025",
      highlights: [
        "Designed 50+ creative assets, including promotional posters, social media graphics, and marketing materials for digital campaigns.",
        "Worked on brand identity, visual communication, and creative content development to improve audience engagement and maintain brand consistency.",
      ],
    },
    {
      role: "Design Strategist & Founder",
      organization: "Artza Designs",
      period: "Apr 2025 – Present",
      highlights: [
        "Led creative strategy, developed brand identities, and delivered 100+ promotional designs for client projects and digital campaigns.",
        "Managed UI/UX design, website development, social media strategies, and creative team coordination across multiple projects.",
      ],
    },
  ],
  projects: [
    {
      title: "SaaS.Connect 2025",
      category: "Event Branding & Graphic Design",
      highlights: [
        "Designed event branding materials, promotional posters, social media creatives, and marketing assets to support event promotions and audience engagement.",
        "Contributed to visual communication and creative design activities, maintaining consistent branding across event-related materials.",
      ],
    },
    {
      title: "The NEXT Startup Summit 2026",
      category: "Event Branding & Creative Design",
      highlights: [
        "Contributed to website design and content presentation, helping create an engaging and user-friendly digital experience for the startup summit.",
        "Worked on sponsorship-related creative materials, event promotions, and visual content to maintain a consistent event identity.",
      ],
    },
  ],
  skills: [
    {
      group: "Languages & Frameworks",
      items: ["Java", "Python", "HTML5", "CSS3", "React.js", "Node.js"],
    },
    {
      group: "Databases",
      items: ["SQL", "Firebase"],
    },
    {
      group: "Tools & Platforms",
      items: ["Figma", "Canva", "Adobe Photoshop", "Affinity", "GitHub", "VS Code"],
    },
    {
      group: "Soft Skills",
      items: [
        "Creativity",
        "Time Management",
        "Problem-Solving",
        "Communication",
        "Adaptability",
        "Team Collaboration",
      ],
    },
  ],
  education: [
    {
      institution: "Sri Shanmugha College of Engineering and Technology",
      program: "B.Tech., Artificial Intelligence and Data Science",
      detail: "CGPA: 7.9",
      period: "2024 – 2028 (Expected)",
    },
    {
      institution: "SPB Matriculation Higher Secondary School",
      program: "Higher Secondary Education",
      detail: "Percentage: 68%",
      period: "2024",
    },
    {
      institution: "SPB Matriculation Higher Secondary School",
      program: "Secondary Education",
      detail: "Percentage: 74.4%",
      period: "2022",
    },
  ],
  certifications: [
    {
      title: "The Joy of Computing Using Python",
      issuer: "NPTEL",
      date: "October 2025",
    },
  ],
};

export default function ResumePage() {
  const resumePdfPath = path.join(process.cwd(), "public", "resume.pdf");
  const hasPdfFile = fs.existsSync(resumePdfPath);

  return (
    <div className="min-h-screen cobalt-atmosphere text-white selection:bg-[#2845EC] selection:text-white transition-colors">
      <div className="print:hidden">
        <NovaNavbar />
      </div>

      <main className="pt-32 pb-24 max-w-4xl mx-auto px-5 sm:px-8 print:pt-6 print:pb-6 print:max-w-none print:px-4">
        {/* Top Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 mb-8 border-b border-white/20 gap-4 print:hidden">
          <div>
            <div className="text-[11px] text-[#B8C8EB] uppercase tracking-wider mb-1 font-medium">
              Curriculum Vitae
            </div>
            <h1 className="text-2xl sm:text-3xl font-medium text-white">
              Darani Viswanathan
            </h1>
          </div>

          <div>
            {hasPdfFile ? (
              <a
                href="/resume.pdf"
                download="Darani_Viswanathan_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#070B1E] hover:bg-[#DCE4F5] text-xs font-medium shadow-sm transition-colors"
              >
                <FiDownload className="w-4 h-4" />
                <span>Download PDF</span>
              </a>
            ) : (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/25 text-xs text-white/90">
                <span>PDF Download Pending File Upload</span>
              </div>
            )}
          </div>
        </div>

        {/* CV Card Sheet (Crisp White Reference Sheet) */}
        <div className="p-6 sm:p-12 rounded-[32px] bg-white text-[#070B1E] border border-white shadow-[0_28px_72px_rgba(5,11,46,0.35)] space-y-10 print:p-6 print:bg-white print:border-none print:shadow-none">
          {/* Header */}
          <div className="pb-8 border-b border-[#E3E8F4]">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#070B1E] mb-2">
              {resumeData.name}
            </h2>
            <div className="text-sm sm:text-base text-[#0F2BD8] font-medium mb-5">
              {resumeData.headline}
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2.5 text-xs text-[#45506C]">
              <a
                href={resumeData.phoneHref}
                className="flex items-center gap-1.5 hover:text-[#0F2BD8] transition-colors"
              >
                <FiPhone className="w-3.5 h-3.5 text-[#0F2BD8] flex-shrink-0" />
                <span>{resumeData.phone}</span>
              </a>
              <a
                href={`mailto:${resumeData.email}`}
                className="flex items-center gap-1.5 hover:text-[#0F2BD8] transition-colors"
              >
                <FiMail className="w-3.5 h-3.5 text-[#0F2BD8] flex-shrink-0" />
                <span>{resumeData.email}</span>
              </a>
              <span className="flex items-center gap-1.5">
                <FiMapPin className="w-3.5 h-3.5 text-[#0F2BD8] flex-shrink-0" />
                <span>{resumeData.location}</span>
              </span>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2.5 text-xs text-[#45506C] mt-3">
              <a
                href={resumeData.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-[#0F2BD8] transition-colors"
              >
                <FiGlobe className="w-3.5 h-3.5 text-[#0F2BD8] flex-shrink-0" />
                <span>darani-portfolio.vercel.app</span>
              </a>
              <a
                href={resumeData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-[#0F2BD8] transition-colors"
              >
                <FiLinkedin className="w-3.5 h-3.5 text-[#0F2BD8] flex-shrink-0" />
                <span>LinkedIn</span>
              </a>
              <a
                href={resumeData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-[#0F2BD8] transition-colors"
              >
                <FiGithub className="w-3.5 h-3.5 text-[#0F2BD8] flex-shrink-0" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <section>
            <h3 className="text-[11px] uppercase tracking-[0.16em] text-[#0F2BD8] font-medium mb-3">
              Professional Summary
            </h3>
            <p className="text-sm sm:text-base text-[#45506C] leading-relaxed">
              {resumeData.summary}
            </p>
          </section>

          {/* Professional Experience */}
          <section>
            <h3 className="text-[11px] uppercase tracking-[0.16em] text-[#0F2BD8] font-medium mb-4">
              Professional Experience
            </h3>
            <div className="space-y-4">
              {resumeData.experience.map((item) => (
                <div
                  key={`${item.role}-${item.organization}`}
                  className="p-5 rounded-2xl bg-[#F4F6FB] border border-[#DCE3F2]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                    <div className="font-semibold text-[#070B1E] text-base">
                      {item.role}
                    </div>
                    <div className="text-xs text-[#5D6884] whitespace-nowrap">
                      {item.period}
                    </div>
                  </div>
                  <div className="text-sm text-[#0F2BD8] font-medium mb-3">
                    {item.organization}
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#45506C] leading-relaxed">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <FiCheckCircle className="w-3.5 h-3.5 text-[#0F2BD8] mt-1 flex-shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section>
            <h3 className="text-[11px] uppercase tracking-[0.16em] text-[#0F2BD8] font-medium mb-4">
              Projects
            </h3>
            <div className="space-y-4">
              {resumeData.projects.map((project) => (
                <div
                  key={project.title}
                  className="p-5 rounded-2xl bg-[#F4F6FB] border border-[#DCE3F2]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
                    <div className="font-semibold text-[#070B1E] text-base">
                      {project.title}
                    </div>
                    <div className="text-xs text-[#5D6884]">
                      {project.category}
                    </div>
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#45506C] leading-relaxed">
                    {project.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <FiCheckCircle className="w-3.5 h-3.5 text-[#0F2BD8] mt-1 flex-shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section>
            <h3 className="text-[11px] uppercase tracking-[0.16em] text-[#0F2BD8] font-medium mb-4">
              Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {resumeData.skills.map((skillGroup) => (
                <div
                  key={skillGroup.group}
                  className="p-5 rounded-2xl bg-[#F4F6FB] border border-[#DCE3F2]"
                >
                  <div className="font-semibold text-[#070B1E] text-sm mb-3">
                    {skillGroup.group}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-full text-xs bg-white text-[#070B1E] border border-[#DCE3F2]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section>
            <h3 className="text-[11px] uppercase tracking-[0.16em] text-[#0F2BD8] font-medium mb-4">
              Education
            </h3>
            <div className="space-y-4">
              {resumeData.education.map((edu) => (
                <div
                  key={`${edu.program}-${edu.period}`}
                  className="p-5 rounded-2xl bg-[#F4F6FB] border border-[#DCE3F2]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                    <div className="font-semibold text-[#070B1E] text-base">
                      {edu.institution}
                    </div>
                    <div className="text-xs text-[#5D6884] whitespace-nowrap">
                      {edu.period}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#45506C]">
                    <span className="font-medium text-[#070B1E]">
                      {edu.program}
                    </span>
                    <span className="text-[#C7D4EF]">|</span>
                    <span>{edu.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section>
            <h3 className="text-[11px] uppercase tracking-[0.16em] text-[#0F2BD8] font-medium mb-4">
              Certifications
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {resumeData.certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="p-5 rounded-2xl bg-[#F4F6FB] border border-[#DCE3F2] flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                >
                  <div>
                    <div className="font-semibold text-[#070B1E] text-sm sm:text-base">
                      {cert.title}
                    </div>
                    <div className="text-xs sm:text-sm text-[#5D6884]">
                      {cert.issuer}
                    </div>
                  </div>
                  <div className="text-xs text-[#5D6884] whitespace-nowrap">
                    {cert.date}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <div className="print:hidden">
        <NovaFooter />
      </div>
    </div>
  );
}
