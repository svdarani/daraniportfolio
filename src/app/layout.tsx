import "./globals.css";
import { ReactNode } from "react";
import SmoothScroll from "../components/hooks/smoothscroll";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "../components/theme/ThemeProvider";
import { CustomCursor } from "../components/ui/CustomCursor";

export const metadata = {
  title: {
    default: "Darani Viswanathan | Graphic Designer & Front-end Developer",
    template: "%s | Darani Viswanathan",
  },
  description:
    "Third-year B.Tech student in Artificial Intelligence & Data Science with 20+ months of hands-on experience across graphic design, UI/UX design, web development, and branding.",
  keywords: [
    "Darani Viswanathan",
    "Graphic Designer",
    "Front-end Developer",
    "UI/UX Designer",
    "AI & Data Science",
    "Artza Designs",
    "Aakam Shine Incubation Centre",
    "React.js",
    "Node.js",
    "Figma",
  ],
  authors: [{ name: "Darani Viswanathan" }],
  creator: "Darani Viswanathan",
  publisher: "Darani Viswanathan",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://darani-portfolio.vercel.app"),
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/images/darani-avatar.png", sizes: "any" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png" },
      { url: "/images/darani-avatar.png" },
    ],
    shortcut: ["/images/darani-avatar.png"],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://darani-portfolio.vercel.app",
    siteName: "Darani Viswanathan Portfolio",
    title: "Darani Viswanathan | Graphic Designer & Front-end Developer",
    description:
      "Third-year B.Tech student in Artificial Intelligence & Data Science with 20+ months of hands-on experience across graphic design, UI/UX design, web development, and branding.",
    images: [
      {
        url: "/images/darani.png",
        width: 1200,
        height: 630,
        alt: "Darani Viswanathan | Graphic Designer & Front-end Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Darani Viswanathan | Graphic Designer & Front-end Developer",
    description:
      "Third-year B.Tech student in Artificial Intelligence & Data Science with 20+ months of hands-on experience across graphic design, UI/UX design, web development, and branding.",
    images: ["/images/darani.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Darani Viswanathan",
    jobTitle: "Graphic Designer | Front-end Developer | AI & Data Science Graduate (2028)",
    description:
      "Third-year B.Tech student in Artificial Intelligence & Data Science with 20+ months of hands-on experience across graphic design, UI/UX design, web development, and branding.",
    email: "svdarani21@gmail.com",
    telephone: "+91 7639 111 957",
    url: "https://darani-portfolio.vercel.app/",
    sameAs: [
      "https://in.linkedin.com/in/darani-viswanathan",
      "https://github.com/svdarani",
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Sri Shanmugha College of Engineering and Technology",
    },
    knowsAbout: [
      "Java",
      "Python",
      "HTML5",
      "CSS3",
      "React.js",
      "Node.js",
      "SQL",
      "Firebase",
      "Figma",
      "Canva",
      "Adobe Photoshop",
      "Affinity",
      "GitHub",
      "VS Code",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pallipalayam, Namakkal Dt",
      addressRegion: "Tamil Nadu",
      addressCountry: "India",
    },
  };

  return (
    <html
      lang="en"
      className="dark"
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/images/darani-avatar.png" type="image/png" sizes="any" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
        <link rel="shortcut icon" href="/images/darani-avatar.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@700;800;900&display=swap"
        />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=general-sans@200,300,400,500,600,700&display=swap"
        />
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('portfolio-theme');if(t==='light'){document.documentElement.classList.remove('dark');document.documentElement.classList.add('light');}else{document.documentElement.classList.add('dark');document.documentElement.classList.remove('light');}}catch(e){}})();`,
          }}
        />
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body className="font-sans bg-white text-black dark:bg-black dark:text-white antialiased selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black transition-colors duration-200">
        <ThemeProvider defaultTheme="dark">
          <CustomCursor />
          <SmoothScroll>{children}</SmoothScroll>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
