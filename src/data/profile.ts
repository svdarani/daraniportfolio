export interface Profile {
  name: string;
  alternateName: string;
  tamilName: string;
  headline: string;
  supportingRoles: string[];
  positioning: string;
  shortBio: string;
  longBio: string;
  education: {
    degree: string;
    field: string;
    institution: string;
    campus: string;
    location: string;
    currentYear: string;
    period: string;
    cgpa: string;
  };
}

export const profileData: Profile = {
  name: "Darani Viswanathan",
  alternateName: "DARANI VISWANATHAN",
  tamilName: "Darani Viswanathan",
  headline: "Graphic Designer | Front-end Developer | AI & Data Science Graduate (2028)",
  supportingRoles: [
    "Graphic Designer",
    "Front-end Developer",
    "AI & Data Science Graduate (2028)",
  ],
  positioning: "Graphic Designer · Front-end Developer · AI & Data Science (2028)",
  shortBio:
    "Third-year B.Tech student in Artificial Intelligence & Data Science with 20+ months of hands-on experience across graphic design, UI/UX design, web development, and branding.",
  longBio:
    "Third-year B.Tech student in Artificial Intelligence & Data Science with 20+ months of hands-on experience across graphic design, UI/UX design, web development, and branding. Skilled in creating responsive websites, designing user-friendly interfaces, and developing creative digital solutions using modern design and development tools. Experienced in working on real-world projects, collaborating with teams, and managing multiple tasks effectively. A quick learner and motivated individual with strong problem-solving, communication, and creative thinking skills. Actively seeking opportunities to apply technical knowledge, gain industry experience, and contribute to innovative projects.",
  education: {
    degree: "B.Tech.",
    field: "Artificial Intelligence and Data Science",
    institution: "Sri Shanmugha College of Engineering and Technology",
    campus: "Sri Shanmugha College of Engineering and Technology",
    location: "Pallipalayam, Namakkal Dt, TamilNadu.",
    currentYear: "3rd Year",
    period: "2024 – 2028 (Expected)",
    cgpa: "7.9",
  },
};
