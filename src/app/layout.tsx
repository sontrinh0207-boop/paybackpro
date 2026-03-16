/**
 * Copyright (c) 2024-2026 Louis De Gong LLC. All rights reserved.
 *
 * This source code is proprietary and confidential.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * See LICENSE file for details.
 */

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SessionProvider from "@/components/providers/SessionProvider";
import EmailPopup from "@/components/lead-magnet/EmailPopup";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PickStocks - Billionaire-Grade Stock Analysis",
  description: "Analyze stocks like Buffett, Graham, Lynch & Piotroski. Get a 0-100 PickStocks Score combining the best investment criteria.",
  keywords: ["stocks", "investing", "Warren Buffett", "Benjamin Graham", "Peter Lynch", "stock analysis", "value investing"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white`}
      >
        <SessionProvider>
          {children}
          <EmailPopup />
        </SessionProvider>
      </body>
    </html>
  );
}
