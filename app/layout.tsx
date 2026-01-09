import type { Metadata } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import MobileNav from "./components/MobileNav";
import Footer from "./components/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Saj Beauty | Authentic Beauty for You",
  description: "Saj Beauty - 100% Authentic Cosmetics, Skincare, and Beauty Products.",
};

import { CartProvider } from "./context/CartContext";
import CartSidebar from "./components/CartSidebar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${playfair.variable} antialiased flex flex-col min-h-screen`}
      >
        <CartProvider>
          <Header />
          <CartSidebar />
          <main className="flex-grow pb-20 md:pb-0">
            {children}
          </main>
          <Footer />
          <MobileNav />
        </CartProvider>
      </body>
    </html>
  );
}
