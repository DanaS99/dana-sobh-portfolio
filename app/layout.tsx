import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

const plex = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin", "latin-ext"],
});

// Small labels and dates.
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

// Arabic is only used in small labels, so it isn't preloaded.
const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "Dana Sobh, full-stack and AI developer",
    template: "%s | Dana Sobh",
  },
  description:
    "Full-stack developer building AI-powered products, from the database to the interface, with .NET and Next.js. Based in Lebanon, working remotely.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${plex.variable} ${plexMono.variable} ${plexArabic.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
