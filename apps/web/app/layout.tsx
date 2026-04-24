import type { Metadata, Viewport } from "next";
import { Cinzel, Inter } from "next/font/google";
import "./globals.css";
const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel", weight: ["500", "600", "700", "800"], display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://kawahputih.travel"),
  title: { default: "Kawah Putih Bandung | White Crater Ciwidey Travel Guide", template: "%s | Kawah Putih" },
  description: "Immersive travel guide to Kawah Putih Bandung: tickets, weather, route, sunrise photography, Ciwidey attractions, and travel packages.",
  keywords: ["kawah putih bandung", "white crater bandung", "wisata ciwidey bandung", "kawah putih tiket masuk", "kawah putih sunrise", "tempat wisata bandung"],
  openGraph: { type: "website", locale: "id_ID", siteName: "Kawah Putih Travel", title: "Kawah Putih Bandung — The White Crater", description: "Plan a mystical journey to the turquoise sulfuric crater lake of Ciwidey, Bandung.", images: [{ url: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80", width: 1200, height: 630, alt: "Kawah Putih crater lake atmosphere" }] },
  twitter: { card: "summary_large_image", title: "Kawah Putih Bandung", description: "The White Crater of Bandung travel guide." },
  alternates: { languages: { id: "/id", en: "/en", zh: "/zh", ja: "/ja" } },
  robots: { index: true, follow: true }
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#071511" };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="id"><body className={`${cinzel.variable} ${inter.variable} font-sans`}>{children}</body></html>; }
