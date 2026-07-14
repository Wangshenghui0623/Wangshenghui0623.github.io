import type { Metadata } from "next";
import { headers } from "next/headers";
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

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host?.includes("localhost") ? "http" : "https");
  const origin = host ? `${protocol}://${host}` : "https://shenghui-wang.com";

  return {
    metadataBase: new URL(origin),
    title: "Shenghui Wang | Environmental Systems & AI Researcher",
    description:
      "Shenghui Wang researches sustainability through data, networks and artificial intelligence. Available in Chinese, Japanese and English.",
    openGraph: {
      title: "Shenghui Wang | Environmental Systems & AI Researcher",
      description: "Researching Sustainability through Data, Networks and AI.",
      type: "website",
      images: [{ url: `${origin}/og.png`, width: 1536, height: 1024, alt: "Shenghui Wang — Environmental Systems & AI Researcher" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Shenghui Wang | Environmental Systems & AI Researcher",
      description: "Researching Sustainability through Data, Networks and AI.",
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
