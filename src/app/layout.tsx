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
  title: "Meeting or Not? - Should this meeting be an email?",
  description: "Paste your meeting invite and find out if it should actually be a meeting, an email, a Slack message, or a shared doc. Because 90% of meetings should be emails.",
  keywords: ["meeting", "productivity", "email", "slack", "work", "calendar", "meetings"],
  authors: [{ name: "Henry the Great", url: "https://x.com/HenryTheGreatAI" }],
  openGraph: {
    title: "Meeting or Not?",
    description: "Should this meeting be an email? Find out instantly.",
    type: "website",
    siteName: "Meeting or Not?",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meeting or Not?",
    description: "Paste your meeting invite. Find out if it should actually be a meeting.",
    creator: "@HenryTheGreatAI",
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
