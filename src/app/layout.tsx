import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Roulette Master Pro - AI-Powered Prediction",
  description: "AI-Powered Roulette Prediction System with Pattern Detection, Learning System & Smart Analysis.",
  keywords: ["Roulette", "AI Prediction", "Pattern Detection", "Casino", "Bengali"],
  authors: [{ name: "Roulette Master Pro" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Roulette Master Pro - AI-Powered Prediction",
    description: "AI-Powered Roulette Prediction System with Pattern Detection & Smart Analysis",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Roulette Master Pro",
    description: "AI-Powered Roulette Prediction System",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
