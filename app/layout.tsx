import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

const plex = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin", "latin-ext"],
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
    default: "Dana Sobh, full-stack software engineer",
    template: "%s | Dana Sobh",
  },
  description:
    "I build AI search and scoring that works in Arabic and English, using .NET and Next.js. Based in Lebanon, working remotely.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${plex.variable} ${plexArabic.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
