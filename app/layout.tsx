import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import BackToTop from "@/components/BackToTop";
import CursorBall from "@/components/CursorBall";
import Motion from "@/components/Motion";
import "./globals.css";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["700", "800"],
});

export const metadata: Metadata = {
  title: "Praise Afolabi | Frontend Engineer",
  description:
    "Frontend engineer in Nigeria with 1.5+ years of professional experience building accessible web and mobile products with Next.js, React, and TypeScript.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${barlow.variable} ${barlowCondensed.variable}`}
    >
      <body className="font-sans text-lg leading-relaxed antialiased">
        <a
          href="#main"
          className="sr-only z-50 bg-card px-5 py-3 font-bold text-ink focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        {children}
        <BackToTop />
        <CursorBall />
        <Motion />
      </body>
    </html>
  );
}
