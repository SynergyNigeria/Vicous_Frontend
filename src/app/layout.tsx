import type { Metadata } from "next";
import { Bebas_Neue, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const bebasNeue = Bebas_Neue({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

const outfit = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Vicou's Luxury — Live Your Fashion Fantasy",
  description:
    "Premium fashion clothing and footwear. Shop T-shirts, Polos, Jeans, Shorts and Shoes. Contact us on WhatsApp or follow @VICOUSLUXURY on Instagram.",
  keywords: "luxury fashion, clothing, Nigeria, T-shirt, Polo, Jeans, Shoes, Vicous Luxury",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${outfit.variable} antialiased`}>
      <body className="bg-[#141414] text-white min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
