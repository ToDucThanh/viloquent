import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ModalProvider } from "@/context/ModalContext";
import { PostHogProvider } from "@/components/providers/PostHogProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://viloquent.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: "Viloquent — AI Phone Agents for Home Service Businesses",
  description:
    "AI agents that answer calls, qualify leads, and schedule jobs 24/7. Never lose a customer to voicemail again.",
  openGraph: {
    title: "Viloquent — AI Phone Agents for Home Service Businesses",
    description:
      "Never miss a customer call again. AI agents that answer, qualify, and book 24/7.",
    url: appUrl,
    siteName: "Viloquent",
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: "Viloquent — AI Phone Agents for Home Service Businesses",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Viloquent — AI Phone Agents for Home Service Businesses",
    description:
      "Never miss a customer call again. AI agents that answer, qualify, and book 24/7.",
    images: ["/api/og"],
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
        <PostHogProvider>
          <ModalProvider>{children}</ModalProvider>
        </PostHogProvider>
      </body>
    </html>
  );
}
