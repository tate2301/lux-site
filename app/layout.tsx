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
    default: "LuxLiquor | On-Demand Liquor Delivery & Courier Fleet in Harare",
    template: "%s | LuxLiquor Zimbabwe",
  },
  description:
    "Harare's premier on-demand liquor delivery marketplace. Chilled beer, spirits, and wines delivered to your gate in under 30 minutes by verified bikers and runners. Available on App Store and Google Play.",
  keywords: [
    "LuxLiquor",
    "liquor delivery Harare",
    "alcohol delivery Zimbabwe",
    "beer delivery Harare",
    "biker runner courier Harare",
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
    title: "LuxLiquor | Drinks in Minutes · Harare",
    description:
      "Chilled beer, spirits, wine, and mixers directly to your gate in Harare. Dedicated apps for customers, bikers, and runners.",
    url: "https://luxliquor.co.zw",
    siteName: "LuxLiquor Zimbabwe",
    images: [
      {
        url: "/brand/shop-feature.png",
        width: 1024,
        height: 500,
        alt: "LuxLiquor Zimbabwe",
      },
    ],
    locale: "en_ZW",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LuxLiquor | Harare's On-Demand Liquor & Courier Fleet",
    description:
      "Chilled drinks in minutes. Real-time GPS tracking to your gate. EcoCash & cash accepted.",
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
