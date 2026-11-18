import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";
import { ModalProvider } from "@/context/ModalContext"; //
import { OtpModalProvider } from "@/context/OtpModalContext"; //
import { UserGlobleForm } from "@/components/UserGlobleForm"; //
import { UserOtpModal } from "@/context/UserOtpModal"; //
import { InitialLoader } from "@/components/InitialLoader";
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
        <InitialLoader>
          <ModalProvider>
            <OtpModalProvider>
              <Navbar />
              <main>{children}</main>
              <Footer />
              <UserGlobleForm />
              <UserOtpModal />
            </OtpModalProvider>
          </ModalProvider>
        </InitialLoader>
      </body>
    </html>
  );
}
