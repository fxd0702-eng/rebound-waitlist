import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk, Instrument_Serif } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});
const body = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
});
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "REBØUND — Your next chapter starts here",
  description:
    "The dating app for people who are freshly single. Meet someone in the same chapter. Launching in Toronto — join the waitlist.",
  openGraph: {
    title: "REBØUND — Your next chapter starts here",
    description:
      "Dating apps match people. Rebound matches people in the same chapter. Freshly single? Join the waitlist.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#FF3B4E",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
