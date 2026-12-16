import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wood Al Amal | Custom Furniture & Interior Woodwork in Sharjah",
  description:
    "Discover custom MDF furniture and interior woodwork crafted for homes, offices, hotels and commercial spaces by Wood Al Amal in Sharjah, UAE.",
  keywords: [
    "custom furniture Sharjah",
    "MDF furniture UAE",
    "modular kitchens Sharjah",
    "wardrobes",
    "interior woodwork",
  ],
  openGraph: {
    title: "Wood Al Amal | Your Space, Our Craftsmanship",
    description:
      "Made for your space. Explore custom furniture and interior woodwork by Wood Al Amal, Sharjah.",
    type: "website",
    locale: "en_AE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
