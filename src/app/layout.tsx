import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI.DADDY | Building The Future of AI Infrastructure",
  description:
    "AI.DADDY is an AI Infrastructure and Web3 ecosystem building practical AI tools for businesses, creators, marketers, and entrepreneurs on Base Chain.",
  keywords: [
    "AI.DADDY",
    "DADDY",
    "AI Infrastructure",
    "Web3",
    "Base Chain",
    "AI Tools",
    "Automation",
    "Crypto",
  ],
  authors: [{ name: "AI.DADDY" }],
  openGraph: {
    title: "AI.DADDY | Building The Future of AI Infrastructure",
    description:
      "AI-powered tools, intelligent automation, and Web3 innovation built on Base Chain.",
    url: "https://aidaddy.space",
    siteName: "AI.DADDY",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI.DADDY | Building The Future of AI Infrastructure",
    description:
      "AI-powered tools, intelligent automation, and Web3 innovation built on Base Chain.",
    creator: "@ai_daddyai",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
  metadataBase: new URL("https://aidaddy.space"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
