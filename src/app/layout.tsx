import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";

/** Body copy, navigation and buttons. */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

/** Display headings: condensed, industrial, confident. */
const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "CS Septic & Services | Septic Repair & Installation in South Carolina",
  description:
    "CS Septic & Services provides septic repair, new septic systems, drain fields, aerobic systems, pumps, lift stations, risers and lids across South Carolina.",
  // NOT FOR LAUNCH: keeps the trial site out of search engines (see also the
  // X-Robots-Tag header in next.config.ts). Remove both when going live.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${barlow.variable} antialiased`}>
      <body className="font-sans">
        <a
          href="#main"
          className="absolute -top-16 left-4 z-[100] rounded-button bg-accent px-4 py-2.5 font-semibold text-white transition-[top] focus:top-4"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
