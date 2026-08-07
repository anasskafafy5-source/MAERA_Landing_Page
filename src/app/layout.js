import { Lora } from "next/font/google";

import Navigation from "@/components/Navigation";

import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

export const metadata = {
  title: "MAÉRA — Luxury Fragrances Inspired by Memory",
  description:
    "Discover MAÉRA, a luxury fragrance house creating timeless unisex perfumes inspired by memories, natural ingredients, and meaningful moments.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${lora.className} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Navigation />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
