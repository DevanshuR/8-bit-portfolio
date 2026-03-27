// src/app/layout.tsx
import type { Metadata } from "next";
import { VT323 } from "next/font/google";
import "./globals.css";

// 1. VT323 for 8-Bit Arcade font for numbers and tags
const vt323 = VT323({ 
  weight: "400", 
  subsets: ["latin"],
  variable: "--font-vt323",
  display: "swap", // Ensures font swaps in quickly
});

export const metadata: Metadata = {
  title: "Devanshu Rastogi | Product Portfolio",
  description: "Product management and go-to-market strategy portfolio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* 2. Apply font variable to the body so it is available everywhere */}
      <body className={`${vt323.variable} antialiased bg-[#060a0f]`} style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}