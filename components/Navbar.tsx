"use client";

import { useState } from "react";
import Link from "next/link";
import { BlogSheet } from "../components/BlogSheet/BlogSheet";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductOpen, setIsProductOpen] = useState(false);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsProductOpen(false);
  };

  const navLinkClass =
    "whitespace-nowrap transition-colors duration-200 hover:text-emerald-300";

  const productLinkClass =
    "block px-4 py-2.5 text-sm text-slate-200 transition-colors hover:bg-emerald-400/10 hover:text-emerald-300";

  return (
    <nav className="sticky top-0 z-50 w-full bg-gradient-to-r from-[#0a1535] via-[#0a2a4a] to-emerald-800 text-white border-b border-white/10 shadow-lg">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[68px] items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            onClick={closeMobileMenu}
            className="flex shrink-0 items-center text-2xl font-bold tracking-wide"
          >
            <span className="text-white">Bheem</span>
            <span className="text-emerald-300">Loan</span>
          </Link>

          {/* Desktop Navigation - Hidden below 768px */}
          <div className="hidden md:flex items-center gap-4 lg:gap-5 xl:gap-7 text-sm font-medium">
            <Link href="/" className={navLinkClass}>
              Home
            </Link>

            <Link href="/about" className={navLinkClass}>
              About Us
            </Link>

            {/* Desktop Product Dropdown */}
            <div className="relative group py-2">
              <button
                type="button"
                className={`flex items-center gap-1 ${navLinkClass}`}
                aria-haspopup="true"
              >
                Product
                <svg
                  className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m19 9-7 7-7-7"
                  />
                </svg>
              </button>

              <div className="absolute left-0 top-full z-50 hidden w-52 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#0a1535] via-[#0a2a4a] to-emerald-900 py-2 shadow-2xl group-hover:block group-focus-within:block">
                <Link
                  href="/products/personal-loan"
                  className={productLinkClass}
                >
                  Personal Loan
                </Link>

                <Link
                  href="/products/business-loan"
                  className={productLinkClass}
                >
                  Business Loan
                </Link>

                <Link href="/products/home-loan" className={productLinkClass}>
                  Home Loan
                </Link>

                <Link href="/products/gold-loan" className={productLinkClass}>
                  Gold Loan
                </Link>
              </div>
            </div>

            <Link href="/#" className={navLinkClass}>
              Smart Link
            </Link>

            {/* Blog Sheet Integration */}
            <BlogSheet className={navLinkClass} />

            <Link href="/Contact" className={navLinkClass}>
              Contact Us
            </Link>
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex shrink-0 items-center gap-2 lg:gap-3">
            <Link
              href="/credit-score"
              className="hidden xl:flex items-center gap-2 rounded-lg border border-white/20 bg-white/[0.08] px-3 py-2 transition-all hover:border-emerald-300/50 hover:bg-emerald-400/10"
            >
              <div className="h-3 w-6 rounded-t-full bg-gradient-to-r from-red-500 via-yellow-400 to-emerald-400" />
              <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-wider">
                Free Credit Score
              </span>
            </Link>

            <button
              type="button"
              className="flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.06] px-2.5 lg:px-3 py-2 text-xs lg:text-sm font-medium transition-all hover:border-emerald-300/60 hover:bg-emerald-400/10"
            >
              <svg
                className="h-5 w-5 shrink-0 text-emerald-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 18l-6-6h4V4h4v8h4l-6 6zM4 20h16"
                />
              </svg>
              <span className="whitespace-nowrap">Download App</span>
            </button>
          </div>

          {/* Mobile Hamburger - Only below 768px */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="md:hidden rounded-lg border border-white/15 p-2 text-white transition-colors hover:bg-emerald-400/10 focus:outline-none focus:ring-2 focus:ring-emerald-300"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18 18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation - Only below 768px */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 pb-5 pt-4">
            <div className="flex flex-col gap-4 px-2 text-sm font-medium">
              <Link href="/" onClick={closeMobileMenu} className={navLinkClass}>
                Home
              </Link>

              <Link
                href="/about"
                onClick={closeMobileMenu}
                className={navLinkClass}
              >
                About Us
              </Link>

              {/* Mobile Product Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setIsProductOpen((prev) => !prev)}
                  className={`flex w-full items-center justify-between py-1 text-left ${navLinkClass}`}
                  aria-expanded={isProductOpen}
                >
                  Product
                  <svg
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isProductOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="m19 9-7 7-7-7"
                    />
                  </svg>
                </button>

                {isProductOpen && (
                  <div className="mt-3 flex flex-col gap-3 border-l-2 border-emerald-400/40 py-1 pl-4 text-xs">
                    <Link
                      href="/products/personal-loan"
                      onClick={closeMobileMenu}
                      className={navLinkClass}
                    >
                      Personal Loan
                    </Link>

                    <Link
                      href="/products/business-loan"
                      onClick={closeMobileMenu}
                      className={navLinkClass}
                    >
                      Business Loan
                    </Link>

                    <Link
                      href="/products/home-loan"
                      onClick={closeMobileMenu}
                      className={navLinkClass}
                    >
                      Home Loan
                    </Link>

                    <Link
                      href="/products/gold-loan"
                      onClick={closeMobileMenu}
                      className={navLinkClass}
                    >
                      Gold Loan
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/#"
                onClick={closeMobileMenu}
                className={navLinkClass}
              >
                Smart Link
              </Link>

              {/* Mobile Blog Sheet Integration */}
              <div onClick={closeMobileMenu} className="w-fit">
                <BlogSheet className={navLinkClass} />
              </div>

              <Link
                href="/Contact"
                onClick={closeMobileMenu}
                className={navLinkClass}
              >
                Contact Us
              </Link>
            </div>

            {/* Mobile Action Buttons */}
            <div className="mt-5 flex flex-col gap-3 border-t border-white/10 px-2 pt-4">
              <Link
                href="/credit-score"
                onClick={closeMobileMenu}
                className="flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/[0.08] px-3 py-3 text-xs font-bold transition-all hover:bg-emerald-400/10"
              >
                <div className="h-3 w-6 rounded-t-full bg-gradient-to-r from-red-500 via-yellow-400 to-emerald-400" />
                <span>FREE CREDIT SCORE</span>
              </Link>

              <button
                type="button"
                className="flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/[0.06] px-3 py-3 text-sm font-medium transition-all hover:border-emerald-300/60 hover:bg-emerald-400/10"
              >
                <svg
                  className="h-5 w-5 text-emerald-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 18l-6-6h4V4h4v8h4l-6 6zM4 20h16"
                  />
                </svg>
                <span>Download App</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
