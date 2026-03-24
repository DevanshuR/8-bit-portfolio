// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter, VT323 } from "next/font/google";
import "./globals.css";

// 1. Load the modern Sans-Serif font for the heavy reading
const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter", // Creates a CSS variable we can use
});

// 2. Load the 8-Bit Arcade font for the numbers and tags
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
      {/* 3. Apply both font variables to the body so they are available everywhere */}
      <body className={`${inter.variable} ${vt323.variable} antialiased bg-[#060a0f]`}>
        {children}
      </body>
    </html>
  );
}