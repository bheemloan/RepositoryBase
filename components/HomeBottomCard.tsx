"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function HomeBottomCard() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 z-[999] w-[270px] animate-popup sm:bottom-6 sm:left-6 sm:w-[290px]">
      <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#020817] via-[#061a38] to-[#0a1535] p-4 text-white shadow-2xl">
        {/* Glow */}
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-28 w-28 rounded-full bg-emerald-500/15 blur-3xl" />

        {/* Close */}
        <button
          onClick={() => setIsVisible(false)}
          aria-label="Close popup"
          className="absolute right-3 top-2 z-20 text-2xl text-white/80 hover:text-emerald-300"
        >
          ×
        </button>

        <div className="relative z-10">
          {/* Brand */}
          <div className="mb-4 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[10px] font-black text-[#0a1535]">
              BL
            </div>

            <p className="text-sm font-bold">
              Bheem<span className="text-emerald-400">Loan</span>
            </p>
          </div>

          {/* Heading */}
          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-emerald-300">
            Smart Financial Solutions
          </p>

          <h2 className="mt-2 text-[21px] font-black leading-tight">
            Your Dream.
            <br />
            <span className="text-emerald-400">Your Loan.</span>
          </h2>

          <p className="mt-2 max-w-[220px] text-[10px] leading-5 text-blue-100/70">
            Explore loan options and credit card offers with BheemLoan.
          </p>

          {/* Compact Illustration */}
          <div className="relative my-4 flex h-[105px] items-center justify-center">
            <div className="absolute h-24 w-24 rounded-full bg-blue-500/20 blur-2xl" />

            <div className="relative flex h-[92px] w-[155px] rotate-[30deg] flex-col justify-between rounded-xl border border-white/20 bg-gradient-to-br from-blue-700 to-emerald-700 p-3 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold">BheemLoan</span>
                <span className="text-sm">✦</span>
              </div>

              <div>
                <p className="text-[8px] text-white/70">SMART FINANCE</p>
                <p className="text-lg font-black text-white">₹ 5,00,000</p>
              </div>
            </div>

            <div className="absolute right-4 top-0 text-xl text-emerald-300">
              ✦
            </div>
            <div className="absolute bottom-0 left-5 text-xl text-yellow-300">
              ₹
            </div>
          </div>

          {/* Button */}
          <Link
            href="/credit-card"
            className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-orange-400 py-2.5 text-xs font-extrabold text-white shadow-lg transition hover:-translate-y-0.5"
          >
            Explore Credit Cards →
          </Link>

          <p className="mt-3 text-center text-[8px] text-blue-200/50">
            Your Trusted Financial Partner
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes popup {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-popup {
          animation: popup 0.5s ease-out forwards;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-popup {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
