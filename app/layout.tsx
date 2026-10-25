import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";
import { ModalProvider } from "@/context/ModalContext"; // 👈 Context import kiya
import { UserGlobleForm } from "@/components/UserGlobleForm"; // 👈 Modal component import kiya

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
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
        {/* ModalProvider poori website ko wrap karega taaki kahin se bhi popup khul sake */}
        <ModalProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <UserGlobleForm />{" "}
        </ModalProvider>
      </body>
    </html>
  );
}
