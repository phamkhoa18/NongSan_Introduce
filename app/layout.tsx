import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
// @ts-ignore - CSS import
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
  metadataBase: new URL("https://globalconnection.vn"),
  title: {
    default: "AusGlobal Connection - Premium Vietnamese Agricultural Products & Asian Foods in Australia",
    template: "%s | AusGlobal Connection",
  },
  description: "AusGlobal Connection is a trusted importer and distributor of premium Vietnamese agricultural products and authentic Asian specialty foods in Australia. We deliver quality, authentic flavors, and reliable service.",
  keywords: [
    "Vietnamese agricultural products",
    "Asian food import Australia",
    "Vietnamese coffee Australia",
    "agricultural products distributor",
    "Asian specialty foods",
    "Vietnamese food import",
    "coffee import Australia",
    "agricultural products wholesale",
    "Asian ingredients Australia",
    "Vietnamese produce Australia",
  ],
  authors: [{ name: "AusGlobal Connection" }],
  creator: "AusGlobal Connection",
  publisher: "AusGlobal Connection",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "https://globalconnection.vn",
    siteName: "AusGlobal Connection",
    title: "AusGlobal Connection - Premium Vietnamese Agricultural Products & Asian Foods",
    description: "Trusted importer and distributor of premium Vietnamese agricultural products and authentic Asian specialty foods in Australia.",
    images: [
      {
        url: "/hero_banner.jpg",
        width: 1200,
        height: 630,
        alt: "AusGlobal Connection - Premium Vietnamese Agricultural Products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AusGlobal Connection - Premium Vietnamese Agricultural Products & Asian Foods",
    description: "Trusted importer and distributor of premium Vietnamese agricultural products and authentic Asian specialty foods in Australia.",
    images: ["/hero_banner.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add Google Search Console verification code here when available
    // google: "your-verification-code",
  },
  alternates: {
    canonical: "https://globalconnection.vn",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
