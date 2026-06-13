import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Boux Avenue UK SEO Strategy | Organic Growth Roadmap",
  description: "Strategic SEO roadmap for Boux Avenue UK. Actionable insights on technical SEO, category expansion, and localised demand capture in the UK lingerie market.",
  openGraph: {
    title: "Boux Avenue UK SEO Strategy | Organic Growth Roadmap",
    description: "Strategic SEO roadmap for Boux Avenue UK. Actionable insights on technical SEO, category expansion, and localised demand capture in the UK lingerie market.",
    type: "website",
    locale: "en_GB",
    siteName: "Boux Avenue UK SEO Strategy",
  },
  twitter: {
    card: "summary_large_image",
    title: "Boux Avenue UK SEO Strategy | Organic Growth Roadmap",
    description: "Strategic SEO roadmap for Boux Avenue UK. Actionable insights on technical SEO, category expansion, and localised demand capture in the UK lingerie market.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[#fafafa] text-zinc-950" suppressHydrationWarning>
        <div suppressHydrationWarning>
          {children}
        </div>
      </body>
    </html>
  );
}
