import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Wespa Jets | The Apex of Aviation",
  description: "Luxury that moves with you. Engineering that transcends the horizon.",
};

import GrainOverlay from "@/components/GrainOverlay";
import ClientLoader from "@/components/ClientLoader";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased overflow-x-hidden`}>
        <ClientLoader>
          <GrainOverlay />
          {children}
        </ClientLoader>
      </body>
    </html>
  );
}
