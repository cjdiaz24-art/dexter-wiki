import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Changing to Inter for modern feel
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DexterWiki | The Ultimate Fan Experience",
  description: "A fan site for the Dexter novels and television shows, featuring community blogs and encyclopedic information.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Navbar />
        <main className="main-content">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
