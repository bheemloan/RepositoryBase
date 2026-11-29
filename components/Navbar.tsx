"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { BlogSheet } from "../components/BlogSheet/BlogSheet";
import { useOtpModal } from "@/context/OtpModalContext";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import Image from "next/image";
export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductOpen, setIsProductOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Desktop product dropdown state
  const [isDesktopProductOpen, setIsDesktopProductOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { openOtpModal } = useOtpModal();
  const router = useRouter();

  // Check login status from cookies
  useEffect(() => {
    const checkLoginStatus = () => {
      const phone = Cookies.get("phone");
      const token = Cookies.get("token");

      setIsLoggedIn(Boolean(phone && token));
    };

    checkLoginStatus();

    window.addEventListener("auth-change", checkLoginStatus);

    return () => {
      window.removeEventListener("auth-change", checkLoginStatus);
    };
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDesktopProductOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Logout function
  const handleLogout = () => {
    Cookies.remove("phone");
    Cookies.remove("token");
    Cookies.remove("name");
    Cookies.remove("email");

    setIsLoggedIn(false);
    setIsProfileOpen(false);

    window.dispatchEvent(new Event("auth-change"));
    router.push("/");
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsProductOpen(false);
    setIsProfileOpen(false);
  };

  const handleProductItemClick = () => {
    setIsDesktopProductOpen(false);
    closeMobileMenu();
  };

  const handleApplyNow = () => {
    const phone = Cookies.get("phone");
    const token = Cookies.get("token");

    if (phone && token) {
      router.push("/about");
      return;
    }

    openOtpModal();
  };

  // Protected navigation handler for Credit Card (or any protected route)
  const handleProtectedNavigation = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
  ) => {
    const phone = Cookies.get("phone");
    const token = Cookies.get("token");

    if (!phone || !token) {
      e.preventDefault(); // Page navigation rokne ke liye
      openOtpModal(); // Modal open karne ke liye
    } else {
      router.push(path); // Agar logged in hai toh redirect karega
      handleProductItemClick();
    }
  };

  const navLinkClass =
    "whitespace-nowrap transition-colors duration-200 hover:text-emerald-300 cursor-pointer";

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
            <Image
              src="/images/Logo.png"
              alt="BeemLoan Logo"
              width={160}
              height={50}
              priority
            />
          </Link>
          <div className="hidden md:flex items-center gap-4 lg:gap-5 xl:gap-7 text-sm font-medium">
            <Link href="/" className={navLinkClass}>
              Home
            </Link>

            <Link href="/about" className={navLinkClass}>
              About Us
            </Link>

            <div
              className="relative py-2"
              ref={dropdownRef}
              onMouseEnter={() => setIsDesktopProductOpen(true)}
              onMouseLeave={() => setIsDesktopProductOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIsDesktopProductOpen((prev) => !prev)}
                className={`flex items-center gap-1 ${navLinkClass}`}
                aria-haspopup="true"
                aria-expanded={isDesktopProductOpen}
              >
                Product
                <svg
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isDesktopProductOpen ? "rotate-180" : ""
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

              {isDesktopProductOpen && (
                <div className="absolute left-0 top-full z-50 w-52 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#0a1535] via-[#0a2a4a] to-emerald-900 py-2 shadow-2xl">
                  <Link
                    href="/InstantLoan"
                    onClick={handleProductItemClick}
                    className={productLinkClass}
                  >
                    Instant Loan
                  </Link>

                  <Link
                    href="/personal-loan"
                    onClick={handleProductItemClick}
                    className={productLinkClass}
                  >
                    Personal Loan
                  </Link>

                  <Link
                    href="/products/business-loan"
                    onClick={handleProductItemClick}
                    className={productLinkClass}
                  >
                    Business Loan
                  </Link>

                  <Link
                    href="/products/home-loan"
                    onClick={handleProductItemClick}
                    className={productLinkClass}
                  >
                    Home Loan
                  </Link>

                  {/* Protected Credit Card Link */}
                  <Link
                    href="/CreditCard"
                    onClick={(e) => handleProtectedNavigation(e, "/CreditCard")}
                    className={productLinkClass}
                  >
                    Credit Card
                  </Link>
                </div>
              )}
            </div>

            <Link href="/SmartLink" className={navLinkClass}>
              Smart Link
            </Link>

            <BlogSheet className={navLinkClass} />

            <Link href="/Contact" className={navLinkClass}>
              Contact Us
            </Link>
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex shrink-0 items-center gap-2 lg:gap-3">
            {/* <Link */}
            {/*   href="/credit-score" */}
            {/*   className="hidden xl:flex items-center gap-2 rounded-lg border border-white/20 bg-white/[0.08] px-3 py-2 transition-all hover:border-emerald-300/50 hover:bg-emerald-400/10" */}
            {/* > */}
            {/*   <div className="h-3 w-6 rounded-t-full bg-gradient-to-r from-red-500 via-yellow-400 to-emerald-400" /> */}
            {/*   <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-wider"> */}
            {/*     Free Credit Score */}
            {/*   </span> */}
            {/* </Link> */}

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

            {/* Login / Profile / Logout */}
            {isLoggedIn ? (
              <div className="relative group py-2">
                <button
                  type="button"
                  onClick={() => setIsProfileOpen((prev) => !prev)}
                  className="flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 p-1.5 pl-2.5 text-xs font-semibold hover:border-emerald-300 transition-all"
                >
                  <span className="max-w-[80px] truncate text-emerald-200">
                    {Cookies.get("name") || "My Profile"}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-emerald-500 text-[#0a1535] flex items-center justify-center font-bold text-xs shadow">
                    {(Cookies.get("name") || "U").charAt(0).toUpperCase()}
                  </div>
                </button>

                <div
                  className={`absolute right-0 top-full z-50 w-48 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#0a1535] via-[#0a2a4a] to-emerald-900 py-2 shadow-2xl ${
                    isProfileOpen ? "block" : "hidden group-hover:block"
                  }`}
                >
                  <div className="px-4 py-2 border-b border-white/10">
                    <p className="text-xs font-bold text-white">
                      {Cookies.get("name") || "Logged In User"}
                    </p>
                    <p className="text-[10px] text-slate-300">
                      {Cookies.get("phone") || ""}
                    </p>
                  </div>

                  <Link
                    href="/profile"
                    onClick={() => setIsProfileOpen(false)}
                    className="block px-4 py-2 text-xs text-slate-200 hover:bg-emerald-400/10 hover:text-emerald-300"
                  >
                    Profile Settings
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-xs text-red-300 hover:bg-red-500/10 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleApplyNow}
                className="bg-emerald-400 hover:bg-emerald-300 text-[#0a1535] text-white lg:text-sm font-bold px-4 py-2 rounded-lg transition-all shadow-md hover:scale-105"
              >
                Login
              </button>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="md:hidden rounded-lg border border-white/15 p-2 text-white transition-colors hover:bg-emerald-400/10 focus:outline-none"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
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

        {/* Mobile Navigation Drawer */}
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
                      href="/InstantLoan"
                      onClick={closeMobileMenu}
                      className={navLinkClass}
                    >
                      Instant Loan
                    </Link>

                    <Link
                      href="/personal-loan"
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

                    {/* Mobile Protected Credit Card Link */}
                    <Link
                      href="/CreditCard"
                      onClick={(e) => {
                        handleProtectedNavigation(e, "/CreditCard");
                        closeMobileMenu();
                      }}
                      className={navLinkClass}
                    >
                      Credit Card
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/SmartLink"
                onClick={closeMobileMenu}
                className={navLinkClass}
              >
                Smart Link
              </Link>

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
              {isLoggedIn ? (
                <div className="space-y-2">
                  <div className="p-3 rounded-lg bg-emerald-400/10 border border-emerald-400/30 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-emerald-400 text-[#0a1535] flex items-center justify-center font-bold text-sm">
                      {(Cookies.get("name") || "U").charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">
                        {Cookies.get("name") || "Logged In User"}
                      </p>
                      <p className="text-[10px] text-slate-300">
                        {Cookies.get("phone") || ""}
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/profile"
                    onClick={closeMobileMenu}
                    className="block w-full py-2.5 text-center rounded-lg bg-emerald-400/10text-emerald-200 text-xs font-semibold border border-emerald-400/30"
                  >
                    Profile Settings
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                      handleLogout();
                      closeMobileMenu();
                    }}
                    className="w-full py-2.5 rounded-lg bg-red-500/20 text-red-300 text-xs font-semibold border border-red-500/30"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    openOtpModal();
                    closeMobileMenu();
                  }}
                  className="w-full bg-emerald-400 hover:bg-emerald-300 text-[#0a1535] text-sm font-bold py-3 rounded-lg transition-all"
                >
                  Login / Register
                </button>
              )}

              <Link
                href="/credit-score"
                onClick={closeMobileMenu}
                className="flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/[0.08] px-3 py-3 text-xs font-bold transition-all hover:bg-emerald-400/10 mt-2"
              >
                <div className="h-3 w-6 rounded-t-full bg-gradient-to-r from-red-500 via-yellow-400 to-emerald-400" />
                <span>FREE CREDIT SCORE</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
