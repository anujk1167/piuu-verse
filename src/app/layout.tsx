import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import Cursor from "@/components/Cursor";
import { profile } from "@/data/profile";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const grotesk = Space_Grotesk({ variable: "--font-grotesk", subsets: ["latin"], weight: ["400", "500", "600"] });
const mono = JetBrains_Mono({ variable: "--font-mono-jb", subsets: ["latin"] });

const description = `${profile.name}, ${profile.title} in ${profile.location}. ${profile.tagline}. 3+ years at Jio Platforms and UIDAI–Aadhaar.`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: `${profile.name} · ${profile.title}`,
  description,
  keywords: ["Android developer", "Kotlin", "Jetpack Compose", "Flutter developer", "mobile app security", "Bengaluru", "freelance Android developer", profile.name],
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} · ${profile.title}`,
    description,
    url: profile.siteUrl,
    siteName: profile.name,
    type: "profile",
  },
  twitter: { card: "summary_large_image", title: `${profile.name} · ${profile.title}`, description },
};

export const viewport: Viewport = { themeColor: "#0b0c0b" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
    alumniOf: "National Institute of Technology Patna",
    sameAs: [profile.linkedin, profile.github].filter(Boolean),
  };
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${grotesk.variable} ${mono.variable} antialiased`}>
      <body className="min-h-screen font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <Cursor />
      </body>
    </html>
  );
}
