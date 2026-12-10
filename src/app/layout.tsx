import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ReactQueryProvider } from "../providers/react-query-provider";
import Navbar from "./_components/Navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from '@vercel/speed-insights/next';
import { FlagValues } from "flags/react";
import { searchFlag } from "@/flags";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "omar's pokedex",
  description: "Demo application for messing around with opentelemetry featuring next.js and the poke api",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const searchEnabled = await searchFlag();

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ReactQueryProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <Navbar searchEnabled={searchEnabled} />
            {children}
            <Analytics />
            <SpeedInsights />
            {/* Reports resolved flag values to Flags Explorer in the Vercel Toolbar */}
            <FlagValues values={{ [searchFlag.key]: searchEnabled }} />
          </ThemeProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
