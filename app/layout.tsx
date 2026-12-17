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
  title: "Abdullah Ibrahim Ghaith | Flutter Developer & Software Engineer",
  description:
    "Abdullah Ibrahim Ghaith is a Flutter Developer and Software Engineering graduate building cross-platform mobile applications (Android & iOS), Firebase & REST API backends, and modern web platforms.",
  keywords: [
    "Abdullah Ibrahim Ghaith",
    "Abdullah Ghaith",
    "Flutter Developer",
    "Dart",
    "Software Engineer",
    "Mobile Applications",
    "Firebase",
    "REST APIs",
    "React",
    "Next.js",
  ],
  openGraph: {
    title: "Abdullah Ibrahim Ghaith | Flutter Developer & Software Engineer",
    description:
      "Flutter Developer & Software Engineer — cross-platform mobile apps, Firebase, REST APIs, and web engineering.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdullah Ibrahim Ghaith | Flutter Developer & Software Engineer",
    description:
      "Flutter Developer & Software Engineer — cross-platform mobile apps, Firebase, REST APIs, and web engineering.",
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
