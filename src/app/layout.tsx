import type { Metadata } from "next";
import { Anybody, Hanken_Grotesk } from "next/font/google";
import { PaletteSwitcher } from "@/components/PaletteSwitcher";
import { palette } from "@/lib/brand";
import "./globals.css";

const display = Anybody({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth"],
});

const text = Hanken_Grotesk({
  variable: "--font-text",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Thaweesha Senanayake | React and Next.js dashboards",
  description:
    "Senior software engineer building and rescuing dashboards in React, Next.js and TypeScript.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-palette={palette} className={`${display.variable} ${text.variable}`}>
      <body>
        {children}
        {process.env.NODE_ENV === "development" && <PaletteSwitcher />}
      </body>
    </html>
  );
}
