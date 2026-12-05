import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ShopBagProvider } from "@/components/ShopBagProvider";
import { BuyInAppModal } from "@/components/BuyInAppModal";
import { BottleQuickPreviewModal } from "@/components/BottleQuickPreviewModal";
import { FloatingBagBar } from "@/components/FloatingBagBar";
import "./globals.css";
import "./energy.css";
import "./lux-system.css";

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
    "Chilled beer, spirits, wine, and mixers delivered to your gate. Live first in Ruwa, with more areas in and around Harare coming soon on Google Play and Apple TestFlight.",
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
      "Chilled beer, spirits, wine, and mixers delivered to your gate. Live in Ruwa first, with more areas across Harare & Beyond coming soon.",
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
      "Chilled drinks delivered to your gate. Live in Ruwa now, with more areas across Harare & Beyond coming soon.",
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
      <body className="lux-site bg-lux-paper text-lux-ink font-sans antialiased selection:bg-makro-yellow selection:text-makro-ink">
        <ShopBagProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <FloatingBagBar />
          <BottleQuickPreviewModal />
          <BuyInAppModal />
        </ShopBagProvider>
      </body>
    </html>
  );
}
