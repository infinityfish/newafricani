import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NAIHT - New African Institute of Health & Technology",
  description: "New African Institute of Health & Technology offers hybrid programs in Applied AI for Business, Health Sciences, Business Administration, Technology, and Agric Business. Study in-person in Yaounde, Cameroon or online.",
  keywords: ["NAIHT", "New African Institute", "Health Technology", "AI Education", "Cameroon University", "Yaounde", "Nursing", "Medical School Prep", "Business Administration", "Biomedical Equipment"],
  authors: [{ name: "New African Institute of Health & Technology" }],
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "New African Institute of Health & Technology",
    description: "Transform your future with quality hybrid education in Health Sciences, Technology, Business, and AI. Study in-person in Yaounde, Cameroon or online.",
    url: "https://newafricaninstitute.org",
    siteName: "NAIHT",
    locale: "en_US",
    type: "website",
    images: [{ url: "/logo.png", width: 200, height: 200, alt: "NAIHT Logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "New African Institute of Health & Technology",
    description: "Transform your future with quality hybrid education in Health Sciences, Technology, Business, and AI. Study in-person in Yaounde, Cameroon or online.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
