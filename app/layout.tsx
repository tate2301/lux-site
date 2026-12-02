import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Lux Liquor | Harare & Beyond",
    template: "%s | Lux Liquor",
  },
  description:
    "Chilled beer, spirits, wine, and mixers delivered straight to your gate—starting in Ruwa, with more areas in and around Harare going live soon. Available on Google Play and iOS TestFlight.",
  keywords: [
    "Lux Liquor",
    "liquor delivery Ruwa",
    "liquor delivery Harare",
    "alcohol delivery Zimbabwe",
    "Harare & Beyond drinks delivery",
    "EcoCash liquor delivery",
    "whisky wine gin Harare",
  ],
  metadataBase: new URL("https://luxliquor.co.zw"),
  icons: {
    icon: [
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Lux Liquor • Harare & Beyond",
    description:
      "Chilled beer, spirits, wine, and mixers delivered straight to your gate—starting in Ruwa and expanding across Harare & Beyond.",
    url: "https://luxliquor.co.zw",
    siteName: "Lux Liquor",
    images: [
      {
        url: "/brand/shop-feature.png",
        width: 1024,
        height: 500,
        alt: "Lux Liquor",
      },
    ],
    locale: "en_ZW",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lux Liquor • Harare & Beyond",
    description:
      "Chilled drinks delivered straight to your gate—now live in Ruwa, expanding across Harare & Beyond.",
    images: ["/brand/shop-feature.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="bg-black text-white font-sans antialiased selection:bg-white selection:text-black">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
