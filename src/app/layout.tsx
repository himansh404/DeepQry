import type { Metadata } from "next";
import { Dancing_Script, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing-script",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DeepQry - AI Deep Research Agent",
  description: "AI-powered deep research, simplified.",
};

import { ClerkProvider } from "@clerk/nextjs";
// ...other imports...

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body
          className={`${inter.variable} ${dancingScript.variable} font-inter antialiased`}
          style={{ minHeight: "100vh", position: "relative", overflowX: "hidden" }}
        >
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}