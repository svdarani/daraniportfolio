"use client";

import React from "react";
import { NovaNavbar } from "@/components/layout/NovaNavbar";
import { NovaFooter } from "@/components/layout/NovaFooter";
import { AshhhSkillsShowcase } from "./components/AshhhSkillsShowcase";

const SkillsPage = () => {
  return (
    <div className="min-h-screen bg-white text-[#141628] flex flex-col selection:bg-[#141628] selection:text-white transition-colors duration-300">
      {/* SEO Content - Hidden but accessible to search engines */}
      <div className="sr-only">
        <h1>
          Technical Skills &amp; Design Competencies - Darani Viswanathan
        </h1>
        <p>
          Languages &amp; Frameworks: Java, Python, HTML5, CSS3, React.js, Node.js.
          Databases: SQL, Firebase.
          Tools &amp; Platforms: Figma, Canva, Adobe Photoshop, Affinity, GitHub, VS Code.
          Soft Skills: Creativity, Time Management, Problem-Solving, Communication, Adaptability, Team Collaboration.
        </p>
      </div>

      <NovaNavbar />

      <main className="flex-1">
        <AshhhSkillsShowcase />
      </main>

      <NovaFooter />
    </div>
  );
};

export default SkillsPage;
