import type { Metadata } from "next";
import { Anybody, Hanken_Grotesk } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const anybody = Anybody({ variable: "--font-anybody", subsets: ["latin"], axes: ["wdth"] });
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${siteConfig.name} | ${siteConfig.role}`,
  description: siteConfig.description,
  authors: [{ name: siteConfig.name, url: siteConfig.links.github }],
  openGraph: {
    type: "website",
    title: `${siteConfig.name} | ${siteConfig.role}`,
    description: siteConfig.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anybody.variable} ${hanken.variable}`}>
      <body>{children}</body>
    </html>
  );
}
