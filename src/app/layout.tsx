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
  title: "AEON x BNB Chain: Agent Survival Pack",
  description:
    "Gear up your AI agent with the ultimate survival pack on BNB Chain. Exclusive campaign by AEON — limited time only.",
  openGraph: {
    title: "AEON x BNB Chain: Agent Survival Pack",
    description:
      "Gear up your AI agent with the ultimate survival pack on BNB Chain. Exclusive campaign by AEON.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AEON x BNB Chain: Agent Survival Pack",
    description:
      "Gear up your AI agent with the ultimate survival pack on BNB Chain.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
