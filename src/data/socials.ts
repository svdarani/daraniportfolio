export interface SocialLink {
  platform: string;
  url: string;
  username: string;
  description?: string;
  ariaLabel: string;
}

export const socialsData: {
  email: string;
  phone: string;
  location: string;
  portfolioUrl: string;
  githubUsername: string;
  links: SocialLink[];
} = {
  email: "svdarani21@gmail.com",
  phone: "+91 7639 111 957",
  location: "Pallipalayam, Namakkal Dt, TamilNadu.",
  portfolioUrl: "https://darani-portfolio.vercel.app/",
  githubUsername: "svdarani",
  links: [
    {
      platform: "GitHub",
      url: "https://github.com/svdarani",
      username: "svdarani",
      description: "GitHub profile of Darani Viswanathan.",
      ariaLabel: "Visit Darani Viswanathan's GitHub profile",
    },
    {
      platform: "LinkedIn",
      url: "https://in.linkedin.com/in/darani-viswanathan",
      username: "darani-viswanathan",
      description: "LinkedIn profile of Darani Viswanathan.",
      ariaLabel: "Visit Darani Viswanathan's LinkedIn profile",
    },
  ],
};
