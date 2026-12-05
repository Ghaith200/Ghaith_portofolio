import type { Metadata } from "next";
import { Orbitron, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { LanguageProvider } from "./LanguageContext";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import SkipLink from "./components/SkipLink";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-display",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Abdullah Ghaith | Software Engineer & Digital Universe",
  description:
    "Abdullah Ghaith is a software engineer building powerful applications, intelligent digital products, and immersive cyberworld user experiences.",
  keywords: [
    "Abdullah Ghaith",
    "Software Engineer",
    "Mobile Developer",
    "Frontend Engineer",
    "UI/UX Designer",
    "React",
    "Next.js",
    "Flutter",
  ],
  openGraph: {
    title: "Abdullah Ghaith | Software Engineer",
    description:
      "I engineer the future — mobile applications, web engineering, and immersive digital experiences.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdullah Ghaith | Software Engineer",
    description:
      "I engineer the future — mobile applications, web engineering, and immersive digital experiences.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <LanguageProvider>
          <MotionConfig reducedMotion="user">
            <SkipLink />
            <SiteHeader />
            {children}
            <SiteFooter />
          </MotionConfig>
        </LanguageProvider>
      </body>
    </html>
  );
}
