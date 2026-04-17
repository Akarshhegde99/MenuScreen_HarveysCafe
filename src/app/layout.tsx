import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "The Harvey's Cafe TV Menu",
  description: "Digital Menu display for The Harvey's Cafe",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} dark antialiased`}>
      <body className="font-sans min-h-screen bg-[#0f0f0f] text-white overflow-hidden selection:bg-[#ff4d00] selection:text-white">
        {children}
      </body>
    </html>
  );
}
