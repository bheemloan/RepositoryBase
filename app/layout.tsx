import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar"; // 👈 Navbar component import karein
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BheemLoan - Quick Loans & Credit Score",
  description: "Get instant loans and free credit score check on BheemLoan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className={inter.className}>
        <Navbar /> {/* 👈 Yahan Navbar add kar diya */}
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
