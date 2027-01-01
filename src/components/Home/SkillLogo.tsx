"use client";

import React from "react";
import Image from "next/image";
import { FaJava } from "react-icons/fa6";
import {
  SiAdobephotoshop,
  SiGithub,
  SiNodedotjs,
  SiReact,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

interface SkillLogoProps {
  name: string;
  className?: string;
  darkSurface?: boolean;
}

const PythonLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M15.885 2.1c-7.1 0-6.651 3.07-6.651 3.07v3.19h6.752v1H6.545S2 8.8 2 16.005s4.013 6.912 4.013 6.912H8.33v-3.361s-.13-4.013 3.9-4.013h6.762s3.772.06 3.772-3.652V5.8s.572-3.712-6.842-3.712l-.037.012Zm-3.732 2.137a1.214 1.214 0 1 1-1.183 1.244v-.02a1.214 1.214 0 0 1 1.183-1.224Z"
      fill="#4B8BBE"
    />
    <path
      d="M16.085 29.91c7.1 0 6.651-3.08 6.651-3.08v-3.18h-6.751v-1h9.47S30 23.158 30 15.995s-4.013-6.912-4.013-6.912H23.64V12.4s.13 4.013-3.9 4.013h-6.765S9.2 16.356 9.2 20.068V26.2s-.572 3.712 6.842 3.712h.043Zm3.732-2.147A1.214 1.214 0 1 1 21 26.519v.03a1.214 1.214 0 0 1-1.214 1.214h.031Z"
      fill="#FFE052"
    />
  </svg>
);

const Html5Logo: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <polygon points="5.902 27.201 3.655 2 28.345 2 26.095 27.197 15.985 30 5.902 27.201" fill="#E44F26" />
    <polygon points="16 27.858 24.17 25.593 26.092 4.061 16 4.061 16 27.858" fill="#F1662A" />
    <polygon points="16 13.407 11.91 13.407 11.628 10.242 16 10.242 16 7.151 8.25 7.151 9.083 16.498 16 16.498 16 13.407" fill="#EBEBEB" />
    <polygon points="16 21.434 12.544 20.509 12.324 18.044 9.221 18.044 9.654 22.896 15.986 24.654 16 24.65 16 21.434" fill="#EBEBEB" />
    <polygon points="15.989 13.407 15.989 16.498 19.795 16.498 19.437 20.507 15.989 21.437 15.989 24.653 22.326 22.896 23.174 13.407 15.989 13.407" fill="#FFFFFF" />
    <polygon points="15.989 7.151 15.989 10.242 23.455 10.242 23.732 7.151 15.989 7.151" fill="#FFFFFF" />
  </svg>
);

const Css3Logo: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <polygon points="5.902 27.201 3.656 2 28.344 2 26.095 27.197 15.985 30 5.902 27.201" fill="#1572B6" />
    <polygon points="16 27.858 24.17 25.593 26.092 4.061 16 4.061 16 27.858" fill="#33A9DC" />
    <polygon points="16 13.191 20.09 13.191 20.372 10.026 16 10.026 16 6.935 23.75 6.935 22.917 16.282 16 16.282 16 13.191" fill="#FFFFFF" />
    <polygon points="16.019 21.218 12.563 20.292 12.343 17.827 9.24 17.827 9.673 22.68 16.004 24.438 16.019 24.434 16.019 21.218" fill="#EBEBEB" />
    <polygon points="19.827 16.151 19.455 20.29 16.008 21.22 16.008 24.436 22.344 22.68 22.928 16.151 19.827 16.151" fill="#FFFFFF" />
    <polygon points="16.011 6.935 16.011 10.026 8.545 10.026 8.268 6.935 16.011 6.935" fill="#EBEBEB" />
    <polygon points="16 13.191 16 16.282 12.601 16.282 12.325 13.191 16 13.191" fill="#EBEBEB" />
  </svg>
);

const SqlLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M5 19.5v4.2C5 26.1 9.9 28 16 28s11-1.9 11-4.3v-4.2C27 21.9 22.1 23.8 16 23.8S5 21.9 5 19.5Z"
      fill="#005B73"
    />
    <path
      d="M5 13.2v4.3c0 2.4 4.9 4.3 11 4.3s11-1.9 11-4.3v-4.3c0 2.4-4.9 4.3-11 4.3s-11-1.9-11-4.3Z"
      fill="#00758F"
    />
    <path
      d="M5 8.3v2.9c0 2.4 4.9 4.3 11 4.3s11-1.9 11-4.3V8.3c0 2.4-4.9 4.3-11 4.3S5 10.7 5 8.3Z"
      fill="#2C96B8"
    />
    <ellipse cx="16" cy="8.3" rx="11" ry="4.3" fill="#52B6D6" />
  </svg>
);

const FigmaLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 7.678 7.68"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M2.56 7.68A1.28 1.28 0 0 0 3.84 6.4V5.12H2.56a1.28 1.28 0 0 0 0 2.56z" fill="#0ACF83" />
    <path d="M1.28 3.84a1.28 1.28 0 0 1 1.28-1.28h1.28v2.56H2.56a1.28 1.28 0 0 1-1.28-1.28z" fill="#A259FF" />
    <path d="M1.28 1.28A1.28 1.28 0 0 1 2.559 0h1.28v2.56H2.56a1.28 1.28 0 0 1-1.28-1.28z" fill="#F24E1E" />
    <path d="M3.84 0h1.28a1.28 1.28 0 0 1 0 2.56H3.84z" fill="#FF7262" />
    <path d="M6.4 3.84a1.28 1.28 0 0 1-2.56 0 1.28 1.28 0 0 1 2.56 0z" fill="#1ABCFE" />
  </svg>
);

const PhotoshopLogo: React.FC<{ className?: string }> = ({ className }) => (
  <span
    className={`inline-flex items-center justify-center rounded-[3px] bg-[#31A8FF] overflow-hidden ${className ?? ""}`}
    aria-hidden="true"
  >
    <SiAdobephotoshop className="w-full h-full text-[#001E36] scale-[1.06]" />
  </span>
);

const CapCutLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="32" height="32" rx="7" fill="#000000" />
    <path
      d="M7 10.6L14.8 14.8L25 9.3V12.3L17.4 16.3L25 20.3V23.3L14.8 17.8L7 22V19L12.3 16.3L7 13.6V10.6Z"
      fill="#FFFFFF"
    />
  </svg>
);

const LOGO_MAP: Record<
  string,
  (props: { className?: string; darkSurface?: boolean }) => React.ReactNode
> = {
  Java: ({ className }) => (
    <FaJava className={`${className ?? ""} text-[#F89820]`} aria-hidden="true" />
  ),
  Python: ({ className }) => <PythonLogo className={className} />,
  HTML5: ({ className }) => <Html5Logo className={className} />,
  CSS3: ({ className }) => <Css3Logo className={className} />,
  "React.js": ({ className }) => (
    <SiReact className={`${className ?? ""} text-[#61DAFB]`} aria-hidden="true" />
  ),
  "Node.js": ({ className }) => (
    <SiNodedotjs className={`${className ?? ""} text-[#83CD29]`} aria-hidden="true" />
  ),
  SQL: ({ className }) => <SqlLogo className={className} />,
  Firebase: ({ className }) => (
    <Image
      src="/images/skills/firebase.png"
      alt="Firebase"
      width={64}
      height={64}
      className={`${className ?? ""} object-contain`}
    />
  ),
  Figma: ({ className }) => <FigmaLogo className={className} />,
  Canva: ({ className }) => (
    <Image
      src="/images/skills/canva.png"
      alt="Canva"
      width={64}
      height={64}
      className={`${className ?? ""} object-contain rounded-full`}
    />
  ),
  "Adobe Photoshop": ({ className }) => <PhotoshopLogo className={className} />,
  Affinity: ({ className }) => (
    <span
      className={`inline-flex items-center justify-center rounded-[22%] overflow-hidden ${className ?? ""}`}
      aria-hidden="true"
    >
      <Image
        src="/images/skills/affinity.png"
        alt="Affinity"
        width={64}
        height={64}
        className="w-full h-full object-cover"
      />
    </span>
  ),
  GitHub: ({ className, darkSurface }) => (
    <SiGithub
      className={`${className ?? ""} ${darkSurface ? "text-white" : "text-[#181717]"}`}
      aria-hidden="true"
    />
  ),
  "VS Code": ({ className }) => (
    <VscVscode className={`${className ?? ""} text-[#007ACC]`} aria-hidden="true" />
  ),
  CapCut: ({ className }) => <CapCutLogo className={className} />,
};

export function hasSkillLogo(name: string): boolean {
  return name in LOGO_MAP;
}

export const SkillLogo: React.FC<SkillLogoProps> = ({
  name,
  className = "w-3.5 h-3.5",
  darkSurface = false,
}) => {
  const renderer = LOGO_MAP[name];
  if (!renderer) return null;
  return <>{renderer({ className, darkSurface })}</>;
};
