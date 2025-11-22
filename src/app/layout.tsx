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
  title:
    "Why Creams Fail: The New 'Mist Ritual' for Healthy Nails | HealthyFeet Daily",

  description:
    "Discover why top specialists are recommending this 5-second daily mist ritual over traditional creams to restore nail clarity and health.",

  keywords: [
    "nail health",
    "foot care",
    "fungal nail solution",
    "mist spray for nails",
    "healthy feet tips",
  ],

  openGraph: {
    title: "The New 'Mist Ritual' for Damaged Nails",
    description:
      "Forget sticky creams. See how this new micro-mist technology is changing foot care routines.",
    type: "article",
    locale: "en_US",
    siteName: "HealthyFeet Daily",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
