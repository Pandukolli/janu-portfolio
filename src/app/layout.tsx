import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700"],
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jhansi Rani Gudivada | Python Developer & Backend Engineer",
  description: "Portfolio of Jhansi Rani Gudivada, a results-oriented Python Developer with expertise in Backend Engineering, Automation, and QA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${display.variable} ${sans.variable} ${mono.variable} font-sans bg-background text-foreground antialiased selection:bg-primary/30 selection:text-primary`}
      >
        {children}
      </body>
    </html>
  );
}

