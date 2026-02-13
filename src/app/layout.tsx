import type { Metadata } from "next";
import { Source_Sans_3, Libre_Baskerville } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Emmanuel Ndudi | GTM Engineer & AI Automation Specialist",
  description: "I build AI-powered GTM, revenue, and operations systems that scale. Specializing in go-to-market strategy and intelligent automation.",
  keywords: ["GTM Engineer", "AI Automation", "Revenue Operations", "Systems Architecture", "Emmanuel Ndudi"],
  authors: [{ name: "Emmanuel Ndudi" }],
  openGraph: {
    title: "Emmanuel Ndudi | GTM Engineer & AI Automation Specialist",
    description: "I build AI-powered GTM, revenue, and operations systems that scale.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sourceSans.variable} ${libreBaskerville.variable}`}>
        <Navbar />
        <main style={{ paddingTop: 'var(--nav-height)' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
